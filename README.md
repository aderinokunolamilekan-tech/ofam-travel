# OFAM Travels — Backend API

FastAPI backend for OFAM Travels Limited website.  
Handles contact form submissions, booking requests, email notifications, and an admin dashboard API.

---

## Features
- ✅ Contact form submissions (saved to SQLite)
- ✅ Email notifications to OFAM admin on every submission
- ✅ Auto-reply email to the customer
- ✅ Flight/hotel/visa/tour booking requests
- ✅ Admin API: view inquiries & bookings, update statuses
- ✅ Dashboard stats endpoint
- ✅ HTTP Basic Auth for all admin routes

---

## Quickstart (Local)

```bash
# 1. Clone / navigate to this folder
cd ofam-backend

# 2. Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Set environment variables
cp .env.example .env
# Edit .env with your real values

# 5. Run the server
uvicorn main:app --reload --port 8000
```

API is now live at: http://localhost:8000  
Interactive docs: http://localhost:8000/docs

---

## API Endpoints

### Public (no auth)
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/contact` | Submit contact form |
| POST | `/api/bookings` | Submit booking request |

### Admin (HTTP Basic Auth)
| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/admin/stats` | Dashboard summary stats |
| GET | `/api/admin/inquiries` | List all inquiries (`?status=new`) |
| PATCH | `/api/admin/inquiries/{id}` | Update inquiry status |
| GET | `/api/admin/bookings` | List all bookings (`?status=pending`) |
| PATCH | `/api/admin/bookings/{id}` | Update booking status |

Default admin login: `admin` / `ofam2024secure` — **change in .env before deploying!**

---

## Email Setup (Gmail)

1. Enable 2-Step Verification on your Gmail account
2. Go to **Google Account → Security → App Passwords**
3. Create an App Password for "Mail"
4. Paste it into `SMTP_PASS` in your `.env`

If `SMTP_PASS` is empty, emails are skipped (logged to console) — safe for local testing.

---

## Connect to the Frontend

In your React website, update the contact form submit handler:

```js
const handleSubmit = async (e) => {
  e.preventDefault();
  const res = await fetch("https://YOUR_API_URL/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  const data = await res.json();
  if (res.ok) setSubmitted(true);
};
```

---

## Deployment Options

### Option A — Railway (Easiest, Free tier)
1. Push this folder to a GitHub repo
2. Go to https://railway.app → New Project → Deploy from GitHub
3. Add environment variables in Railway dashboard
4. Railway auto-detects FastAPI and deploys

### Option B — Render
1. Push to GitHub
2. Go to https://render.com → New Web Service
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add env vars in Render dashboard

### Option C — VPS (DigitalOcean / Hetzner)
```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
# Use nginx as reverse proxy + certbot for HTTPS
```

---

## Production Checklist
- [ ] Change `ADMIN_PASSWORD` in `.env`
- [ ] Set `SMTP_PASS` with your Gmail App Password
- [ ] Replace `allow_origins=["*"]` in `main.py` with your frontend domain
- [ ] Switch SQLite to PostgreSQL for high traffic (use `databases` or `SQLAlchemy`)
- [ ] Add rate limiting (`slowapi`) to public endpoints
- [ ] Set up HTTPS (SSL certificate)
