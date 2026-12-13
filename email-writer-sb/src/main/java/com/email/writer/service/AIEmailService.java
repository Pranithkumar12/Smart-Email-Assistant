package com.email.writer.service;

import com.fasterxml.jackson.databind.JsonNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.*;

/**
 * All 8 new AI email features — each method builds a prompt and delegates to {@link GeminiClient}.
 */
@Service
public class AIEmailService {

    private static final Logger log = LoggerFactory.getLogger(AIEmailService.class);

    private final GeminiClient gemini;

    public AIEmailService(GeminiClient gemini) {
        this.gemini = gemini;
    }

    // ─────────────────────────────────────────────────────────────
    // 1. Summarizer
    // ─────────────────────────────────────────────────────────────

    public Map<String, Object> summarize(String emailContent) {
        gemini.validateApiKey();
        String prompt = """
                Analyze the following email and return ONLY a JSON object with these exact fields:
                {
                  "summary": "2-3 sentence plain-text summary of the email",
                  "keyPoints": ["point 1", "point 2", "point 3"],
                  "actionItems": ["action 1", "action 2"],
                  "deadline": "deadline date or null if no deadline mentioned"
                }
                
                Rules:
                - Return ONLY valid JSON, no markdown, no preamble.
                - keyPoints: 2-5 concise bullet points covering the main content.
                - actionItems: specific tasks the recipient needs to do (empty array [] if none).
                - deadline: extract any mentioned date/deadline as a string, or null.
                
                Email:
                %s
                """.formatted(emailContent);

        log.debug("Summarizing {}-char email", emailContent.length());
        JsonNode json = gemini.generateJson(prompt);
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("summary", json.path("summary").asText(""));
        result.put("keyPoints", toStringList(json.path("keyPoints")));
        result.put("actionItems", toStringList(json.path("actionItems")));
        String deadline = json.path("deadline").asText("");
        result.put("deadline", deadline.equals("null") ? null : deadline);
        return result;
    }

    // ─────────────────────────────────────────────────────────────
    // 2. Smart Replies
    // ─────────────────────────────────────────────────────────────

    public List<Map<String, String>> smartReplies(String emailContent) {
        gemini.validateApiKey();
        String prompt = """
                Generate exactly 3 different email reply options for the email below.
                Return ONLY a JSON array with this exact structure:
                [
                  { "tone": "Professional", "text": "full reply text" },
                  { "tone": "Friendly", "text": "full reply text" },
                  { "tone": "Concise", "text": "full reply text" }
                ]
                
                Rules:
                - Return ONLY valid JSON, no markdown, no preamble.
                - Each reply must be complete and ready to send.
                - Do NOT include subject lines.
                - Professional: formal, polished language.
                - Friendly: warm, personable tone.
                - Concise: brief, direct — 2-3 sentences max.
                
                Email to reply to:
                %s
                """.formatted(emailContent);

        log.debug("Generating smart replies for {}-char email", emailContent.length());
        JsonNode json = gemini.generateJson(prompt);
        List<Map<String, String>> replies = new ArrayList<>();
        if (json.isArray()) {
            for (JsonNode item : json) {
                Map<String, String> reply = new LinkedHashMap<>();
                reply.put("tone", item.path("tone").asText(""));
                reply.put("text", item.path("text").asText(""));
                replies.add(reply);
            }
        }
        return replies;
    }

    // ─────────────────────────────────────────────────────────────
    // 3. AI Composer
    // ─────────────────────────────────────────────────────────────

    public Map<String, String> compose(String instruction, String tone, String length) {
        gemini.validateApiKey();
        String resolvedTone = resolveTone(tone, "professional");
        String resolvedLength = resolveLength(length);

        String prompt = """
                You are an expert email writer. Compose a complete, ready-to-send email based on the instruction below.
                Return ONLY a JSON object with this exact structure:
                { "subject": "email subject line", "body": "complete email body" }
                
                Rules:
                - Return ONLY valid JSON, no markdown, no preamble.
                - Tone: %s
                - Length: %s
                - Subject: clear, specific, professional.
                - Body: complete email — greeting, content, closing, placeholder for sender name.
                - Do NOT include "Subject:" prefix in the subject field.
                
                Instruction:
                %s
                """.formatted(resolvedTone, resolvedLength, instruction);

        log.debug("Composing email: '{}'", instruction.substring(0, Math.min(50, instruction.length())));
        JsonNode json = gemini.generateJson(prompt);
        Map<String, String> result = new LinkedHashMap<>();
        result.put("subject", json.path("subject").asText(""));
        result.put("body", json.path("body").asText(""));
        return result;
    }

