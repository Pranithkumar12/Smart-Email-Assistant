package com.email.writer.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AiEmailRequest(
        @NotBlank(message = "emailContent must not be blank")
        @Size(max = 15000, message = "emailContent must not exceed 15,000 characters")
        String emailContent
) {}
