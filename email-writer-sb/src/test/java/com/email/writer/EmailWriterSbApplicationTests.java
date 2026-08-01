package com.email.writer;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@TestPropertySource(properties = {
        "gemini.api.url=https://example.invalid/generateContent?key=",
        "gemini.api.key=test-key"
})
class EmailWriterSbApplicationTests {

    @Test
    void contextLoads() {
        // Verifies the Spring application context starts up cleanly with
        // all beans (CORS config, WebClient, controller, service) wired.
    }
}
