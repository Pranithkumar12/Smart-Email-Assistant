package com.email.writer.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Incoming request payload for the {@code POST /api/email/generate} endpoint.
 *
 * <pre>{@code
 * {
 *   "emailContent": "Hi, it was great meeting you at the conference...",
 *   "tone": "professional"
 * }
 * }</pre>
 */
public class EmailRequest {

    @NotBlank(message = "emailContent must not be blank")
    @Size(max = 10000, message = "emailContent must not exceed 10,000 characters")
    private String emailContent;

    /**
     * Optional. One of: professional, casual, friendly, academic, concise.
     * When omitted the service defaults to a professional tone.
     */
    @Size(max = 50, message = "tone must not exceed 50 characters")
    private String tone;

    public EmailRequest() {
    }

    public EmailRequest(String emailContent, String tone) {
        this.emailContent = emailContent;
        this.tone = tone;
    }

    public String getEmailContent() {
        return emailContent;
    }

    public void setEmailContent(String emailContent) {
        this.emailContent = emailContent;
    }

    public String getTone() {
        return tone;
    }

    public void setTone(String tone) {
        this.tone = tone;
    }
}
