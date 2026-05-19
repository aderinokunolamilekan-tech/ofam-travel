from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
import sqlite3
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import secrets
import os
from contextlib import contextmanager

# ── App setup ──────────────────────────────────────────────────────────────────
app = FastAPI(title="OFAM Travels API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace with your frontend domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBasic()

# ── Config (use environment variables in production) ───────────────────────────
ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "ofam2024secure")
SMTP_HOST      = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT      = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER      = os.getenv("SMTP_USER", "ofamtravels@gmail.com")
SMTP_PASS      = os.getenv("SMTP_PASS", "")          # Set your Gmail App Password
NOTIFY_EMAIL   = os.getenv("NOTIFY_EMAIL", "ofamtravels@gmail.com")
DB_PATH        = os.getenv("DB_PATH", "ofam.db")

# ── Database ───────────────────────────────────────────────────────────────────
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()

def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.executescript("""
            CREATE TABLE IF NOT EXISTS inquiries (
                id          INTEGER PRIMARY KEY AUTOINCREMENT,
                name        TEXT    NOT NULL,
                email       TEXT    NOT NULL,
                phone       TEXT,
                service     TEXT,
                message     TEXT    NOT NULL,
                status      TEXT    DEFAULT 'new',
                created_at  TEXT    DEFAULT (datetime('now')),
                updated_at  TEXT    DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS bookings (
                id              INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name       TEXT    NOT NULL,
                email           TEXT    NOT NULL,
                phone           TEXT    NOT NULL,
                service_type    TEXT    NOT NULL,
                destination     TEXT,
                travel_date     TEXT,
                return_date     TEXT,
                num_travelers   INTEGER DEFAULT 1,
                notes           TEXT,
                status          TEXT    DEFAULT 'pending',
                created_at      TEXT    DEFAULT (datetime('now')),
                updated_at      TEXT    DEFAULT (datetime('now'))
            );
        """)

init_db()

# ── Auth ───────────────────────────────────────────────────────────────────────
def require_admin(credentials: HTTPBasicCredentials = Depends(security)):
    ok_user = secrets.compare_digest(credentials.username.encode(), ADMIN_USERNAME.encode())
    ok_pass = secrets.compare_digest(credentials.password.encode(), ADMIN_PASSWORD.encode())
    if not (ok_user and ok_pass):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
            headers={"WWW-Authenticate": "Basic"},
        )
    return credentials.username

# ── Email helper ───────────────────────────────────────────────────────────────
def send_email(to: str, subject: str, body_html: str):
    """Send email via SMTP. Silently skips if SMTP_PASS not configured."""
    if not SMTP_PASS:
        print(f"[EMAIL SKIPPED — no SMTP_PASS] To: {to} | Subject: {subject}")
        return
    try:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = subject
        msg["From"]    = SMTP_USER
        msg["To"]      = to
        msg.attach(MIMEText(body_html, "html"))
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_USER, SMTP_PASS)
            server.sendmail(SMTP_USER, to, msg.as_string())
    except Exception as e:
        print(f"[EMAIL ERROR] {e}")

# ── Schemas ────────────────────────────────────────────────────────────────────
class ContactForm(BaseModel):
    name:    str
    email:   EmailStr
    phone:   Optional[str] = None
    service: Optional[str] = None
    message: str

class BookingForm(BaseModel):
    full_name:     str
    email:         EmailStr
    phone:         str
    service_type:  str   # visa | flight | hotel | tour
    destination:   Optional[str] = None
    travel_date:   Optional[str] = None
    return_date:   Optional[str] = None
    num_travelers: Optional[int] = 1
    notes:         Optional[str] = None

class StatusUpdate(BaseModel):
    status: str

# ── Contact / Inquiry endpoints ────────────────────────────────────────────────
@app.post("/api/contact", status_code=201, tags=["Public"])
def submit_contact(form: ContactForm, db: sqlite3.Connection = Depends(get_db)):
    """Receive a contact form submission from the website."""
    db.execute(
        "INSERT INTO inquiries (name, email, phone, service, message) VALUES (?,?,?,?,?)",
        (form.name, form.email, form.phone, form.service, form.message)
    )
    db.commit()

    # Notify admin
    send_email(
        to=NOTIFY_EMAIL,
        subject=f"New Inquiry from {form.name} — OFAM Travels",
        body_html=f"""
        <h2 style="color:#1B4F72">New Contact Form Submission</h2>
        <table>
          <tr><td><b>Name:</b></td><td>{form.name}</td></tr>
          <tr><td><b>Email:</b></td><td>{form.email}</td></tr>
          <tr><td><b>Phone:</b></td><td>{form.phone or '—'}</td></tr>
          <tr><td><b>Service:</b></td><td>{form.service or '—'}</td></tr>
          <tr><td><b>Message:</b></td><td>{form.message}</td></tr>
        </table>
        """
    )

    # Auto-reply to client
    send_email(
        to=form.email,
        subject="We received your message — OFAM Travels Limited",
        body_html=f"""
        <h2 style="color:#1B4F72">Hello {form.name},</h2>
        <p>Thank you for reaching out to <b>OFAM Travels Limited</b>. We have received your message and will get back to you within 24 hours.</p>
        <p>For urgent enquiries, call us: <b>+234 706 640 3377</b> or chat on WhatsApp.</p>
        <br>
        <p style="color:#888">OFAM Travels Limited · Abeokuta & Lagos, Nigeria</p>
        """
    )

    return {"message": "Thank you! We'll be in touch within 24 hours."}