    // ─────────────────────────────────────────────────────────────
    // 4. Intent & Priority Analyzer
    // ─────────────────────────────────────────────────────────────

    public Map<String, String> analyze(String emailContent) {
        gemini.validateApiKey();
        String prompt = """
                Analyze the intent and priority of the following email.
                Return ONLY a JSON object with this exact structure:
                {
                  "intent": "one of: Job/Recruitment | Meeting | Question | Request | Complaint | Academic | Information | Follow-up | Invitation | Other",
                  "priority": "one of: High | Medium | Low",
                  "reason": "1-2 sentence explanation of why this intent and priority were assigned"
                }
                
                Rules:
                - Return ONLY valid JSON, no markdown, no preamble.
                - Priority HIGH: urgent, time-sensitive, requires immediate action.
                - Priority MEDIUM: action required but not urgent.
                - Priority LOW: informational, no immediate action needed.
                
                Email:
                %s
                """.formatted(emailContent);

        log.debug("Analyzing {}-char email", emailContent.length());
        JsonNode json = gemini.generateJson(prompt);
        Map<String, String> result = new LinkedHashMap<>();
        result.put("intent", json.path("intent").asText("Other"));
        result.put("priority", json.path("priority").asText("Medium"));
        result.put("reason", json.path("reason").asText(""));
        return result;
    }

    // ─────────────────────────────────────────────────────────────
    // 5. Rewrite & Improve
    // ─────────────────────────────────────────────────────────────

    public Map<String, String> rewrite(String emailContent, String style) {
        gemini.validateApiKey();
        String instruction = switch (style.toLowerCase().replace(" ", "-")) {
            case "improve-grammar" -> "Fix all grammatical errors, spelling mistakes, and punctuation issues. Keep the original meaning and structure.";
            case "make-professional" -> "Rewrite this email to be professional, formal, and polished. Improve word choice and structure.";
            case "make-concise" -> "Rewrite this email to be much shorter and more direct. Remove unnecessary words and filler phrases.";
            case "make-friendly" -> "Rewrite this email in a warm, friendly, and approachable tone while keeping the core message.";
            case "make-clearer" -> "Rewrite this email to be clearer and easier to understand. Improve sentence structure and flow.";
            case "rephrase" -> "Rephrase this email using different words and sentence structures while preserving the exact same meaning.";
            default -> "Improve this email's grammar, clarity, and professionalism.";
        };

        String prompt = """
                You are an expert email editor. Apply the following edit to the email:
                EDIT: %s
                
                Return ONLY a JSON object with this exact structure:
                { "original": "the original email unchanged", "improved": "the improved version" }
                
                Rules:
                - Return ONLY valid JSON, no markdown, no preamble.
                - Preserve the original email exactly in the "original" field.
                - The "improved" field must reflect the requested edit.
                
                Email to edit:
                %s
                """.formatted(instruction, emailContent);

        log.debug("Rewriting email with style='{}'", style);
        JsonNode json = gemini.generateJson(prompt);
        Map<String, String> result = new LinkedHashMap<>();
        result.put("original", emailContent); // use input directly for safety
        result.put("improved", json.path("improved").asText(json.path("body").asText("")));
        result.put("style", style);
        return result;
    }

    // ─────────────────────────────────────────────────────────────
    // 6. Translator
    // ─────────────────────────────────────────────────────────────

    public Map<String, String> translate(String emailContent, String targetLanguage) {
        gemini.validateApiKey();
        String prompt = """
                Translate the following email into %s.
                Return ONLY a JSON object with this exact structure:
                {
                  "original": "the original email unchanged",
                  "translated": "the translated email",
                  "targetLanguage": "%s"
                }
                
                Rules:
                - Return ONLY valid JSON, no markdown, no preamble.
                - Preserve the formatting and tone of the original.
                - If the email is already in %s, still return it as both original and translated.
                
                Email:
                %s
                """.formatted(targetLanguage, targetLanguage, targetLanguage, emailContent);

        log.debug("Translating {}-char email to '{}'", emailContent.length(), targetLanguage);
        JsonNode json = gemini.generateJson(prompt);
        Map<String, String> result = new LinkedHashMap<>();
        result.put("original", emailContent);
        result.put("translated", json.path("translated").asText(""));
        result.put("targetLanguage", targetLanguage);
        return result;
    }

    // ─────────────────────────────────────────────────────────────
    // 7. Follow-up Generator
    // ─────────────────────────────────────────────────────────────

