package com.email.writer.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

/**
 * Provides a single, reusable {@link WebClient} instance for outbound calls
 * to the Gemini API. Reusing one client (rather than building one per
 * request) allows connection pooling to be shared efficiently.
 */
@Configuration
public class WebClientConfig {

    @Bean
    public WebClient webClient(WebClient.Builder builder) {
        return builder.build();
    }
}
