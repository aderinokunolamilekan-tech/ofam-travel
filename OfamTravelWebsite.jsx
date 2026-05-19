import { useState, useEffect } from "react";

const NAV_LINKS = ["Home", "About", "Services", "Contact"];

const SERVICES = [
  {
    icon: "🛂",
    title: "Visa Services",
    desc: "Professional visa guidance and application support for Schengen, UK, US, Canada, and more. We handle your paperwork with precision.",
    color: "#FF6B35",
  },
  {
    icon: "✈️",
    title: "Flight Booking",
    desc: "Affordable local and international flight reservations with trusted airlines worldwide. Best fares, guaranteed.",
    color: "#1B4F72",
  },
  {
    icon: "🏨",
    title: "Hotel Reservation",
    desc: "Book comfortable, affordable hotels worldwide with ease — from budget stays to luxury escapes.",
    color: "#FF6B35",
  },
  {
    icon: "🗺️",
    title: "Tour Packages",
    desc: "Exciting travel packages for vacations, family trips, honeymoons, and business tours. Fully customized.",
    color: "#1B4F72",
  },
];

const WHY_CHOOSE = [
  { icon: "⚡", text: "Fast & Reliable Visa Processing" },
  { icon: "💰", text: "Affordable Flight Booking" },
  { icon: "🌍", text: "Hotel Reservations Worldwide" },
  { icon: "📦", text: "Customized Tour Packages" },
  { icon: "🤝", text: "Trusted Customer Support" },
];

const STATS = [
  { number: "5,000+", label: "Happy Travelers" },
  { number: "50+", label: "Countries Covered" },
  { number: "10+", label: "Years Experience" },
  { number: "98%", label: "Success Rate" },
];