# ── Booking endpoints ──────────────────────────────────────────────────────────
@app.post("/api/bookings", status_code=201, tags=["Public"])
def create_booking(form: BookingForm, db: sqlite3.Connection = Depends(get_db)):
    """Submit a travel booking request."""
    db.execute(
        """INSERT INTO bookings
           (full_name, email, phone, service_type, destination, travel_date, return_date, num_travelers, notes)
           VALUES (?,?,?,?,?,?,?,?,?)""",
        (form.full_name, form.email, form.phone, form.service_type,
         form.destination, form.travel_date, form.return_date,
         form.num_travelers, form.notes)
    )
    db.commit()

    send_email(
        to=NOTIFY_EMAIL,
        subject=f"New Booking Request: {form.service_type.upper()} — {form.full_name}",
        body_html=f"""
        <h2 style="color:#FF6B35">New Booking Request</h2>
        <table>
          <tr><td><b>Name:</b></td><td>{form.full_name}</td></tr>
          <tr><td><b>Email:</b></td><td>{form.email}</td></tr>
          <tr><td><b>Phone:</b></td><td>{form.phone}</td></tr>
          <tr><td><b>Service:</b></td><td>{form.service_type}</td></tr>
          <tr><td><b>Destination:</b></td><td>{form.destination or '—'}</td></tr>
          <tr><td><b>Travel Date:</b></td><td>{form.travel_date or '—'}</td></tr>
          <tr><td><b>Return Date:</b></td><td>{form.return_date or '—'}</td></tr>
          <tr><td><b>Travelers:</b></td><td>{form.num_travelers}</td></tr>
          <tr><td><b>Notes:</b></td><td>{form.notes or '—'}</td></tr>
        </table>
        """
    )

    send_email(
        to=form.email,
        subject="Booking Request Received — OFAM Travels Limited",
        body_html=f"""
        <h2 style="color:#1B4F72">Hello {form.full_name},</h2>
        <p>Your <b>{form.service_type}</b> booking request has been received. Our team will review and contact you within 24 hours to confirm details and pricing.</p>
        <p>For urgent enquiries: <b>+234 706 640 3377</b></p>
        <br>
        <p style="color:#888">OFAM Travels Limited · Abeokuta & Lagos, Nigeria</p>
        """
    )

    return {"message": "Booking request received! We'll confirm within 24 hours."}


# ── Admin endpoints ────────────────────────────────────────────────────────────
@app.get("/api/admin/inquiries", tags=["Admin"])
def list_inquiries(
    status: Optional[str] = None,
    admin: str = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db)
):
    """List all contact form inquiries. Filter by status: new | read | resolved."""
    query = "SELECT * FROM inquiries"
    params = []
    if status:
        query += " WHERE status = ?"
        params.append(status)
    query += " ORDER BY created_at DESC"
    rows = db.execute(query, params).fetchall()
    return [dict(r) for r in rows]


@app.patch("/api/admin/inquiries/{inquiry_id}", tags=["Admin"])
def update_inquiry_status(
    inquiry_id: int,
    body: StatusUpdate,
    admin: str = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db)
):
    """Update inquiry status: new | read | resolved."""
    db.execute(
        "UPDATE inquiries SET status=?, updated_at=datetime('now') WHERE id=?",
        (body.status, inquiry_id)
    )
    db.commit()
    return {"message": "Status updated"}


@app.get("/api/admin/bookings", tags=["Admin"])
def list_bookings(
    status: Optional[str] = None,
    admin: str = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db)
):
    """List all booking requests. Filter by status: pending | confirmed | cancelled."""
    query = "SELECT * FROM bookings"
    params = []
    if status:
        query += " WHERE status = ?"
        params.append(status)
    query += " ORDER BY created_at DESC"
    rows = db.execute(query, params).fetchall()
    return [dict(r) for r in rows]


@app.patch("/api/admin/bookings/{booking_id}", tags=["Admin"])
def update_booking_status(
    booking_id: int,
    body: StatusUpdate,
    admin: str = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db)
):
    """Update booking status: pending | confirmed | cancelled."""
    db.execute(
        "UPDATE bookings SET status=?, updated_at=datetime('now') WHERE id=?",
        (body.status, booking_id)
    )
    db.commit()
    return {"message": "Status updated"}


@app.get("/api/admin/stats", tags=["Admin"])
def get_stats(
    admin: str = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db)
):
    """Dashboard summary stats."""
    inquiries  = db.execute("SELECT COUNT(*) FROM inquiries").fetchone()[0]
    new_inq    = db.execute("SELECT COUNT(*) FROM inquiries WHERE status='new'").fetchone()[0]
    bookings   = db.execute("SELECT COUNT(*) FROM bookings").fetchone()[0]
    pending_bk = db.execute("SELECT COUNT(*) FROM bookings WHERE status='pending'").fetchone()[0]
    confirmed  = db.execute("SELECT COUNT(*) FROM bookings WHERE status='confirmed'").fetchone()[0]
    by_service = db.execute(
        "SELECT service_type, COUNT(*) as count FROM bookings GROUP BY service_type"
    ).fetchall()

    return {
        "total_inquiries":    inquiries,
        "new_inquiries":      new_inq,
        "total_bookings":     bookings,
        "pending_bookings":   pending_bk,
        "confirmed_bookings": confirmed,
        "bookings_by_service": [dict(r) for r in by_service],
    }


@app.get("/", tags=["Health"])
def root():
    return {"status": "OFAM Travels API is running 🚀"}
