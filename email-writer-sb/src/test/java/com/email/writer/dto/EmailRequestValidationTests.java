package com.email.writer.dto;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class EmailRequestValidationTests {

    @Test
    void blankEmailContentFailsValidation() {
        try (ValidatorFactory factory = Validation.buildDefaultValidatorFactory()) {
            Validator validator = factory.getValidator();
            EmailRequest request = new EmailRequest("", "professional");

            Set<ConstraintViolation<EmailRequest>> violations = validator.validate(request);

            assertThat(violations).isNotEmpty();
        }
    }

    @Test
    void validEmailContentPassesValidation() {
        try (ValidatorFactory factory = Validation.buildDefaultValidatorFactory()) {
            Validator validator = factory.getValidator();
            EmailRequest request = new EmailRequest("Hello, thanks for reaching out!", "casual");

            Set<ConstraintViolation<EmailRequest>> violations = validator.validate(request);

            assertThat(violations).isEmpty();
        }
    }
}
