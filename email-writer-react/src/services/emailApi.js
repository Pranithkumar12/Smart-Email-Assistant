import axios from 'axios';

// Vite exposes env vars prefixed with VITE_ on import.meta.env.
// See .env.example for the variables this app expects.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

/**
 * Calls the backend to generate an AI reply for a given email + tone.
 *
 * @param {string} emailContent - the original email body to reply to
 * @param {string} tone - one of professional | casual | friendly | academic | concise (optional)
 * @returns {Promise<string>} the generated reply text
 */
export async function generateEmailReply(emailContent, tone) {
  const response = await apiClient.post('/api/email/generate', {
    emailContent,
    tone,
  });

  // The backend returns { "reply": "..." }. We defensively also handle the
  // case where a plain string body is returned, to stay compatible with
  // alternate backend deployments.
  if (typeof response.data === 'string') {
    return response.data;
  }
  return response.data?.reply ?? JSON.stringify(response.data);
}

export default apiClient;
