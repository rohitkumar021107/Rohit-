# AskSpark: AI-Powered Doubt Ignition Platform

## 🎓 Executive Summary
**AskSpark** is a next-generation educational technology (EdTech) platform designed to bridge the gap between instant AI assistance and deep human expertise. Built with a focus on "Curiosity Mastery," the platform empowers students to ask doubts fearlessly and receive immediate intuitive guidance from Gemini AI, while seamlessly escalating complex queries to a panel of verified expert teachers.

---

## 🚀 Key Features

### 1. Instant AI Doubt Ignition
- **Immediate Response**: Leveraging Google's **Gemini-3 Flash** model, students get instant, step-by-step solutions to common doubts.
- **Subject Classification**: Automated detection of academic subjects (Mathematics, Physics, Programming, etc.) to route queries effectively.
- **Confidence Boosting**: AI responses include "Confidence Boosts"—short, encouraging sentences tailored to the question to keep students motivated.

### 2. Expert Teacher integration
- **Priority Queue**: Doubts that require deeper human intuition are flagged for teachers.
- **Multimedia Solutions**: Teachers can respond with detailed Markdown-formatted text and image attachments (diagrams, handwritten steps).
- **Validation Badge**: Once a teacher provides a solution, it is marked as "Validated," ensuring high-quality control.

### 3. Mastery Tracking & Gamification
- **Personal Confidence Score**: A dynamic score in the Student Dashboard that grows as students resolve doubts and engage with feedback.
- **XP & Rankings**: A competitive ranking system to foster a culture of healthy curiosity.

### 4. Real-time Feedback Loop
- **Star Rating System**: Students can rate both AI and Teacher responses (1-5 stars).
- **Qualitative Comments**: A feedback hub allows students to point out specific areas of satisfaction or confusion, driving platform improvement.

### 5. Spark Vision (Experimental)
- **AI Video Generation**: High-end integration of Google's **Veo** video generation tool.
- **Visual Learning**: Transforms abstract doubt descriptions into 60-second cinematic visual explanations, catering to visual learners.
- **Synthesized Scenarios**: Analyzes the doubt text to create a script and render a high-fidelity visual roadmap.

---

## 🛠 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, Vite, TypeScript |
| **Styling** | Tailwind CSS (Saas Mesh aesthetics) |
| **Animation** | Framer Motion (motion/react) |
| **Backend/DB** | Firebase Firestore (Real-time NoSQL) |
| **Authentication** | Firebase Auth (Google Login) |
| **Storage** | Firebase Storage (High-res image attachments) |
| **AI Engine** | Google Gemini API (@google/genai) |

---

## 📐 System Architecture

### Data Models
- **Users**: Extended profiles for Students (Confidence Scores) and Teachers (Rating, Handled Doubts).
- **Doubts**: Central entity tracking question text, images, subject, and status (`pending`, `ai_answered`, `answered`).
- **Answers**: Relational collection for Teacher-generated solutions.
- **Feedback**: Post-resolution ratings and comments.

### Security
- **Atomic Operations**: Firebase Security Rules ensure that students can only read their own data and verified experts can only answer assigned subjects.
- **Privacy**: PII (Personally Identifiable Information) isolation is strictly enforced.

---

## 🎨 Design Philosophy
AskSpark utilizes a **"Premium Technical"** aesthetic:
- **Glassmorphism**: Translucent cards with subtle backdrop blurs.
- **Indigo & Blue Palette**: Chosen to instill a sense of calm intelligence and focus.
- **Interaction feedback**: 360° rotating icons, pulsing loaders, and smooth page transitions using `AnimatePresence`.

---

## 📈 Future Roadmap
1. **Live Group Sessions**: Video conferencing integration for recurring doubts.
2. **Subject Roadmaps**: AI-generated learning pathways based on historical doubts.
3. **Voice Interaction**: Multi-modal input for asking doubts via speech.

---
**Developed by:** Rohit Kumar & Team
**Date:** April 2026
