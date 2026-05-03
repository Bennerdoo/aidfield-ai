# 🚨 AidField AI

<div align="center">
  <p><strong>Offline-First Emergency First-Aid Assistant Powered by Dual-Tier Intelligence</strong></p>
  
  [![Expo](https://img.shields.io/badge/Expo-1C1E24?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
  [![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
  [![Gemini AI](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlebard&logoColor=white)](https://deepmind.google/technologies/gemini/)
</div>

---

## 📖 Overview

**AidField AI** is an offline-first mobile application designed to provide real-time, actionable first aid guidance to untrained bystanders during medical emergencies. Engineered specifically for low-connectivity environments (such as rural or peri-urban regions), AidField guarantees life-saving instructions are available anytime, anywhere—regardless of internet availability.

The application leverages a **Two-Tier Intelligence System**. When offline, it relies on a local relational SQLite database and a rapid keyword-matching routing engine. When a stable internet connection is detected, the app dynamically elevates its capabilities by utilizing the **Gemini 2.0 Flash AI model** for highly nuanced, conversational symptom triage and dynamic instruction generation.

## ✨ Core Features

*   🌍 **100% Offline Capable:** Core functionality runs entirely locally using `expo-sqlite`, providing instant access to over 50 structured emergency protocols.
*   🧠 **Two-Tier Intelligence:** 
    *   **Offline Engine:** Token-based keyword matcher and decision tree logic for reliable, deterministic guidance.
    *   **Online AI Fallback:** Seamless integration with Google's Gemini API for dynamic symptom parsing.
*   🗣️ **Bilingual Support (English/Swahili):** Instantly toggle language preferences for both UI text and Text-To-Speech (TTS).
*   🔊 **Hands-Free Navigation:** Step-by-step audible instructions via `expo-speech` allowing users to focus entirely on the patient.
*   📡 **Connectivity-Aware Routing:** Custom network hooks automatically monitor connection status to route queries to the appropriate engine.
*   💾 **Medical History Logging:** Secure local persistence of previous triage sessions and emergency scenarios.

---

## 🏗️ Architecture

AidField is built on a modular, highly scalable React Native architecture using the Expo framework.

```text
📦 src
 ┣ 📂 api         # Gemini AI Client and JSON Response Formatters
 ┣ 📂 components  # Reusable UI components (Headers, Modals, Badges)
 ┣ 📂 context     # Global State Management (Zustand/React Context)
 ┣ 📂 db          # SQLite Service, Schemas, and Seed Data
 ┣ 📂 engine      # Offline Logic: Keyword Matcher, Decision Trees, Routers
 ┣ 📂 navigation  # React Navigation Stacks and Tab configurations
 ┣ 📂 screens     # Primary Application Views
 ┣ 📂 theme       # Centralized Design System (Colors, Typography, Spacing)
 ┗ 📂 types       # TypeScript Interface Definitions
```

### 🗄️ Database Schema
The offline capability is powered by a relational SQLite architecture consisting of:
*   `categories` - Groupings of medical events (e.g., Trauma, Poisoning).
*   `scenarios` - The primary emergency situations.
*   `steps` - Sequential, actionable instructions mapped to scenarios.
*   `improvised_resources` - Real-world alternatives for missing medical gear (e.g., using a clean shirt instead of gauze).
*   `history` & `user_settings` - Local persistence layer.

---

## 🚀 Getting Started

Follow these instructions to run the application on your local machine or physical device.

### Prerequisites
*   Node.js (v18 or higher recommended)
*   Expo CLI (`npm install -g expo-cli`)
*   Expo Go App installed on your physical iOS or Android device (for rapid testing).

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YourUsername/aidfield-ai.git
   cd aidfield
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # Or if resolving native dependency mismatches:
   npx expo install --fix
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your Google Gemini API Key:
   ```env
   EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the Development Server:**
   ```bash
   npx expo start -c
   ```

5. **Run the App:**
   *   Scan the QR code in the terminal using the **Expo Go** app on your phone.
   *   Press `a` to run on an Android Emulator.
   *   Press `i` to run on an iOS Simulator.

---

## 🛠️ Building for Production (APK/AAB)

To generate a standalone Android `.apk` file for side-loading, we utilize **Expo Application Services (EAS)**.

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```
2. **Login to Expo:**
   ```bash
   eas login
   ```
3. **Configure the Project:**
   ```bash
   eas build:configure
   ```
   *Ensure your `eas.json` has the preview profile set to `"buildType": "apk"`.*
4. **Trigger the Build:**
   ```bash
   eas build -p android --profile preview
   ```
   *Once complete, EAS will provide a direct download link to your installable APK.*

---

## 🎨 Design & UI/UX
The UI was meticulously crafted to ensure legibility and ease of use under high-stress conditions.
*   **High Contrast:** Deep reds, bright whites, and distinct iconography ensure clarity.
*   **Touch Targets:** Oversized buttons and padded rows prevent accidental misclicks.
*   **Accessibility First:** Large typography driven by `Inter` Google Fonts.

> **Note:** The UI design system references original Figma mockups to maintain strict aesthetic consistency.

---

## ⚠️ Disclaimer
**AidField AI is an informational tool only.** It does not replace professional medical advice, diagnosis, or treatment. In a life-threatening emergency, always contact your local emergency services (e.g., 999, 112, 911) immediately.

---

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
