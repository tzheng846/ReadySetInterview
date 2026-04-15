# Roadmap: ReadySetInterview

## Overview

ReadySetInterview automates pre-interview research. The journey starts with a working foundation (React/Vite frontend + Express backend scaffold), then builds the user profile system, the LinkedIn research pipeline via Anthropic's API with web search, and finishes with polished output and deployment.

## Current Milestone

**v0.1 MVP** (v0.1.0)
Status: In progress
Phases: 2 of 3 complete

## Phases

| Phase | Name | Plans | Status | Completed |
|-------|------|-------|--------|-----------|
| 1 | Foundation | 1 | ✅ Complete | 2026-04-14 |
| 2 | User Profile | 1 | ✅ Complete | 2026-04-14 |
| 3 | Core Feature (collapsed 3+4+5) | 1 | Planning | - |

## Phase Details

### Phase 1: Foundation

**Goal:** Working React + Vite frontend scaffold and Express backend with Anthropic proxy endpoint, runnable locally.
**Depends on:** Nothing (first phase)
**Research:** Unlikely (standard tooling)

**Scope:**
- React + Vite project initialized with component structure
- Express server with `/api/prep` endpoint (Anthropic proxy)
- `.env` setup and `.gitignore`
- Both servers running locally (frontend + backend)

**Plans:**
- [ ] 01-01: Scaffold frontend (React/Vite) and backend (Express) with dev setup

### Phase 2: User Profile

**Goal:** One-time user profile form that persists to localStorage and pre-fills on return visits.
**Depends on:** Phase 1 (frontend scaffold)
**Research:** Unlikely

**Scope:**
- ProfileSetup component (name, background, skills)
- localStorage read/write
- Profile shown/editable from main UI

**Plans:**
- [ ] 02-01: User profile form with localStorage persistence

### Phase 3: Research Pipeline

**Goal:** LinkedIn URL submission triggers Anthropic API call with web_search tool to extract interviewer, company, and role context.
**Depends on:** Phase 1 (backend), Phase 2 (user profile as prompt context)
**Research:** Likely (Anthropic web_search tool behavior, LinkedIn URL formats)

**Scope:**
- InterviewForm component (LinkedIn URL, role, interview type, extra context)
- Backend prompt construction using user profile + form inputs
- Anthropic API call with web_search tool
- Raw response returned to frontend

**Plans:**
- [ ] 03-01: Interview form + backend Anthropic integration

### Phase 4: Output & Display

**Goal:** Parse Anthropic response into structured cheat sheet and render as styled cards.
**Depends on:** Phase 3 (API response available)
**Research:** Unlikely

**Scope:**
- CheatSheet component (talking points, likely questions, your questions, flags)
- Response parsing (extract JSON from text blocks)
- Copy/Print export button

**Plans:**
- [ ] 04-01: CheatSheet component with response parsing and export

### Phase 5: Polish & Deploy

**Goal:** Error handling, loading states, prompt refinement, and deployment to Vercel + Railway/Render.
**Depends on:** Phase 4 (full app working)
**Research:** Unlikely

**Scope:**
- Loading spinner, error messages, URL validation
- Tightened system prompt for consistent JSON output
- Frontend deployed to Vercel, backend to Railway or Render

**Plans:**
- [ ] 05-01: Error handling and UX polish
- [ ] 05-02: Deployment (Vercel + Railway)

---
*Roadmap created: 2026-04-14*
*Last updated: 2026-04-14*
