package com.email.writer.service;

import com.email.writer.exception.GeminiApiException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.time.Duration;
import java.util.List;
import java.util.Map;

/**
 * Low-level Gemini API client shared by all AI services.
 * Handles HTTP, timeouts, error classification, and response extraction.
 */
@Service
public class GeminiClient {

    private static final Logger log = LoggerFactory.getLogger(GeminiClient.class);

    private final WebClient webClient;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    @Value("${gemini.model}")
    private String geminiModel;

    @Value("${gemini.api.base-url}")
    private String geminiBaseUrl;

    public GeminiClient(WebClient webClient) {
        this.webClient = webClient;
    }

    /** Validates the API key is set before calling Gemini. */
    public void validateApiKey() {
        if (geminiApiKey == null || geminiApiKey.isBlank()) {
            throw new GeminiApiException(
                    "Gemini API key is not configured. Set the GEMINI_API_KEY environment variable.");
        }
    }

    /**
     * Sends {@code prompt} to Gemini and returns the plain-text response.
     */
    public String generate(String prompt) {
        Map<String, Object> body = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(Map.of("text", prompt)))));
        String raw = callApi(body);
        return extractText(raw);
    }

    /**
     * Sends {@code prompt} to Gemini and returns a parsed {@link JsonNode}.
     * Use this when the prompt instructs Gemini to return JSON.
     */
    public JsonNode generateJson(String prompt) {
        String text = generate(prompt);
        // Strip markdown code fences if present
        String cleaned = text.strip();
        if (cleaned.startsWith("```")) {
            cleaned = cleaned.replaceAll("(?s)^```[a-z]*\\n?", "").replaceAll("```$", "").strip();
        }
        try {
            return objectMapper.readTree(cleaned);
        } catch (Exception ex) {
            log.error("Failed to parse Gemini JSON response: {}", ex.getMessage());
            throw new GeminiApiException("The AI returned an unexpected format. Please try again.");
        }
    }

    // ── Private ──────────────────────────────────────────────────────────────

    private String callApi(Map<String, Object> body) {
        String endpoint = String.format("%s/%s:generateContent",
                geminiBaseUrl.stripTrailing(), geminiModel.strip());
        try {
            return webClient.post()
                    .uri(endpoint)
                    .header("Content-Type", "application/json")
                    .header("X-goog-api-key", geminiApiKey.strip())
                    .bodyValue(body)
                    .retrieve()
                    .bodyToMono(String.class)
                    .timeout(Duration.ofSeconds(55))
                    .block();
        } catch (WebClientResponseException ex) {
            int status = ex.getStatusCode().value();
            log.error("Gemini API returned HTTP {}", status);
            if (status == 400) throw new GeminiApiException("Invalid request to AI provider. Check input and try again.");
            if (status == 401 || status == 403) throw new GeminiApiException("Gemini API key is invalid. Check GEMINI_API_KEY.");
            if (status == 429) throw new GeminiApiException("Gemini rate limit exceeded. Please wait and try again.");
            if (status >= 500) throw new GeminiApiException("Gemini is temporarily unavailable. Please try again shortly.");
            throw new GeminiApiException("AI generation failed (HTTP " + status + "). Please try again.");
        } catch (Exception ex) {
            log.error("Failed to reach Gemini API: {}", ex.getMessage());
            throw new GeminiApiException("Unable to reach the AI provider. Please check your network and try again.");
        }
    }

    private String extractText(String response) {
        try {
            JsonNode root = objectMapper.readTree(response);
            JsonNode textNode = root.path("candidates").path(0)
                    .path("content").path("parts").path(0).path("text");
            if (textNode.isMissingNode() || textNode.isNull()) {
                JsonNode finish = root.path("candidates").path(0).path("finishReason");
                String reason = finish.asText("");
                if ("SAFETY".equals(reason) || "RECITATION".equals(reason)) {
                    throw new GeminiApiException("AI declined to process this content. Please rephrase and try again.");
                }
                throw new GeminiApiException("AI returned an unexpected response. Please try again.");
            }
            return textNode.asText().strip();
        } catch (GeminiApiException ex) {
            throw ex;
        } catch (Exception ex) {
            log.error("Error parsing Gemini response: {}", ex.getMessage());
            throw new GeminiApiException("Failed to parse AI response. Please try again.");
        }
    }
}
