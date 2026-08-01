package com.email.writer.exception;

/**
 * Thrown whenever the call to the Gemini API fails, times out, or returns a
 * response that cannot be parsed into a usable reply.
 */
public class GeminiApiException extends RuntimeException {

    public GeminiApiException(String message) {
        super(message);
    }

    public GeminiApiException(String message, Throwable cause) {
        super(message, cause);
    }
}
