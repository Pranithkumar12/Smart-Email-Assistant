package com.email.writer.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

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
@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmailRequest {

    @NotBlank(message = "emailContent must not be blank")
    private String emailContent;

    /**
     * Optional. One of: professional, casual, friendly, academic, concise.
     * When omitted, the service defaults to a professional tone.
     */
    private String tone;
}
