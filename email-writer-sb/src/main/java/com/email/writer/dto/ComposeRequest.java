package com.email.writer.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ComposeRequest(
        @NotBlank(message = "instruction must not be blank")
        @Size(max = 2000, message = "instruction must not exceed 2,000 characters")
        String instruction,

        String tone,      // professional / friendly / casual / academic / concise
        String length     // short / medium / detailed
) {}
