# 💬 ChatApp — AI-Powered React Native Chat Application

A full-featured real-time chat application built with React Native, powered by Firebase and OpenAI (GPT-4o). Supports multilingual UI, Google Sign-In, and AI-assisted conversations.

---

## 📱 Features

- 🔐 **Authentication** — Email/Password Sign Up & Login + Google Sign-In
- 💬 **Real-time Chat** — Powered by Firebase Firestore
- 🤖 **AI Chat** — Integrated with OpenAI GPT-4o for smart responses
- 🌍 **Multi-language Support** — English, Hindi, Arabic, French, German, Spanish, Chinese & more
- 🎨 **Custom Drawer Navigation** — Smooth side menu with user profile
- ⌨️ **Keyboard Handling** — Smart keyboard avoiding view for iOS & Android
- 📱 **Responsive UI** — Works on all screen sizes using `react-native-size-matters`

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React Native (CLI) |
| Language | TypeScript |
| Navigation | React Navigation (Stack + Drawer) |
| Backend | Firebase (Auth + Firestore + Storage) |
| AI | OpenAI GPT-4o API |
| State | React Hooks |
| Forms | React Hook Form + Yup validation |
| Localization | i18next |
| Styling | StyleSheet + react-native-size-matters |

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- React Native CLI setup ([guide](https://reactnative.dev/docs/set-up-your-environment))
- Android Studio (for Android) or Xcode (for iOS)
- Firebase project

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/ChatApp.git
cd ChatApp

# 2. Install dependencies
npm install

# 3. iOS only — install pods
cd ios && pod install && cd ..

# 4. Setup your keys
cp src/keys/keys.example.ts src/keys/keys.ts
# Then edit keys.ts and add your real API keys

# 5. Add Firebase config files
# Place google-services.json in android/app/
# Place GoogleService-Info.plist in ios/

# 6. Run the app
npm run android   # Android
npm run ios       # iOS
```

---

## 🔑 Environment Setup

This project uses API keys that are **not committed to git** for security.

1. Copy the example file:
   ```bash
   cp src/keys/keys.example.ts src/keys/keys.ts
   ```
2. Add your OpenAI API key to `src/keys/keys.ts`
3. Add your Firebase config files (`google-services.json` & `GoogleService-Info.plist`)

---

## 📁 Project Structure

```
src/
├── screens/          # App screens (Login, Signup, Chat)
├── components/       # Reusable UI components
├── Navigation/       # Stack & Drawer navigation setup
├── Services/         # Firebase & Google Sign-In services
├── api/              # OpenAI API integration
├── Hooks/            # Custom React hooks
├── Localization/     # i18n translation files (8 languages)
├── keys/             # API keys (git-ignored)
└── constants/        # App-wide constants
```

---

## 👨‍💻 Author

**Amit Rana**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
