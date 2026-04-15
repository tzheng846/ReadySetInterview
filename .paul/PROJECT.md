# ReadySetInterview

## What This Is

A webapp that takes a user profile once, then for every LinkedIn URL submitted, identifies the interviewer, company, and role context to output a curated list of talking points and preparation materials. The goal is to eliminate the manual research burden that happens in the hours before an interview.

## Core Value

Job seekers can walk into any interview fully prepared — with personalized talking points — without spending hours manually researching the interviewer and company.

## Current State

| Attribute | Value |
|-----------|-------|
| Version | 0.0.0 |
| Status | Prototype |
| Last Updated | 2026-04-14 |

## Requirements

### Validated (Shipped)
- [x] Project scaffold (React/Vite frontend + Express backend) — Phase 1
- [x] User profile intake (one-time setup, localStorage) — Phase 2

### Active (In Progress)
- [ ] LinkedIn URL submission and parsing
- [ ] Interviewer/company/role context extraction
- [ ] Talking points generation
- [ ] Output display and export

### Out of Scope
- Mobile app — web only for v1
- Real-time notifications
- ATS or calendar integrations (may revisit later)

## Target Users

**Primary:** Job seekers preparing for interviews
- Actively interviewing or job searching
- Want to make a strong impression without spending hours on research
- May have multiple interviews in a week

## Context

**Business Context:**
Interview prep is time-consuming and anxiety-inducing. Most candidates wing it or do shallow research. This tool automates the deep research so candidates can focus on practicing answers, not Googling.

**Technical Context:**
New project — no existing system. Will need LinkedIn data extraction and AI-powered summarization/talking-point generation.

## Constraints

### Technical Constraints
- LinkedIn URL as primary input (must handle various LinkedIn URL formats)
- AI-generated output must be accurate and grounded, not hallucinated

### Business Constraints
- User profile entered once and reused across all interview preps

## Key Decisions

| Decision | Rationale | Date | Status |
|----------|-----------|------|--------|
| Web app (not CLI/mobile) | Broadest accessibility, easiest to iterate | 2026-04-14 | Active |
| React + Vite + Express stack | Standard, well-documented, fast dev iteration | 2026-04-14 | Active |
| ES modules throughout | Consistency; node-fetch v3 requires ESM | 2026-04-14 | Active |

## Success Metrics

| Metric | Target | Current | Status |
|--------|--------|---------|--------|
| Time to generate briefing | < 60 seconds | - | Not started |
| Talking points quality | User-rated useful | - | Not started |

## Tech Stack

| Layer | Technology | Notes |
|-------|------------|-------|
| Framework | React 19 + Vite 6 | Frontend |
| Backend | Express 5 (Node.js) | API proxy server |
| Storage | localStorage (browser) | Profile persistence, no backend DB needed yet |
| AI/LLM | Claude (claude-sonnet-4-6) | Via Anthropic API |
| Hosting | TBD | Phase 5 |

---
*PROJECT.md — Updated when requirements or context change*
*Last updated: 2026-04-14 after Phase 2*
