# Design Specification: BharatAI Connect

## 1. Technical Architecture

### 1.1 Tech Stack
- **Frontend:** React with Tailwind CSS (Mobile-first).
- **Icons:** Lucide-React for high-visibility semantic signaling.
- **Intelligence:** 
  - `gemini-3-flash-preview`: For high-speed text reasoning and document vision.
  - `gemini-2.5-flash-native-audio-preview-12-2025`: For low-latency Live Voice sessions.
- **Storage:** Web LocalStorage API (Mocking Convex for hackathon speed and local-first privacy).

### 1.2 Data Flow
1. **Chat:** User Input -> Contextual History Fetch -> Gemini Inference -> Markdown Rendering.
2. **Voice:** Mic -> PCM Buffer -> Gemini Live Socket -> PCM Stream -> Web Audio Context Output.
3. **Vision:** Camera -> Base64 Encoding -> Gemini Vision -> Structured JSON/Text Summary.

## 2. UI/UX Design Principles

### 2.1 Color Palette
- **Primary (Sky 600):** Trust, clarity, and government-adjacent branding.
- **Secondary (Amber 500):** Attention-grabbing for alerts and safety tips.
- **Accent (Emerald 500):** Success states and "Recommended" badges.

### 2.2 Navigation
- **Bottom Tab Bar:** Persistent access to Home, Chat, Documents, and Profile.
- **Gestures:** Large card-based interaction for easy thumb navigation.

### 2.3 Visual Cues
- **Pulse Animations:** Used during voice mode to indicate the AI is "listening" or "speaking."
- **Category Icons:** Semantic icons (e.g., Tractor for Farmer, Graduation Cap for Student) to help low-literacy users identify relevant cards.

## 3. Engineering Decisions

### 3.1 Audio Streaming
To minimize latency in rural India, we avoid standard file-based TTS/STT. By using raw PCM data over the Gemini Live API, we reduce the round-trip time by eliminating encoding/decoding overhead of formats like MP3.

### 3.2 Context Management
The system instruction enforces a "Grandmother-friendly" persona. It prioritizes clarity over brevity and actively suggests next steps (e.g., "Keep your Aadhaar card ready") to prevent user drop-off.

### 3.3 Reliability
- **Retry Logic:** Automatic reconnection for the Live Voice socket.
- **Graceful Degradation:** If voice mode fails due to bandwidth, the app prompts the user to switch to text chat.
