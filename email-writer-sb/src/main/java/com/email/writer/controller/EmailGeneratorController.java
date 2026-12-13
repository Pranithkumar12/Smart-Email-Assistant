package com.email.writer.controller;

import com.email.writer.dto.EmailRequest;
import com.email.writer.dto.EmailResponse;
import com.email.writer.service.EmailGeneratorService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Public REST surface for the Smart AI Email Assistant.
 * <p>
 * Consumed by both the React web app and the Chrome extension's content
 * script.
 */
@RestController
@RequestMapping("/api/email")
@CrossOrigin(originPatterns = { "http://localhost:5173", "chrome-extension://*", "https://mail.google.com" })
public class EmailGeneratorController {

    private static final Logger log = LoggerFactory.getLogger(EmailGeneratorController.class);

    private final EmailGeneratorService emailGeneratorService;

    public EmailGeneratorController(EmailGeneratorService emailGeneratorService) {
        this.emailGeneratorService = emailGeneratorService;
    }

    /**
     * Generates an AI reply for a given email + tone.
     *
     * @param emailRequest {@code { "emailContent": "...", "tone": "professional" } }
     * @return {@code { "reply": "..." } }
     */
    @PostMapping("/generate")
    public ResponseEntity<EmailResponse> generateEmail(@Valid @RequestBody EmailRequest emailRequest) {
        log.info("Received email generation request with tone='{}' ({} characters of content)",
                emailRequest.getTone(), safeLength(emailRequest.getEmailContent()));

        String reply = emailGeneratorService.generateEmailReply(emailRequest);

        return ResponseEntity.ok(new EmailResponse(reply));
    }

    private int safeLength(String value) {
        return value == null ? 0 : value.length();
    }
}
