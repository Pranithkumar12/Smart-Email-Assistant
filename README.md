# 📧 AI MailCraft Intelligent Email Generation Platform


An AI-powered email reply generator that uses **Google Gemini AI** to create professional email responses.

The project consists of three modules:

* **Spring Boot Backend** – Generates AI-powered email replies using the Gemini API.
* **React Web Application** – Allows users to paste emails, choose a tone, and generate replies.
* **Chrome Extension** – Adds an **AI Reply** button directly inside Gmail.

---

## 🚀 Features

* 🤖 AI-generated email replies using Google Gemini
* 🎯 Multiple reply tones (Professional, Friendly, Casual, Academic, Concise)
* 🌐 Modern React + Material UI interface
* 📋 One-click copy to clipboard
* 📩 Gmail Chrome Extension integration
* 🔒 Secure backend (API key never exposed to clients)

---

## 🏗️ Project Structure

```text
smart-ai-email-assistant/
├── email-writer-sb/       # Spring Boot Backend
├── email-writer-react/    # React Frontend
├── email-writer-ext/      # Chrome Extension
└── README.md
```

---

## ⚙️ Tech Stack

### Frontend

* React
* Vite
* Axios

### Backend

* Java 17
* Spring Boot 3
* Spring WebFlux
* Maven
* Google Gemini API

### Chrome Extension

* Manifest V3
* JavaScript
* HTML
* CSS

---

## 🔄 Architecture

```text
React App / Chrome Extension
            │
            ▼
 Spring Boot REST API
            │
            ▼
   Google Gemini API
```

Both the React application and Chrome extension communicate with the same backend endpoint.

---

## 📌 API Endpoint

**POST** `/api/email/generate`

### Request

```json
{
  "emailContent": "Original email...",
  "tone": "professional"
}
```

### Response

```json
{
  "reply": "Generated AI reply..."
}
```

---

## 💡 How It Works

1. User enters or selects an email.
2. A preferred tone is chosen.
3. Request is sent to the Spring Boot API.
4. Backend calls Google Gemini.
5. AI-generated reply is returned.
6. Reply is displayed in the web app or inserted directly into Gmail.

---

## 🔒 Security

* API keys are stored as environment variables.
* Secrets are never exposed to the frontend or extension.
* Backend acts as the only gateway to Gemini AI.