    public Map<String, String> generateFollowUp(String emailContent, String category) {
        gemini.validateApiKey();
        String context = resolveFollowUpContext(category);
        String prompt = """
                You are an expert email assistant. Generate a polite follow-up email based on the context below.
                Return ONLY a JSON object with this exact structure:
                { "subject": "follow-up email subject", "body": "complete follow-up email body" }
                
                Rules:
                - Return ONLY valid JSON, no markdown, no preamble.
                - The follow-up should be professional, polite, and respectful.
                - Reference the original email/conversation naturally.
                - Context type: %s
                - Keep it brief — 3-4 sentences in the body is ideal.
                - End with a professional closing.
                
                Original email/thread:
                %s
                """.formatted(context, emailContent);

        log.debug("Generating follow-up for category='{}'", category);
        JsonNode json = gemini.generateJson(prompt);
        Map<String, String> result = new LinkedHashMap<>();
        result.put("subject", json.path("subject").asText(""));
        result.put("body", json.path("body").asText(""));
        return result;
    }

    // ─────────────────────────────────────────────────────────────
    // 8. Templates
    // ─────────────────────────────────────────────────────────────

    public List<Map<String, String>> getTemplates() {
        return List.of(
            template("internship-request",      "Internship Request",       "Academic", "Request an internship opportunity at a company"),
            template("job-application",         "Job Application",          "Career",   "Apply for a job position"),
            template("meeting-request",         "Meeting Request",          "Work",     "Schedule a meeting with someone"),
            template("thank-you",               "Thank You",                "General",  "Express gratitude after help, interview, or meeting"),
            template("leave-request",           "Leave Request",            "Work",     "Request time off from work or studies"),
            template("assignment-extension",    "Assignment Extension",     "Academic", "Ask a professor for more time on an assignment"),
            template("project-submission",      "Project Submission",       "Academic", "Submit a project or assignment with a cover note"),
            template("interview-follow-up",     "Interview Follow-up",      "Career",   "Follow up after a job or internship interview"),
            template("client-follow-up",        "Client Follow-up",         "Work",     "Follow up with a client on a pending matter")
        );
    }

    public Map<String, String> generateFromTemplate(String templateId, String customization, String tone) {
        gemini.validateApiKey();
        String templateName = getTemplates().stream()
                .filter(t -> t.get("id").equals(templateId))
                .map(t -> t.get("name"))
                .findFirst()
                .orElse(templateId);

        String resolvedTone = resolveTone(tone, "professional");
        String customNote = (customization != null && !customization.isBlank())
                ? "Additional details from user: " + customization
                : "";

        String prompt = """
                Generate a complete, professional email based on this template type: "%s".
                Return ONLY a JSON object:
                { "subject": "email subject line", "body": "complete email body" }
                
                Rules:
                - Return ONLY valid JSON, no markdown, no preamble.
                - Tone: %s
                - Use [Recipient Name], [Your Name], [Company Name], etc. as placeholders.
                - Make it realistic and ready to use with minimal customization.
                %s
                """.formatted(templateName, resolvedTone, customNote);

        log.debug("Generating email from template='{}'", templateId);
        JsonNode json = gemini.generateJson(prompt);
        Map<String, String> result = new LinkedHashMap<>();
        result.put("subject", json.path("subject").asText(""));
        result.put("body", json.path("body").asText(""));
        result.put("templateId", templateId);
        return result;
    }

    // ─────────────────────────────────────────────────────────────
    // Helpers
    // ─────────────────────────────────────────────────────────────

    private static Map<String, String> template(String id, String name, String category, String description) {
        Map<String, String> t = new LinkedHashMap<>();
        t.put("id", id);
        t.put("name", name);
        t.put("category", category);
        t.put("description", description);
        return t;
    }

    private List<String> toStringList(JsonNode node) {
        List<String> list = new ArrayList<>();
        if (node.isArray()) {
            for (JsonNode item : node) list.add(item.asText(""));
        }
        return list;
    }

    private String resolveTone(String tone, String defaultTone) {
        if (tone == null || tone.isBlank()) return defaultTone;
        return Set.of("professional", "friendly", "casual", "academic", "concise")
                .contains(tone.toLowerCase()) ? tone.toLowerCase() : defaultTone;
    }

    private String resolveLength(String length) {
        return switch (length == null ? "" : length.toLowerCase()) {
            case "short" -> "Short (3-4 sentences)";
            case "detailed" -> "Detailed (comprehensive, multiple paragraphs)";
            default -> "Medium (1-2 paragraphs)";
        };
    }

    private String resolveFollowUpContext(String category) {
        if (category == null) return "general follow-up";
        return switch (category.toLowerCase().replace(" ", "-")) {
            case "job-application" -> "job application follow-up";
            case "internship" -> "internship application follow-up";
            case "meeting" -> "meeting or discussion follow-up";
            case "client" -> "client communication follow-up";
            case "professor" -> "academic communication with a professor";
            default -> "general polite follow-up";
        };
    }
}
