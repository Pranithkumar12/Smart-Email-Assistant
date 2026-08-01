# Smart AI Email Assistant

An AI-powered email reply generator with three parts:

1. **`email-writer-sb`** — Spring Boot 3 (Java 17) REST API that calls the Google Gemini API to generate reply text.
2. **`email-writer-react`** — React + Vite + Material UI web app for pasting an email, picking a tone, and generating/copying a reply.
3. **`email-writer-ext`** — A Manifest V3 Chrome extension that injects an **"AI Reply"** button directly into Gmail's compose toolbar and inserts the AI-generated reply straight into the compose box.

```
smart-ai-email-assistant/
├── email-writer-sb/       # Spring Boot backend
├── email-writer-react/    # React web app
├── email-writer-ext/      # Chrome extension (Manifest V3)
└── README.md
```

---

## How it works

```
┌─────────────────┐        ┌──────────────────────┐        ┌─────────────────────┐
│  React Web App   │ ──┐    │                      │        │                     │
│  (localhost:5173)│   │    │  Spring Boot backend │──────▶ │  Google Gemini API  │
└─────────────────┘   ├──▶ │  POST /api/email/generate      │  generateContent    │
┌─────────────────┐   │    │  (localhost:8080)     │◀────── │                     │
│ Chrome Extension  │ ──┘    └──────────────────────┘        └─────────────────────┘
│ (content script   │
│  running in Gmail)│
└─────────────────┘
```

Both the web app and the Chrome extension talk to the **same** backend endpoint: `POST /api/email/generate`. The backend is the only piece that holds the Gemini API key — neither client ever sees it.

---

## Prerequisites

