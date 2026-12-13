package com.email.writer.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Central CORS policy for the whole application.
 * <p>
 * Two classes of clients need to reach this API from the browser:
 * <ul>
 * <li>The React development server at {@code http://localhost:5173}</li>
 * <li>The Manifest V3 Chrome extension, whose origin looks like
 * {@code chrome-extension://<random-extension-id>}. Since the id is
 * assigned per-install we allow the whole {@code chrome-extension://*}
 * origin pattern rather than a single hardcoded id.</li>
 * </ul>
 * In production, replace the localhost origin with your deployed frontend's
 * origin (or drive it from a property/environment variable).
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOriginPatterns(
                        "http://localhost:5173",
                        "http://127.0.0.1:5173",
                        "chrome-extension://*",
                        "https://mail.google.com")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(false)
                .maxAge(3600);
    }
}
