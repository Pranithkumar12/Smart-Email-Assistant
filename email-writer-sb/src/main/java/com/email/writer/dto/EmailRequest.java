package com.email.writer.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * Incoming request payload for the {@code POST /api/email/generate} endpoint.
 *
 * <pre>{@code
 * {
 * "emailContent": "Hi, it was great meeting you at the conference...",
 * "tone": "professional"
 * }
 * }</pre>
 */
public class EmailRequest {

    @NotBlank(message = "emailContent must not be blank")
    private String emailContent;

    /**
     * Optional. One of: professional, casual, friendly, academic, concise.
     * When omitted, the service defaults to a professional tone.
     */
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
