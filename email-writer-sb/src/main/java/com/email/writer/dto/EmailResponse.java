package com.email.writer.dto;

/**
 * Response payload returned from {@code POST /api/email/generate}.
 *
 * <pre>{@code { "reply": "Hi John, it was a pleasure connecting with you..." } }</pre>
 */
public class EmailResponse {
    private String reply;

    public EmailResponse() {
    }

    public EmailResponse(String reply) {
        this.reply = reply;
    }

    public String getReply() {
        return reply;
    }

    public void setReply(String reply) {
        this.reply = reply;
    }
}
