# STUDYMATE — Social Learning & Virtual Study Platform

STUDYMATE is a full-stack social learning platform built with React, TypeScript, Tailwind CSS, Express, WebSockets, WebRTC, Firebase Authentication, Cloud Firestore, and Gemini AI.

## Features
- **Authentication & Student Profiles**: Google Sign-In, Email/Password registration, Email Verification gate, Password Reset, and customizable student profiles with privacy controls.
- **Virtual Study Rooms & Synchronized Pomodoro**: Public and private rooms with live WebSocket + Firestore synchronized Pomodoro focus/break timers, shared study resources, room chat, and room leaderboards.
- **WebRTC Voice, Video & Screen Sharing**: Peer-to-peer audio/video calls, microphone selection, speaking indicators, and screen sharing using STUN/TURN configuration.
- **Server-Validated Gamification & Leaderboards**: Anti-cheat study session verification (`/api/sessions/start` & `/api/sessions/claim`), XP levels, badge unlocks, daily missions, and global/country/region/university/friends leaderboards.
- **Social Network & Messaging**: "Find Your Study Partner" with country/university/language/schedule/timezone filters, friend requests, and real-time direct/group chat with replies, edits, reactions, attachments, typing indicators, and read receipts.
- **AI Study Assistant & Smart Planner**: Step-by-step concept tutoring, math proofs, code debugging, PDF/image/text upload analysis, MCQ quizzes, flashcards, smart session generator, and PDF notes export (`jspdf`).
- **Productivity Analytics & Calendar**: Interactive charts computed from verified Firestore study sessions, PDF report export, study calendar with conflict detection and `.ics` export.
- **Multilingual & Accessibility**: English, Arabic (full RTL), and French interfaces, Light/Dark/System themes, Reduced Motion mode, and Do Not Disturb schedules.

## Installation & Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   Copy `.env.example` to `.env` and set `GEMINI_API_KEY` (and optional `REWARD_SIGNING_SECRET`, `TURN_URL`, `TURN_USERNAME`, `TURN_CREDENTIAL`).
3. Firebase Configuration:
   - Firebase config is stored in `firebase-applet-config.json`.
   - Security rules are defined in `firestore.rules` (validated with `@firebase/eslint-plugin-security-rules`).
   - To enable Email/Password sign-up alongside Google Sign-In, enable **Email/Password** in Firebase Console -> Authentication -> Sign-in method.
4. Run development server (Express + Vite + WebSocket on port 3000):
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   npm start
   ```
