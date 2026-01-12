# 🎨 API Throttling by User Tier – Frontend

This repository contains the **frontend UI** for demonstrating **API throttling based on user tiers (FREE / PREMIUM)**.

The UI is intentionally **minimal and functional**, focusing on behavior rather than visuals.

---

## 🚀 Features

- React + TypeScript
- Tailwind CSS
- Axios with interceptors
- Access token stored in `localStorage`
- Automatic refresh token handling
- Dashboard to test rate limiting
- User tier toggle (FREE ⇄ PREMIUM)
- Logout support

---

## 🧱 Tech Stack

- React
- TypeScript
- Tailwind CSS
- Axios
- React Router

---

## 📁 Project Structure

```txt
src/
├── api/
├── components/
├── hooks/
├── pages/
├── utils/
├── App.tsx
└── main.tsx
```

---

## ▶️ Running the Frontend Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

The frontend will run at:

```
http://localhost:5173
```

---

## 🔐 Authentication Flow

- User logs in or signs up
- Backend returns an **access token**
- Access token is stored in `localStorage`
- Axios interceptor attaches token to every request
- On `401 Unauthorized`, refresh token API is called automatically
- User is logged out if refresh fails

---

## 📊 Dashboard Features

- Send test requests to a rate-limited API
- View:
  - Rate limit
  - Remaining requests
  - Reset time (in seconds)
- Toggle user tier (FREE ⇄ PREMIUM)
- See immediate effect after tier change
- Logout

---

⚠️ **Tier toggle is for testing/demo purposes only**
