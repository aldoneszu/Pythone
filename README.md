# PyAcademy — Python Learning Platform
## Complete Setup Guide

---

## 📁 Project Structure

```
python-platform/
├── index.html          ← Landing page
├── login.html          ← Login page
├── register.html       ← Registration page
├── dashboard.html      ← Student dashboard
├── lesson.html         ← Lesson viewer + quiz engine
├── admin.html          ← Admin panel (role-protected)
├── css/
│   └── style.css       ← All styles (dark hacker theme)
└── js/
    ├── firebase.js     ← Firebase init & auth exports
    ├── app.js          ← Core app logic & utilities
    └── lessons.js      ← Full curriculum data (18 lessons)
```

---

## 🔥 Firebase Setup (REQUIRED)

### Step 1 — Enable Authentication

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select project: `adminscriptstarko`
3. Go to **Authentication → Sign-in method**
4. Enable **Email/Password** provider
5. Click Save

### Step 2 — Set Realtime Database Rules

Go to **Realtime Database → Rules** and paste:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid || root.child('users').child(auth.uid).child('role').val() === 'admin'",
        ".write": "$uid === auth.uid || root.child('users').child(auth.uid).child('role').val() === 'admin'"
      }
    },
    "usernames": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "results": {
      "$uid": {
        ".read": "$uid === auth.uid || root.child('users').child(auth.uid).child('role').val() === 'admin'",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

### Step 3 — Create Admin User

1. Go to **Authentication → Users → Add user**
2. Email: `mahmoud@app.local`
3. Password: `Mahmoud2020@@`
4. After creating, copy the **UID**

5. Go to **Realtime Database** and manually add:

```
users/
  {THE_UID_YOU_COPIED}/
    username: "mahmoud"
    role: "admin"
    device: "desktop"
    joined: 1700000000000
    last_activity: 1700000000000
    progress:
      completed: []
      current_lesson: 1
```

> ⚠️ Admin credentials are NEVER in frontend code — only stored in Firebase Auth + DB.

### Step 4 — Deploy to GitHub Pages

1. Create a GitHub repository
2. Upload ALL files maintaining the folder structure
3. Go to repo **Settings → Pages**
4. Source: **Deploy from branch → main → / (root)**
5. Your site will be live at: `https://yourusername.github.io/repo-name/`

---

## 🔐 Security Architecture

| Feature | Implementation |
|---------|---------------|
| Authentication | Firebase Auth (Email/Password) |
| Session Persistence | browserLocalPersistence |
| Admin Detection | DB role check (`role === 'admin'`), NOT by username |
| Route Protection | `requireAdmin()` checks DB before rendering |
| Password visible | Never stored, Firebase handles it |
| Username system | `username@app.local` fake email internally |

---

## 📚 Curriculum (18 Lessons)

| # | Lesson | Track | XP |
|---|--------|-------|----|
| 1 | What is Python & First Program | Basics | 100 |
| 2 | Variables & Data Types | Basics | 120 |
| 3 | Operators & Expressions | Basics | 130 |
| 4 | Strings — Text Mastery | Basics | 140 |
| 5 | User Input & Type Conversion | Basics | 130 |
| 6 | Conditional Statements | Logic | 150 |
| 7 | Loops — for & while | Logic | 160 |
| 8 | Lists & List Operations | Logic | 170 |
| 9 | Dictionaries & Sets | Logic | 180 |
| 10 | Functions — Reusable Code | Logic | 200 |
| 11 | OOP — Classes & Objects | OOP | 220 |
| 12 | Inheritance & Polymorphism | OOP | 250 |
| 13 | File Handling | Files | 190 |
| 14 | Exception Handling | Files | 200 |
| 15 | APIs & HTTP Requests | Files | 250 |
| 16 | Project: To-Do List App | Projects | 300 |
| 17 | Project: Web Scraper | Projects | 350 |
| 18 | Project: Data Analysis | Projects | 400 |

**Total XP: 3,370**

---

## 🎮 How It Works

1. **Student registers** → username only → stored as `username@app.local`
2. **First login** → device selection modal (Mobile/Desktop) → setup guide shown
3. **Dashboard** → progress bar, lesson list, achievements
4. **Lesson** → deep explanation → example code → full code with COPY button → quiz
5. **Quiz fails** → lesson stays locked, retry message shown
6. **Quiz passes** → next lesson unlocked, XP awarded
7. **Admin** → `admin.html` → view all users, progress, scores, attempts

---

## 👨‍💻 Developer

**Mahmoud Gamal — 01013091169**
