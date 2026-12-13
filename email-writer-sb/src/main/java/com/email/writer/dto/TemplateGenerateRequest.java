package com.email.writer.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TemplateGenerateRequest(
        @NotBlank(message = "templateId must not be blank")
        String templateId,

        @Size(max = 2000)
        String customization,

        String tone
) {}
