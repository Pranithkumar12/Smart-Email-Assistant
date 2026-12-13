package com.email.writer.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RewriteRequest(
        @NotBlank(message = "emailContent must not be blank")
        @Size(max = 10000, message = "emailContent must not exceed 10,000 characters")
        String emailContent,

        @NotBlank(message = "style must not be blank")
        String style   // improve-grammar / make-professional / make-concise / make-friendly / make-clearer / rephrase
) {}
