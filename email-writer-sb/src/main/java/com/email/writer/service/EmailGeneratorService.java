package com.email.writer.service;

import com.email.writer.dto.EmailRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.Set;

/**
 * Generates AI email replies. Delegates all Gemini HTTP calls to {@link GeminiClient}.
 */
@Service
public class EmailGeneratorService {

    private static final Logger log = LoggerFactory.getLogger(EmailGeneratorService.class);

    private static final Set<String> SUPPORTED_TONES =
            Set.of("professional", "casual", "friendly", "academic", "concise");
    private static final String DEFAULT_TONE = "professional";

    private final GeminiClient geminiClient;

    public EmailGeneratorService(GeminiClient geminiClient) {
        this.geminiClient = geminiClient;
    }

    public String generateEmailReply(EmailRequest emailRequest) {
        geminiClient.validateApiKey();
        String tone = resolveTone(emailRequest.getTone());
        log.debug("Generating reply tone='{}' for {}-char email", tone, emailRequest.getEmailContent().length());
        return geminiClient.generate(buildPrompt(emailRequest.getEmailContent(), tone));
    }

    private String resolveTone(String tone) {
        if (tone == null || tone.isBlank()) return DEFAULT_TONE;
        String n = tone.trim().toLowerCase();
        if (!SUPPORTED_TONES.contains(n)) {
            log.warn("Unsupported tone '{}'; defaulting to '{}'", tone, DEFAULT_TONE);
            return DEFAULT_TONE;
        }
        return n;
    }

    private String buildPrompt(String emailContent, String tone) {
        return """
                You are an expert email assistant. Your task is to write a clear, natural, and \
                effective email reply.

                Instructions:
                - Write ONLY the reply body. Do NOT include a subject line.
                - Do NOT include any preamble such as "Here is your reply:" or "Certainly!".
                - Do NOT wrap the reply in quotes or markdown code blocks.
                - Use a %s tone throughout the reply.
                - Keep the reply focused, concise, and professional unless the tone requires otherwise.
                - End with an appropriate closing and leave a blank line for the sender's name.
                - Sound like a real human being, not a robot.

                Original email to reply to:
                %s
                """.formatted(tone, emailContent);
    }
}
