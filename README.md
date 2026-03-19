# 🚗💧 WashO — Doorstep Car & Bike Wash

India's premium doorstep car and bike wash booking app. Book in 30 seconds, expert arrives in 60 minutes.

## ⚡ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Vanilla CSS (Glassmorphism dark theme) |
| Routing | React Router v6 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Phone OTP |
| Deployment | Vercel + GitHub Actions |
| Fonts | Syne (headings) + DM Sans (body) |

## 📁 Project Structure

```
washo/
├── public/assets/          # Logo, mockups, marketing assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── BottomNav       # Fixed bottom navigation
│   │   ├── ServiceCard     # Service display card
│   │   ├── PackageCard     # Pricing package card
│   │   ├── BookingCard     # Booking summary card
│   │   └── ExpertCard      # Wash expert info card
│   ├── pages/              # 11 app screens
│   │   ├── Splash          # Animated splash screen
│   │   ├── Onboarding      # 3-step carousel
│   │   ├── Login           # Mobile OTP auth
│   │   ├── Home            # Dashboard
│   │   ├── Book            # Booking flow
│   │   ├── Payment         # Payment methods
│   │   ├── Tracking        # Live expert tracking
│   │   ├── Confirm         # Booking confirmation
│   │   ├── History         # Past bookings
│   │   ├── Profile         # User profile
│   │   └── Notifications   # Push alerts
│   ├── App.jsx             # Router setup
│   ├── main.jsx            # Entry point
│   └── index.css           # Design system
├── supabase/schema.sql     # Database schema + RLS + triggers
├── .github/workflows/      # CI/CD pipeline
└── vercel.json             # Deployment config
```

## 🚀 Local Setup

### Prerequisites
- Node.js 18+ and npm

### Installation
```bash
# Clone the repo
git clone https://github.com/your-username/washo.git
cd washo

# Install dependencies
npm install

# Start dev server
npm run dev
```

The app will be running at `http://localhost:3000`.

### Environment Variables
Copy `.env.example` to `.env` and fill in your Supabase credentials:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## 🗄️ Database Setup

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run `supabase/schema.sql`
3. Copy your project URL and anon key to `.env`

## 🌐 Deployment

### Vercel
1. Connect your GitHub repo to Vercel
2. Set environment variables in Vercel dashboard
3. Push to `main` branch — auto-deploys via GitHub Actions

### Manual Build
```bash
npm run build    # Output in dist/
npm run preview  # Preview production build
```

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#04090F` |
| Primary Blue | `#0057FF` |
| Cyan Accent | `#00C8FF` |
| Mint | `#00FFD1` |
| Surface | `#111827` |

---

*Built with ❤️ for WashO — India's Premium Doorstep Wash App*
