package com.email.writer.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response payload returned from {@code POST /api/email/generate}.
 *
 * <pre>{@code { "reply": "Hi John, it was a pleasure connecting with you..." } }</pre>
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmailResponse {
    private String reply;
}
