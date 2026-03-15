# PollPulse — Project Specification

## Description
PollPulse is a real-time polling platform where users can create polls, vote on polls, and view live results.

## Core Features

### 1. User Authentication
- Signup / Login
- JWT authentication
- Protected routes

### 2. Poll Creation
- Question field
- 2–6 poll options
- Save poll in database

### 3. Voting System
- Users can vote on polls
- Vote count stored in database
- Prevent duplicate voting

### 4. Real-Time Updates
- Poll results update instantly
- WebSocket-based live sync

### 5. Poll Analytics
- Pie/bar charts for results
- Vote percentages

### 6. AI Poll Generator
- User enters a topic
- AI generates poll question + 4 options

### 7. Dashboard
- User's polls
- Trending polls
- Create poll button

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Tailwind CSS |
| Backend | Lovable Cloud (Supabase) |
| Database | PostgreSQL (via Lovable Cloud) |
| Realtime | Supabase Realtime |
| Charts | Recharts |
| AI | Lovable AI Gateway |

## Pages

- Landing Page
- Login Page
- Signup Page
- Dashboard
- Create Poll Page
- Poll Voting Page
- Poll Results Page

## UI Requirements

- Modern design with Sora + Inter fonts
- Responsive layout
- Dark/light mode support
- Smooth animations (framer-motion)
- Clean dashboard with sidebar navigation
- Indigo/Violet/Emerald color palette