export default function OfamTravelWebsite() {
  const [activeNav, setActiveNav] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Playfair Display', 'Georgia', serif", background: "#FAFAF8", color: "#1a1a1a", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; }
        .dm { font-family: 'DM Sans', sans-serif; }
        .serif { font-family: 'Playfair Display', serif; }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; color: inherit; }
        .nav-link { font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase; cursor: pointer; transition: color 0.2s; position: relative; }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 2px; background: #FF6B35; transition: width 0.3s; }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .nav-link:hover, .nav-link.active { color: #FF6B35; }
        .btn-primary { display: inline-block; background: #FF6B35; color: white; padding: 14px 32px; border-radius: 2px; font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; transition: background 0.2s, transform 0.15s; border: none; }
        .btn-primary:hover { background: #e55a25; transform: translateY(-1px); }
        .btn-outline { display: inline-block; border: 1.5px solid white; color: white; padding: 13px 32px; border-radius: 2px; font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; transition: all 0.2s; background: transparent; }
        .btn-outline:hover { background: white; color: #1B4F72; }
        .service-card { background: white; border: 1px solid #E8E5DF; padding: 40px 32px; transition: transform 0.25s, box-shadow 0.25s; position: relative; overflow: hidden; }
        .service-card::before { content: ''; position: absolute; bottom: 0; left: 0; width: 4px; height: 0; background: #FF6B35; transition: height 0.3s; }
        .service-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
        .service-card:hover::before { height: 100%; }
        .input-field { width: 100%; border: 1.5px solid #D5D0C8; background: #FAFAF8; padding: 14px 16px; font-family: 'DM Sans', sans-serif; font-size: 15px; color: #1a1a1a; border-radius: 2px; outline: none; transition: border-color 0.2s; }
        .input-field:focus { border-color: #1B4F72; }
        .stat-item { text-align: center; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.7s ease forwards; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .float { animation: float 4s ease-in-out infinite; }
      `}</style>

      {/* HEADER */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(27,79,114,0.97)" : "#1B4F72",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        transition: "all 0.3s",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.2)" : "none",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 44, height: 44, background: "#FF6B35", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>✈</div>
            <div>
              <div className="serif" style={{ color: "white", fontSize: 18, fontWeight: 700, letterSpacing: "0.05em", lineHeight: 1.1 }}>OFAM TRAVELS</div>
              <div className="dm" style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase" }}>Limited</div>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", gap: 36, alignItems: "center" }} className="desktop-nav">
            {NAV_LINKS.map((link) => (
              <span key={link} className={`nav-link ${activeNav === link ? "active" : ""}`} style={{ color: "white" }} onClick={() => scrollTo(link)}>
                {link}
              </span>
            ))}
            <a href="https://wa.me/2347066403377" target="_blank" rel="noreferrer" className="btn-primary" style={{ padding: "10px 22px", fontSize: 13 }}>
              Book Now
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: "white", fontSize: 26, cursor: "pointer" }} className="menu-btn">☰</button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{ background: "#1B4F72", padding: "16px 32px 24px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            {NAV_LINKS.map((link) => (
              <div key={link} onClick={() => scrollTo(link)} style={{ padding: "12px 0", color: "white", fontFamily: "'DM Sans', sans-serif", fontSize: 15, cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                {link}
              </div>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0D2E45 0%, #1B4F72 50%, #2C3E50 100%)", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 72 }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 400, height: 400, border: "1px solid rgba(255,107,53,0.2)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", top: "15%", right: "9%", width: 300, height: 300, border: "1px solid rgba(255,107,53,0.15)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: 500, height: 500, background: "rgba(255,107,53,0.05)", borderRadius: "50%" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", width: "100%" }}>
          {/* Left */}
          <div className="fade-up">
            <div className="dm" style={{ color: "#FF6B35", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 20, fontWeight: 500 }}>
              Your Trusted Travel Partner
            </div>
            <h1 className="serif" style={{ fontSize: "clamp(40px, 5vw, 68px)", fontWeight: 900, color: "white", lineHeight: 1.1, marginBottom: 28 }}>
              Explore The World<br />
              <span style={{ color: "#FF6B35" }}>With Confidence</span>
            </h1>
            <p className="dm" style={{ fontSize: 17, color: "rgba(255,255,255,0.7)", lineHeight: 1.8, marginBottom: 40, maxWidth: 480 }}>
              OFAM Travels Limited provides trusted visa assistance, flight booking, hotel reservations, and unforgettable tour packages — for individuals, families, and businesses across Nigeria.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="https://wa.me/2347066403377" target="_blank" rel="noreferrer" className="btn-primary">
                Chat on WhatsApp
              </a>
              <a href="tel:+2347066403377" className="btn-outline">
                Call Us Now
              </a>
            </div>
          </div>

          {/* Right — Why Choose card */}
          <div className="float" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 4, padding: "40px 36px", backdropFilter: "blur(10px)" }}>
            <h3 className="serif" style={{ color: "white", fontSize: 22, fontWeight: 700, marginBottom: 28 }}>Why Choose OFAM Travels?</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {WHY_CHOOSE.map((item, i) => (
                <div key={i} className="dm" style={{ display: "flex", alignItems: "center", gap: 16, color: "rgba(255,255,255,0.85)", fontSize: 15 }}>
                  <span style={{ fontSize: 20, minWidth: 28 }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 32, paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.1)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {STATS.map((s, i) => (
                <div key={i} className="stat-item">
                  <div className="serif" style={{ color: "#FF6B35", fontSize: 26, fontWeight: 700 }}>{s.number}</div>
                  <div className="dm" style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, letterSpacing: "0.05em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 32px", background: "#FAFAF8" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div className="dm" style={{ color: "#FF6B35", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16, fontWeight: 500 }}>About Us</div>
            <h2 className="serif" style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, color: "#1B4F72", lineHeight: 1.2, marginBottom: 28 }}>
              A Decade of Trusted Travel Expertise
            </h2>
            <p className="dm" style={{ fontSize: 16, color: "#555", lineHeight: 1.9, marginBottom: 20 }}>
              OFAM Travels Limited is a professional travel and tourism company dedicated to helping clients achieve stress-free travel experiences. With offices in <strong>Abeokuta</strong> and <strong>Lagos</strong>, we provide trusted travel solutions tailored to your needs.
            </p>
            <p className="dm" style={{ fontSize: 16, color: "#555", lineHeight: 1.9, marginBottom: 36 }}>
              Whether you are planning a vacation, business trip, study abroad, or family travel, our experienced team is committed to delivering excellent service from booking to landing.
            </p>
            <div style={{ display: "flex", gap: 32 }}>
              {[["Abeokuta", "Main Office"], ["Lagos", "Branch Office"]].map(([city, role]) => (
                <div key={city} style={{ borderLeft: "3px solid #FF6B35", paddingLeft: 16 }}>
                  <div className="serif" style={{ fontSize: 18, fontWeight: 700, color: "#1B4F72" }}>{city}</div>
                  <div className="dm" style={{ fontSize: 13, color: "#888" }}>{role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative panel */}
          <div style={{ position: "relative" }}>
            <div style={{ background: "#1B4F72", borderRadius: 4, padding: "56px 48px", color: "white" }}>
              <div className="serif" style={{ fontSize: 40, fontWeight: 900, color: "#FF6B35", marginBottom: 8 }}>10+</div>
              <div className="dm" style={{ fontSize: 16, opacity: 0.8, marginBottom: 32 }}>Years Serving Travelers</div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: 28 }}>
                {["Schengen Visa", "UK & US Visa", "Study Abroad", "Hajj & Umrah Packages", "Corporate Travel"].map((item, i) => (
                  <div key={i} className="dm" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, fontSize: 15, opacity: 0.85 }}>
                    <span style={{ color: "#FF6B35", fontSize: 18 }}>→</span> {item}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "absolute", bottom: -20, right: -20, width: 120, height: 120, background: "#FF6B35", borderRadius: 4, zIndex: -1 }} />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 32px", background: "#F2F0EB" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="dm" style={{ color: "#FF6B35", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16, fontWeight: 500 }}>What We Do</div>
            <h2 className="serif" style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, color: "#1B4F72" }}>Our Services</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {SERVICES.map((s, i) => (
              <div key={i} className="service-card">
                <div style={{ fontSize: 40, marginBottom: 20 }}>{s.icon}</div>
                <h3 className="serif" style={{ fontSize: 22, fontWeight: 700, color: s.color, marginBottom: 14 }}>{s.title}</h3>
                <p className="dm" style={{ fontSize: 15, color: "#666", lineHeight: 1.8 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ background: "#FF6B35", padding: "80px 32px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 className="serif" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "white", marginBottom: 20 }}>
            Ready To Travel With OFAM Travels?
          </h2>
          <p className="dm" style={{ fontSize: 17, color: "rgba(255,255,255,0.85)", marginBottom: 40, lineHeight: 1.8 }}>
            Let us handle your travel plans while you focus on enjoying your journey. We are committed to making your travel dreams a reality.
          </p>
          <a href="https://wa.me/2347066403377" target="_blank" rel="noreferrer" className="btn-outline" style={{ borderColor: "white", color: "white", fontSize: 15 }}>
            Chat on WhatsApp ↗
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 32px", background: "#FAFAF8" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
          {/* Info */}
          <div>
            <div className="dm" style={{ color: "#FF6B35", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16, fontWeight: 500 }}>Get In Touch</div>
            <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 700, color: "#1B4F72", marginBottom: 28 }}>Contact Us</h2>
            <p className="dm" style={{ fontSize: 16, color: "#666", lineHeight: 1.9, marginBottom: 40 }}>
              Reach out to OFAM Travels Limited for all your travel and visa needs. Our team is available to help you plan the perfect trip.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { label: "Phone", value: "+234 706 640 3377", href: "tel:+2347066403377", icon: "📞" },
                { label: "Email", value: "ofamtravels@gmail.com", href: "mailto:ofamtravels@gmail.com", icon: "✉️" },
                { label: "Offices", value: "Abeokuta & Lagos, Nigeria", href: null, icon: "📍" },
                { label: "Facebook", value: "facebook.com/ofamtravels", href: "https://facebook.com/ofamtravels", icon: "📘" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, background: "#F2F0EB", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div className="dm" style={{ fontSize: 12, color: "#999", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="dm" style={{ fontSize: 15, color: "#1B4F72", fontWeight: 500 }}>{item.value}</a>
                    ) : (
                      <div className="dm" style={{ fontSize: 15, color: "#333", fontWeight: 500 }}>{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{ background: "white", border: "1px solid #E8E5DF", padding: "48px 40px" }}>
            <h3 className="serif" style={{ fontSize: 26, fontWeight: 700, color: "#1B4F72", marginBottom: 32 }}>Send Us A Message</h3>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <p className="dm" style={{ fontSize: 18, color: "#1B4F72", fontWeight: 500 }}>Message sent! We'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <label className="dm" style={{ fontSize: 12, color: "#999", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>Your Name</label>
                  <input className="input-field" placeholder="John Doe" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div>
                  <label className="dm" style={{ fontSize: 12, color: "#999", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>Email Address</label>
                  <input className="input-field" type="email" placeholder="you@example.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                </div>
                <div>
                  <label className="dm" style={{ fontSize: 12, color: "#999", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>Your Message</label>
                  <textarea className="input-field" rows={5} placeholder="Tell us about your travel needs..." value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} required style={{ resize: "vertical" }} />
                </div>
                <button type="submit" className="btn-primary" style={{ width: "100%", textAlign: "center" }}>
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0D2033", color: "rgba(255,255,255,0.7)", padding: "48px 32px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24, marginBottom: 40, paddingBottom: 40, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 40, height: 40, background: "#FF6B35", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✈</div>
              <div>
                <div className="serif" style={{ color: "white", fontSize: 16, fontWeight: 700 }}>OFAM TRAVELS LIMITED</div>
                <div className="dm" style={{ fontSize: 11, opacity: 0.5, letterSpacing: "0.1em" }}>Your Trusted Travel Partner</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 28 }}>
              {NAV_LINKS.map(link => (
                <span key={link} onClick={() => scrollTo(link)} className="dm" style={{ fontSize: 13, cursor: "pointer", letterSpacing: "0.05em", textTransform: "uppercase", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#FF6B35"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}
                >
                  {link}
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <p className="dm" style={{ fontSize: 13 }}>© {new Date().getFullYear()} OFAM Travels Limited. All Rights Reserved.</p>
            <p className="dm" style={{ fontSize: 13 }}>Abeokuta & Lagos, Nigeria · +234 706 640 3377</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