| Tool | Version |
|---|---|
| Java (JDK) | 17+ |
| Maven | 3.9+ (or use your IDE's bundled Maven) |
| Node.js | 18+ |
| npm | 9+ |
| Google Chrome | Latest |
| Google AI Studio account | For a free Gemini API key |

---

## 1. Get a Gemini API key

1. Go to [Google AI Studio](https://aistudio.google.com/) and sign in.
2. Click **Get API key** → **Create API key**.
3. Copy the key — you'll need it in the next step. Google's free tier is generous and is more than enough for local development.

---

## 2. Backend — `email-writer-sb`

### Configure environment variables

The backend reads its Gemini configuration from environment variables (never hardcode secrets in `application.properties`):

```bash
export GEMINI_API_URL="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key="
export GEMINI_API_KEY="your-gemini-api-key-here"
```

> Note the trailing `?key=` on the URL — the backend appends your API key directly after it (see `EmailGeneratorService.callGeminiApi`).

If you use IntelliJ IDEA: **Run → Edit Configurations → Environment variables**, and add both variables there instead.

### Run it

```bash
cd email-writer-sb
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`.

### Test it

```bash
curl -X POST http://localhost:8080/api/email/generate \
  -H "Content-Type: application/json" \
  -d '{
    "emailContent": "Hi, it was great meeting you at the conference last week.",
    "tone": "friendly"
  }'
```

Expected response:

```json
{ "reply": "Hi! It was wonderful meeting you too..." }
```

### Endpoint reference

| Method | Path | Body | Response |
|---|---|---|---|
| POST | `/api/email/generate` | `{ "emailContent": string, "tone": string }` | `{ "reply": string }` |

`tone` is optional and defaults to `professional`. Supported values: `professional`, `casual`, `friendly`, `academic`, `concise` (any other value is still forwarded to the prompt as-is).

---

## 3. Frontend — `email-writer-react`

```bash
cd email-writer-react
cp .env.example .env      # adjust VITE_API_BASE_URL if your backend isn't on localhost:8080
npm install
npm run dev
```

Open the printed URL (defaults to `http://localhost:5173`).

**Features:**
- Paste any email into the "Original Email Content" box.
- Optionally choose a tone (Professional, Casual, Friendly, Academic, Concise).
- Click **Generate Reply** — a spinner shows while the request is in flight.
- The generated reply appears in a read-only box with a **Copy to Clipboard** button.
- Errors from the backend are shown inline in red.

---

## 4. Chrome Extension — `email-writer-ext`

The extension needs **no build step** — it's loaded directly as an "unpacked" extension.

### Load it into Chrome

1. Make sure the backend (`email-writer-sb`) is running on `http://localhost:8080` — the extension calls it directly.
2. Open Chrome and go to `chrome://extensions`.
3. Toggle **Developer mode** on (top-right corner).
4. Click **Load unpacked**.
5. Select the `email-writer-ext` folder.
6. You should see "Smart AI Email Assistant" appear in your extensions list. Pin it for easy access (optional — the extension works automatically in the background, no popup is required).

### Use it in Gmail

1. Open [Gmail](https://mail.google.com) and open any email.
2. Click **Reply** (or **Compose**).
3. An **"AI Reply"** button appears in the compose toolbar, styled to match Gmail's native buttons.
4. Click it — the button shows **"Generating..."** while it calls the backend.
5. The AI-generated reply is automatically inserted into the compose box.

### Reloading after code changes

- Changes to `content.js` / `content.css` / `manifest.json` require clicking the **reload** icon on `chrome://extensions` for the extension, then refreshing the Gmail tab.
- Look at the DevTools console **on the Gmail tab itself** (not the extension's own page) to see the content script's `console.log` output, since the script runs inside Gmail's page context.

### How the injection works (technical notes)

- A `MutationObserver` watches `document.body` for DOM changes, because Gmail is a single-page app and never triggers a full page reload when you click Reply/Compose.
- When Gmail's compose toolbar (`.btC`, `.aDh`, `[role="toolbar"]`, etc.) appears in the DOM, the script waits 500ms (to let Gmail finish rendering) and then injects the button.
- The button is built to reuse Gmail's own CSS classes so it looks native.
- On click, the script extracts the visible email thread text (`.a3s.aiL`, `.h7`, etc.), sends it with a default tone to the backend, and inserts the reply into the compose `contenteditable` box using `document.execCommand('insertText', false, reply)`.

> ⚠️ Gmail's internal class names (`.btC`, `.aDh`, `.a3s.aiL`, etc.) are undocumented implementation details of Gmail's UI, not a public API, and may change if Google updates Gmail's frontend. If the button stops appearing, inspect Gmail's current DOM and update the selectors in `content.js`.

---

## Project structure (full)

```
email-writer-sb/
├── pom.xml
├── src/main/java/com/email/writer/
│   ├── EmailWriterSbApplication.java
│   ├── config/
│   │   ├── CorsConfig.java
│   │   └── WebClientConfig.java
│   ├── controller/
│   │   └── EmailGeneratorController.java
│   ├── service/
│   │   └── EmailGeneratorService.java
│   ├── dto/
│   │   ├── EmailRequest.java
│   │   └── EmailResponse.java
│   └── exception/
│       ├── ApiError.java
│       ├── GeminiApiException.java
│       └── GlobalExceptionHandler.java
├── src/main/resources/application.properties
└── src/test/java/com/email/writer/...

email-writer-react/
├── package.json
├── vite.config.js
├── index.html
├── .env.example
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── ToneSelector.jsx
    │   └── GeneratedReplyPanel.jsx
    └── services/
        └── emailApi.js

email-writer-ext/
├── manifest.json
├── content.js
├── content.css
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

---

## Security & production notes

- Never commit real API keys. `application.properties` reads `gemini.api.key` / `gemini.api.url` from environment variables; `.env` files are git-ignored in both `email-writer-sb` (if you add a local dotenv loader) and `email-writer-react`.
- `CorsConfig` restricts the backend to the React dev origin (`http://localhost:5173`) and any `chrome-extension://*` origin. Update this if you deploy the frontend to a real domain.
- The Chrome extension currently targets a local backend (`http://localhost:8080`). If you deploy the backend, update `BACKEND_URL` in `content.js` and the `host_permissions` entry in `manifest.json`.
- Consider adding rate limiting / authentication in front of `/api/email/generate` before exposing it publicly, since every call consumes Gemini API quota.

## License

MIT — see [LICENSE](LICENSE).
