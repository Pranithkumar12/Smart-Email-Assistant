package com.email.writer;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the Smart AI Email Assistant backend service.
 * <p>
 * Exposes a REST API (see {@link com.email.writer.controller.EmailGeneratorController})
 * that generates AI-powered email replies using the Google Gemini API.
 */
@SpringBootApplication
public class EmailWriterSbApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmailWriterSbApplication.class, args);
    }
}
