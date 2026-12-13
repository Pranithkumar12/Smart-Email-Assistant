import axios from 'axios';

// Vite exposes env vars prefixed with VITE_ on import.meta.env.
// See .env.example for the variables this app expects.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 35000,
});

/**
 * Calls the backend to generate an AI reply for a given email + tone.
 *
 * @param {string} emailContent - the original email body to reply to
 * @param {string} tone - one of: professional | friendly | casual | academic | concise
 * @returns {Promise<string>} the generated reply text
 * @throws {Error} with a user-friendly .message property
 */
export async function generateEmailReply(emailContent, tone) {
  try {
    const response = await apiClient.post('/api/email/generate', {
      emailContent,
      tone: tone || 'professional',
    });

    if (typeof response.data === 'string') {
      return response.data;
    }
    return response.data?.reply ?? JSON.stringify(response.data);
  } catch (err) {
    // ── Network / connection errors ──────────────────────────────────────────
    if (!err.response) {
      // No response at all — backend is down or network is offline
      throw new Error(
        'Unable to connect to AI MailCraft. Please make sure the backend server is running on ' +
          API_BASE_URL + '.'
      );
    }

    const status = err.response.status;
    const serverMessage = err.response.data?.message || err.response.data?.error || '';

    // ── Backend validation errors ────────────────────────────────────────────
    if (status === 400) {
      throw new Error(serverMessage || 'Invalid request. Please check the email content and try again.');
    }

    // ── Gemini / upstream errors ─────────────────────────────────────────────
    if (status === 502) {
      throw new Error(serverMessage || 'AI generation is temporarily unavailable. Please try again in a moment.');
    }

    if (status === 429) {
      throw new Error('Too many requests. Please wait a moment before trying again.');
    }

    if (status >= 500) {
      throw new Error('A server error occurred. Please try again later.');
    }

    throw new Error(serverMessage || 'Something went wrong. Please try again.');
  }
}

export default apiClient;
