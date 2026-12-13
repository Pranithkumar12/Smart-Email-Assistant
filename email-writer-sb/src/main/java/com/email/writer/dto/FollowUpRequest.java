package com.email.writer.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record FollowUpRequest(
        @NotBlank(message = "emailContent must not be blank")
        @Size(max = 10000, message = "emailContent must not exceed 10,000 characters")
        String emailContent,

        String category   // job-application / internship / meeting / client / professor / general
) {}
