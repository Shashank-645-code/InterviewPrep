<div align="center">

🎯 InterviewPrep

AI-Powered Mock Interview Platform

**Practice smarter. Get hired faster.**

InterviewIQ analyses your resume, generates personalised interview questions using GPT-4o-mini, and gives you real-time AI feedback on every answer — scoring your confidence, communication, and correctness.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Firebase](https://img.shields.io/badge/Firebase-Google_Auth-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com)
[![Razorpay](https://img.shields.io/badge/Razorpay-Payments-0D6EFD?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com)

</div>

---

✨ Features

- 📄 **Resume Analysis** — Upload your PDF resume; AI extracts your role, experience, projects, and skills automatically
- 🤖 **Personalised Questions** — GPT-4o-mini generates 5 questions tailored exactly to your background and interview mode
- 🎙️ **HR & Technical Modes** — Choose between HR behavioural interviews or Technical deep-dives
- 📊 **Real-Time AI Scoring** — Every answer is evaluated across **Confidence**, **Communication**, and **Correctness** (each out of 10)
- 📋 **Detailed Reports** — Visual charts, per-question breakdowns, and human-style feedback after each session
- 📥 **PDF Export** — Download your interview report as a PDF
- 💳 **Credits System** — Flexible pay-as-you-go model powered by Razorpay
- 📜 **Interview History** — Track all past sessions and your progress over time

---

## 🖥️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 19 + Vite | UI framework and build tool |
| Tailwind CSS v4 | Utility-first styling |
| Redux Toolkit | Global state management |
| React Router v7 | Client-side routing |
| Recharts | Performance analytics charts |
| react-circular-progressbar | Score visualisation |
| jsPDF + AutoTable | PDF report export |
| Motion (Framer Motion) | Animations |
| Firebase | Google OAuth sign-in |
| Axios | HTTP client |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express 5 | REST API server |
| MongoDB + Mongoose | Database and ODM |
| JWT (jsonwebtoken) | Stateless authentication |
| cookie-parser | HTTP-only cookie handling |
| Multer | Resume file upload (multipart) |
| pdfjs-dist | Server-side PDF text extraction |
| OpenRouter API (GPT-4o-mini) | AI question generation and answer evaluation |
| Razorpay SDK | Payment order creation and verification |
| crypto (HMAC-SHA256) | Payment signature verification |

---

## 📁 Project Structure

```
interviewIQ/
├── client/                         # React frontend (Vite)
│   └── src/
│       ├── components/
│       │   ├── AuthModel.jsx       # Google login modal
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── Step1SetUp.jsx      # Resume upload & setup
│       │   ├── Step2Interview.jsx  # Live interview interface
│       │   ├── Step3Report.jsx     # Score & feedback display
│       │   └── Timer.jsx           # Per-question countdown
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Auth.jsx
│       │   ├── InterviewPage.jsx   # Main interview flow (Step 1→2→3)
│       │   ├── InterviewHistory.jsx
│       │   ├── InterviewReport.jsx
│       │   └── Pricing.jsx
│       ├── redux/
│       │   ├── store.js
│       │   └── userSlice.js        # User state slice
│       └── utils/
│           └── firebase.js         # Firebase config & Google provider
│
└── server/                         # Node.js backend (Express)
    ├── config/
    │   ├── connectDb.js            # MongoDB connection
    │   └── token.js                # JWT generation
    ├── controllers/
    │   ├── auth.controller.js      # Google auth, logout
    │   ├── interview.controller.js # Resume parse, Q gen, scoring
    │   ├── payment.controller.js   # Razorpay order + verify
    │   └── user.controller.js      # Current user
    ├── middlewares/
    │   ├── isAuth.js               # JWT verification middleware
    │   └── multer.js               # File upload config
    ├── models/
    │   ├── user.model.js
    │   ├── interview.model.js
    │   └── payment.model.js
    ├── routes/
    │   ├── auth.route.js
    │   ├── interview.route.js
    │   ├── payment.route.js
    │   └── user.route.js
    ├── services/
    │   ├── openRouter.service.js   # GPT-4o-mini API wrapper
    │   └── razorpay.service.js     # Razorpay instance
    └── index.js                    # App entry point
```

---

## 🔄 How It Works

```
1. Sign In         →  Google OAuth (Firebase) → JWT stored in HTTP-only cookie
       ↓
2. Upload Resume   →  PDF parsed by pdfjs-dist → text sent to GPT-4o-mini
                      AI returns: role, experience, projects, skills
       ↓
3. Start Interview →  Select HR or Technical mode
                      AI generates 5 personalised questions (costs 50 credits)
       ↓
4. Answer Each Q   →  Your answer sent to AI → scored on:
                        • Confidence    (0–10)
                        • Communication (0–10)
                        • Correctness   (0–10)
                      Short human-style feedback returned instantly
       ↓
5. View Report     →  Overall score + per-question breakdown
                      Charts, feedback, export as PDF
       ↓
6. Buy More Credits →  Razorpay checkout → HMAC-SHA256 verified on server
                       Credits added atomically via MongoDB $inc
```

---

## 🗃️ Database Schemas

### User
```js
{
  name:    String   // required
  email:   String   // unique, required
  credits: Number   // default: 100 (free tier)
}
```

### Interview
```js
{
  userId:     ObjectId → User
  role:       String
  experience: String
  mode:       "HR" | "Technical"
  resumeText: String
  questions: [{
    question:      String
    answer:        String     // filled after submission
    feedback:      String     // AI feedback
    score:         Number     // avg of 3 dimensions
    confidence:    Number
    communication: Number
    correctness:   Number
  }]
  finalScore: Number
  status:     "Incompleted" | "completed"
}
```

### Payment
```js
{
  userId:            ObjectId → User
  planId:            String
  amount:            Number
  credits:           Number
  razorpayOrderId:   String
  razorpayPaymentId: String
  status:            "created" | "paid" | "failed"
}
```

---

## 💳 Pricing Plans

| Plan | Price | Credits | Best For |
|---|---|---|---|
| **Free** | ₹0 | 100 credits | Beginners |
| **Starter Pack** | ₹100 | 150 credits | Focused practice |
| **Pro Pack** | ₹500 | 650 credits | Serious job seekers |

> Each interview session costs **50 credits** (5 AI questions + AI evaluation for all answers)

---

🔐 Security

- **Google OAuth** via Firebase — no passwords stored
- **HTTP-only cookies** for JWT storage — not accessible to JavaScript (XSS protection)
- `sameSite: strict` cookie policy — CSRF protection
- **HMAC-SHA256 payment verification** — Razorpay signature validated server-side before any credit is added
- **Idempotent payment endpoint** — duplicate payment callbacks are safely ignored

---

📡 API Reference

Auth
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/google` | ❌ | Sign in / sign up with Google |
| GET | `/api/auth/logout` | ❌ | Clear session cookie |

User
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/user/current-user` | ✅ | Get logged-in user data |

Interview
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/interview/resume` | ✅ | Upload & parse PDF resume |
| POST | `/api/interview/generate-questions` | ✅ | Generate 5 AI questions |
| POST | `/api/interview/submit-answer` | ✅ | Submit answer, get AI score |
| POST | `/api/interview/finish` | ✅ | Finalise and calculate scores |
| GET | `/api/interview/get-interview` | ✅ | Get user's interview history |
| GET | `/api/interview/report/:id` | ✅ | Get specific interview report |

Payment
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/payment/order` | ✅ | Create a Razorpay order |
| POST | `/api/payment/verify` | ✅ | Verify payment & add credits |

---

⚙️ Getting Started

 Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)
- Firebase project with Google Auth enabled
- OpenRouter API key
- Razorpay account (Key ID + Key Secret)

---

1. Clone the Repository

```bash
git clone https://github.com/your-username/interviewIQ.git
cd interviewIQ
```

---

2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
PORT=6000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

OPENROUTER_API_KEY=your_openrouter_api_key

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start the server:

bash
npm run dev


Server runs on `http://localhost:6000`

---

### 3. Frontend Setup

bash
cd client
npm install


Create a `.env` file inside `client/`:

env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
VITE_SERVER_URL=http://localhost:6000


Start the frontend:
bash
npm run dev


Frontend runs on `http://localhost:5173`

---

4. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a project → Enable **Authentication** → Enable **Google** as a sign-in provider
3. Add `http://localhost:5173` to Authorized Domains
4. Copy your Firebase config keys into `client/.env`

---

🤖 AI Integration

InterviewIQ uses **OpenRouter** as the AI gateway with **GPT-4o-mini** as the model.

**Three AI calls power the entire experience:**

| Call | Input | Output |
|---|---|---|
| **Resume Analysis** | Raw PDF text | `{role, experience, projects, skills}` as JSON |
| **Question Generation** | Role + experience + mode + resume | 5 personalised questions (one per line) |
| **Answer Evaluation** | Question + user's answer | `{confidence, communication, correctness, finalScore, feedback}` as JSON |

> **Why OpenRouter instead of OpenAI directly?**
> OpenRouter provides a single API for multiple models. This means the model can be swapped (e.g., from GPT-4o-mini to Claude or Gemini) without changing any code — just the model string in `openRouter.service.js`.

---

🚀 Future Improvements

- [ ] Voice input support (Web Speech API)
- [ ] Whisper-based audio transcription
- [ ] Email reports after interview completion
- [ ] Admin dashboard for analytics
- [ ] S3 file storage instead of local disk
- [ ] Retry + queue system for AI calls (BullMQ)
- [ ] Leaderboard and community features
- [ ] Mobile app (React Native)

---

📸 Screenshots

> _Add screenshots of Home, Interview flow, and Report page here_

---

👨‍💻 Author

Built with ❤️ by **[Your Name]**

- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [your-linkedin](https://linkedin.com/in/your-profile)

---

<div align="center">

**If this project helped you, give it a ⭐ — it means a lot!**

</div>
