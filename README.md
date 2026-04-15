# ReadySetInterview

Automates pre-interview research. Paste a LinkedIn URL, get a 2-minute briefing with interviewer background, company snapshot, tailored talking points, and questions to ask — powered by Claude with live web search.

---

## How It Works

1. **Set up your profile once** — name, title, background, key skills
2. **Paste a LinkedIn URL** + the role you're applying for
3. **Click Generate Prep** — Claude searches the web in real time
4. **Read your cheat sheet** — interviewer facts, company context, talking points, suggested questions

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19 | UI components and state management |
| Vite | 6 | Dev server and build tool |
| localStorage | Browser API | Profile persistence (no database needed) |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 22 | Server runtime |
| Express | 5 | HTTP server |
| node-fetch | 3 | Anthropic API calls |
| dotenv | 16 | API key management |
| cors | 2 | Allow frontend origin |

### AI
| Technology | Details |
|------------|---------|
| Claude claude-sonnet-4-6 | Model used for research and generation |
| web_search_20250305 | Anthropic web search tool — Claude searches the internet at inference time |
| Anthropic Messages API | REST API via `anthropic-version: 2023-06-01` |

---

## Project Structure

```
ReadySetInterview/
├── src/                          # React frontend
│   ├── App.jsx                   # Root component — holds profile + result state
│   ├── main.jsx                  # React entry point
│   └── components/
│       ├── ProfileSetup.jsx      # One-time profile form with localStorage
│       ├── InterviewForm.jsx     # LinkedIn URL + role input, calls backend
│       └── CheatSheet.jsx        # Displays the AI-generated briefing
├── server/
│   ├── index.js                  # Express server with /api/prep endpoint
│   ├── package.json              # Backend dependencies
│   ├── .env                      # API key (git-ignored)
│   └── .env.example              # Template for .env
├── index.html                    # HTML entry point
├── vite.config.js                # Vite config
├── package.json                  # Frontend dependencies
└── .gitignore                    # Excludes node_modules, dist, server/.env
```

---

## Local Setup

### Prerequisites
- Node.js 18+ ([nodejs.org](https://nodejs.org))
- An Anthropic API key ([console.anthropic.com](https://console.anthropic.com))

### 1. Install frontend dependencies
```bash
npm install
```

### 2. Install backend dependencies
```bash
cd server
npm install
```

### 3. Configure your API key
```bash
cp server/.env.example server/.env
```
Open `server/.env` and replace the placeholder with your real key:
```
ANTHROPIC_API_KEY=sk-ant-your-real-key-here
```

### 4. Run both servers

**Terminal 1 — backend:**
```bash
cd server
node index.js
# Server running on http://localhost:3001
```

**Terminal 2 — frontend:**
```bash
npm run dev
# App running on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## How the AI Call Works

The backend (`server/index.js`) receives a prompt from the frontend and calls the Anthropic API with the `web_search_20250305` tool enabled:

```
POST https://api.anthropic.com/v1/messages
Headers:
  anthropic-version: 2023-06-01
  anthropic-beta: web-search-2025-03-05

Body:
  model: claude-sonnet-4-6
  max_tokens: 4096
  tools: [{ type: "web_search_20250305", name: "web_search" }]
  messages: [{ role: "user", content: <prompt> }]
```

Claude autonomously decides when to search the web, performs multiple searches if needed, and synthesizes the results into a final response. The backend filters the response to return only the final text content — tool use blocks are discarded.

### Prompt structure

The frontend builds the prompt using:
- The LinkedIn profile URL of the interviewer
- The role the user is applying for
- The user's saved profile (name, title, background, skills)

This gives Claude enough context to tailor the talking points specifically to the user's background.

---

## Data & Privacy

- **Your profile** is stored only in your browser's localStorage — it never leaves your device except as part of the prompt sent to Anthropic.
- **No database** — nothing is stored server-side.
- **API key** lives in `server/.env` on your machine and is never sent to the frontend.
- LinkedIn URLs are passed as plain text in the prompt; no scraping or LinkedIn API calls are made — Claude uses its web search tool to find publicly available information.

---

## Ports

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3001 |

---

## Known Limitations

- **Response time**: 15–30 seconds — Claude performs multiple web searches before responding
- **Private profiles**: If the LinkedIn profile is private or has limited public info, the briefing will be less detailed
- **No styling**: The current UI is functional but unstyled — plain HTML only
- **Single user**: Profile is stored in browser localStorage, not in a shared database

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | Yes | Your Anthropic API key from console.anthropic.com |
