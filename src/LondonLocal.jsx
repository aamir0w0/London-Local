import { useState, useEffect, useRef } from "react";

// ─── FONTS & ICONS (injected once) ──────────────────────────────────────────
const GlobalStyles = () => (
  <>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link
      href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Lato:wght@300;400;700&display=swap"
      rel="stylesheet"
    />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
    />
    <style>{`
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: 'Lato', sans-serif; background: #0e0e0e; color: #f0f0f0; }
      h1,h2,h3,h4 { font-family: 'Playfair Display', serif; }
      em { font-style: italic; color: #C9A84C; }
      a { text-decoration: none; color: inherit; }

      /* Ticker */
      @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .ticker-run { animation: ticker 28s linear infinite; }

      /* Reveal */
      .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.6s ease, transform 0.6s ease; }
      .reveal.visible { opacity: 1; transform: translateY(0); }

      /* Scrollbar */
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: #111; }
      ::-webkit-scrollbar-thumb { background: #C9A84C; border-radius: 3px; }
    `}</style>
  </>
);

// ─── DATA ───────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { page: "home", label: "Home" },
  { page: "about", label: "About" },
  { page: "explore", label: "Explore" },
  { page: "contact", label: "Contact" },
];

const TICKER_ITEMS = [
  "Welcome to London", "Big Ben", "Tower Bridge", "Hyde Park",
  "The Thames", "Notting Hill", "Covent Garden", "The Shard", "Buckingham Palace",
];

const ESSENTIALS = [
  { icon: "fa-train-subway", title: "The Tube & Transport", desc: "Get your Oyster card or use contactless. The London Underground runs 24/7 on weekends. Download the TfL Go app for live updates.", link: "Transport Guide" },
  { icon: "fa-house", title: "Finding Accommodation", desc: "From university halls to private rentals — understand your options and know your rights as a tenant in the UK.", link: "Housing Guide", featured: true },
  { icon: "fa-sterling-sign", title: "Banking & Finance", desc: "Open a UK bank account, manage your student finances, and discover student discounts with your NUS card.", link: "Finance Tips" },
  { icon: "fa-stethoscope", title: "NHS & Healthcare", desc: "Register with a local GP as soon as you arrive. As an international student you are entitled to NHS healthcare.", link: "Health Info" },
  { icon: "fa-mobile-screen", title: "SIM & Connectivity", desc: "Get a UK SIM from Vodafone, EE or Three. Most student areas have excellent 5G coverage and affordable plans.", link: "SIM Guide" },
  { icon: "fa-passport", title: "Visas & BRP", desc: "Collect your Biometric Residence Permit within 10 days of arrival. Keep it safe — you will need it often.", link: "Visa Info" },
];

const NEIGHBOURHOODS = [
  { color: "#C9A84C", zone: "Zone 1", icon: "fa-building-columns", name: "Bloomsbury", desc: "Home to UCL, SOAS and the British Museum. A classic student neighbourhood with great libraries and cafés.", tags: ["Student Hub", "Museums", "Central"] },
  { color: "#E8927C", zone: "Zone 2", icon: "fa-music", name: "Shoreditch", desc: "East London's creative heart. Street art, independent coffee shops and the city's best nightlife.", tags: ["Nightlife", "Creative", "Trendy"] },
  { color: "#B8A0C8", zone: "Zone 2", icon: "fa-tree", name: "Hackney", desc: "Vibrant, diverse and affordable. Victoria Park, Broadway Market and a thriving food scene.", tags: ["Diverse", "Affordable", "Parks"] },
  { color: "#90C890", zone: "Zone 2", icon: "fa-utensils", name: "Brixton", desc: "Cultural melting pot with amazing food markets, live music venues and strong community spirit.", tags: ["Culture", "Food", "Music"] },
];

const TIPS = [
  { title: "Always Tap In AND Tap Out", desc: "On the Tube always touch your Oyster or card both entering and exiting or you will be charged the maximum fare automatically." },
  { title: "Free World-Class Museums", desc: "The British Museum, V&A, Natural History Museum and Tate Modern are all completely free to enter any day of the week." },
  { title: "Carry Your Student ID Always", desc: "Most theatres, cinemas, restaurants and shops offer generous student discounts. Never leave halls without it." },
  { title: "Try a Sunday Roast", desc: "It is a beloved British ritual. Find a good local pub for a Sunday roast — affordable, filling and very cultural." },
  { title: "Pack for Rain Every Day", desc: "London weather is unpredictable. Buy a compact umbrella and a waterproof jacket during your very first week here." },
  { title: "Night Tube on Fridays & Saturdays", desc: "The Tube runs all night on key lines at weekends — a safe and affordable way to get home after a late evening out." },
];

const ATTRACTIONS = [
  { icon: "fa-landmark", badge: "Free Entry", name: "British Museum", loc: "Bloomsbury, WC1B", desc: "World-class collection spanning 2 million years of human history. Always free. Perfect for a rainy afternoon in London." },
  { icon: "fa-bridge", badge: "Iconic", name: "Tower Bridge", loc: "Tower Hill, SE1", desc: "The most recognisable bridge in London. Walk across it for free or pay to go inside for stunning glass floor views of the Thames." },
  { icon: "fa-tree", badge: "Free Entry", name: "Hyde Park", loc: "Westminster, W2", desc: "350 acres of green space in central London. Rent a pedalo on the Serpentine or simply lie in the grass on a sunny afternoon." },
  { icon: "fa-palette", badge: "Free Entry", name: "Tate Modern", loc: "Bankside, SE1", desc: "One of the world's greatest modern art galleries, housed in a stunning converted power station on the South Bank of the Thames." },
  { icon: "fa-store", badge: "Food Market", name: "Borough Market", loc: "Southwark, SE1", desc: "London's oldest food market. Incredible street food from around the world, artisan produce and an unbeatable atmosphere." },
  { icon: "fa-building-columns", badge: "Student Fave", name: "National Gallery", loc: "Trafalgar Square, WC2", desc: "Over 2,300 paintings from 1250 to 1900, including Van Gogh, Monet and Rembrandt. Always completely free to visit." },
];

const TRANSPORT = [
  { color: "#003399", icon: "fa-train-subway", name: "The Underground", desc: "The Tube covers 272 stations across 11 lines. Get an Oyster card or use contactless and download the TfL Go app." },
  { color: "#E41F11", icon: "fa-bus", name: "London Buses", desc: "Over 700 bus routes running 24 hours. Cheaper than the Tube and you see the city. Cash is not accepted — use contactless only." },
  { color: "#6B3FA0", icon: "fa-train", name: "Overground & Rail", desc: "Great for outer zones not covered by the Tube. The Elizabeth line is excellent for east-west travel across the city." },
  { color: "#4CAF50", icon: "fa-bicycle", name: "Santander Cycles", desc: "London's bike hire scheme. Pick up and drop off at hundreds of docking stations across the city for just £1.65 per 30 mins." },
];

const DEALS = [
  { icon: "fa-masks-theater", title: "West End Theatre Tickets", desc: "Many West End shows offer day seats and student standby tickets from just £10 to £25. Check official theatre websites the morning of the show." },
  { icon: "fa-burger", title: "Restaurant & Food Deals", desc: "Nando's, Pizza Express, Pret a Manger and hundreds of independent restaurants offer student discounts. Always ask before you order." },
  { icon: "fa-book", title: "Waterstones & Bookshops", desc: "Waterstones offers a 10% student discount on all books in store. Perfect for stocking up on your reading list." },
  { icon: "fa-film", title: "Cinema Student Prices", desc: "Odeon, Vue and Cineworld all offer student tickets at reduced prices. Odeon's student pass is particularly good value." },
  { icon: "fa-dumbbell", title: "Gym Memberships", desc: "The Better network and PureGym both offer student pricing. Most university gyms are heavily subsidised and included in your student fees." },
  { icon: "fa-laptop", title: "Apple, Adobe & Software", desc: "Apple offers significant student discounts on MacBooks and iPads. Adobe Creative Cloud is up to 60% off with a student email address." },
  { icon: "fa-train", title: "Railcard for Travel", desc: "A 16-25 Railcard costs £30 a year and saves you 1/3 on all UK rail fares. It pays for itself after just a couple of journeys outside London." },
  { icon: "fa-headphones", title: "Spotify & Streaming", desc: "Spotify, Apple Music and Amazon Prime all offer heavily discounted student plans. Spotify student plan includes Hulu and SHOWTIME as a bundle." },
];

const VALUES = [
  { icon: "fa-handshake", title: "Locals Lead the Way", desc: "Every recommendation on LondonLocal comes from someone who actually lives here. Residents and long-term students are the real experts." },
  { icon: "fa-graduation-cap", title: "Built for Student Life Too", desc: "International students are not just passing through — they are building lives here. LondonLocal has dedicated spaces for student communities." },
  { icon: "fa-earth-europe", title: "Welcome Without Borders", desc: "Whether you are here for two days or two years, speaking English or still learning — every person deserves to feel genuinely welcomed." },
  { icon: "fa-clock-rotate-left", title: "Real Time, Real City", desc: "London changes by the hour. Our community shares what is happening right now — not outdated guides or stale blog posts from three years ago." },
  { icon: "fa-comments", title: "Conversation Over Content", desc: "We are not a feed of polished posts. We are a conversation. Ask a question, get a real answer from someone who lives nearby." },
  { icon: "fa-lock-open", title: "Free for Everyone, Always", desc: "LondonLocal is completely free to join — for tourists, for students, for residents. No paywalls, no premium tiers for essentials." },
];

const STATS_ABOUT = [
  { num: "110K+", label: "Active Community Members" },
  { num: "140+", label: "Neighbourhoods Represented" },
  { num: "6.2K", label: "Posts Shared Daily" },
  { num: "80+", label: "Countries in Our Network" },
];

const FAQS = [
  { icon: "fa-credit-card", q: "How do I get an Oyster card?", a: "You can collect an Oyster card from any London Underground station ticket machine or staff window. Online applications are also available through the official TfL website. It costs £7 as a deposit, which is refundable when you return the card." },
  { icon: "fa-user-doctor", q: "How do I register with a GP?", a: "Find your nearest GP practice using the NHS website by entering your postcode. Visit in person or call to register. You will need proof of address and your passport. Do this within your first week of arriving." },
  { icon: "fa-building-columns", q: "Which banks are best for international students?", a: "Monzo and Starling are very popular with international students as they can be opened quickly online with no credit history required. HSBC, Barclays and Lloyds also offer student accounts but may require more documentation." },
  { icon: "fa-house", q: "What is the average student rent in London?", a: "University halls typically cost £150 to £250 per week including bills. Private accommodation in inner London zones costs £700 to £1,200 per month for a room. Zones 2 to 3 offer better value at £650 to £900 per month on average." },
  { icon: "fa-passport", q: "Do I need a Biometric Residence Permit?", a: "Yes — if you are a non-EU student studying in the UK for more than six months, you will need a BRP. You should receive a letter telling you where to collect it within ten days of arriving. Always keep this document safe." },
  { icon: "fa-briefcase", q: "Can international students work in the UK?", a: "Most student visas allow you to work up to 20 hours per week during term time and full time during official university holidays. Always check the specific conditions printed on your visa or BRP before starting any employment." },
];

const CONTACT_INFO = [
  { icon: "fa-envelope", title: "Email Us", sub: "For general questions and enquiries", value: "hello@londonlocal.co.uk" },
  { icon: "fa-phone", title: "Call Us", sub: "Monday to Friday, 9am to 5pm GMT", value: "+44 20 0000 0000" },
  { icon: "fa-map-location-dot", title: "Find Us", sub: "We are based in central London", value: "London, United Kingdom" },
  { icon: "fa-brands fa-instagram", title: "Follow Us", sub: "Stay updated on our social channels", value: "@londonlocal_uk" },
];

const QUICK_RESOURCES = [
  "Student Visa Guidance (UK.gov)",
  "TfL Oyster Card Application",
  "NHS GP Registration",
  "UKCISA — Student Advice",
];

const FOOTER_COLS = [
  { heading: "Pages", links: ["Home", "About Us", "Explore", "Contact"] },
  { heading: "Resources", links: ["Transport Guide", "Housing Tips", "NHS Registration", "Student Discounts"] },
  { heading: "Contact Us", items: [
    { icon: "fa-envelope", text: "hello@londonlocal.co.uk" },
    { icon: "fa-map-pin", text: "London, United Kingdom" },
    { icon: "fa-phone", text: "+44 20 0000 0000" },
    { icon: "fa-clock", text: "Mon – Fri, 9am – 6pm" },
  ]},
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add("visible"); }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────

function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false);
  return (
    <nav style={{ background: "#0a0a0a", borderBottom: "1px solid #222", position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <i className="fa-solid fa-crown" style={{ color: "#C9A84C", fontSize: 20 }} />
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "#fff", fontWeight: 700 }}>
            London<em style={{ color: "#C9A84C" }}>Local</em>
          </span>
        </button>

        {/* Desktop links */}
        <ul style={{ display: "flex", gap: 4, listStyle: "none" }} className="hide-mobile">
          {NAV_LINKS.map(l => (
            <li key={l.page}>
              <button
                onClick={() => setPage(l.page)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  padding: "8px 16px", borderRadius: 6, fontSize: 14, fontFamily: "'Lato', sans-serif",
                  color: page === l.page ? "#C9A84C" : "rgba(255,255,255,0.7)",
                  borderBottom: page === l.page ? "2px solid #C9A84C" : "2px solid transparent",
                  fontWeight: page === l.page ? 700 : 400,
                  transition: "all 0.2s",
                }}
              >{l.label}</button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setPage("contact")}
          className="hide-mobile"
          style={{ background: "#C9A84C", color: "#0a0a0a", border: "none", borderRadius: 6, padding: "9px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "'Lato', sans-serif" }}
        >
          Get Help
        </button>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="show-mobile" style={{ background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer" }}>
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: "#111", borderTop: "1px solid #222", padding: "12px 24px 16px" }}>
          {NAV_LINKS.map(l => (
            <button key={l.page} onClick={() => { setPage(l.page); setOpen(false); }}
              style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", color: page === l.page ? "#C9A84C" : "#ccc", padding: "12px 0", fontSize: 15, cursor: "pointer", fontFamily: "'Lato', sans-serif", borderBottom: "1px solid #222" }}>
              {l.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:768px){.hide-mobile{display:none!important;}}
        @media(min-width:769px){.show-mobile{display:none!important;}}
      `}</style>
    </nav>
  );
}

function Footer({ setPage }) {
  return (
    <footer style={{ background: "#060606", borderTop: "1px solid #1a1a1a", padding: "60px 24px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <i className="fa-solid fa-crown" style={{ color: "#C9A84C", fontSize: 18 }} />
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "#fff" }}>
                London<em style={{ color: "#C9A84C" }}>Local</em>
              </span>
            </button>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>Your essential guide to student life in one of the world's greatest cities.</p>
            <div style={{ display: "flex", gap: 10 }}>
              {["fa-brands fa-instagram", "fa-brands fa-x-twitter", "fa-brands fa-tiktok", "fa-brands fa-youtube"].map(ic => (
                <a key={ic} href="#" style={{ width: 34, height: 34, borderRadius: "50%", background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.5)", fontSize: 13, transition: "background 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#C9A84C"}
                  onMouseLeave={e => e.currentTarget.style.background = "#1a1a1a"}>
                  <i className={`fa-solid ${ic}`} />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLS.map(col => (
            <div key={col.heading}>
              <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, color: "#C9A84C", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.1em" }}>{col.heading}</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links && col.links.map(l => (
                  <li key={l}><a href="#" style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#C9A84C"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.45)"}>{l}</a></li>
                ))}
                {col.items && col.items.map(item => (
                  <li key={item.text} style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.4)", fontSize: 13 }}>
                    <i className={`fa-solid ${item.icon}`} style={{ color: "#C9A84C", fontSize: 11, width: 14 }} />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: 20, textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: 12 }}>
          © 2026 LondonLocal. Built for international students and visitors arriving in London.
        </div>
      </div>
    </footer>
  );
}

function PageHeader({ breadcrumb, title, sub }) {
  return (
    <section style={{ background: "linear-gradient(160deg, #0a0a0a 0%, #141414 60%, #1a150a 100%)", padding: "80px 24px 64px", borderBottom: "1px solid #1a1a1a" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, fontSize: 12, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em" }}>
          <span>Home</span>
          <i className="fa-solid fa-chevron-right" style={{ fontSize: 9 }} />
          <span style={{ color: "#C9A84C" }}>{breadcrumb}</span>
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,6vw,3.5rem)", color: "#fff", lineHeight: 1.15, marginBottom: 20 }}
          dangerouslySetInnerHTML={{ __html: title }} />
        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 16, lineHeight: 1.8, maxWidth: 600 }}>{sub}</p>
      </div>
    </section>
  );
}

function CtaBand({ icon, title, sub, btnLabel, btnPage, setPage }) {
  return (
    <section style={{ background: "linear-gradient(135deg, #1a130a 0%, #0f0f0f 100%)", borderTop: "1px solid #2a2010", borderBottom: "1px solid #2a2010", padding: "72px 24px", textAlign: "center" }}>
      <i className={`fa-solid ${icon}`} style={{ color: "#C9A84C", fontSize: 36, marginBottom: 20, display: "block" }} />
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem,4vw,2.4rem)", color: "#fff", marginBottom: 16 }}
        dangerouslySetInnerHTML={{ __html: title }} />
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, marginBottom: 32, maxWidth: 480, margin: "0 auto 32px" }}>{sub}</p>
      <button onClick={() => setPage(btnPage)}
        style={{ background: "#C9A84C", color: "#0a0a0a", border: "none", borderRadius: 6, padding: "14px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Lato', sans-serif" }}>
        {btnLabel} <i className="fa-solid fa-arrow-right" style={{ marginLeft: 8 }} />
      </button>
    </section>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────

function HomePage({ setPage }) {
  const r1 = useReveal(), r2 = useReveal(), r3 = useReveal();

  return (
    <div>
      {/* Ticker */}
      <div style={{ background: "#C9A84C", overflow: "hidden", whiteSpace: "nowrap", padding: "10px 0" }}>
        <div className="ticker-run" style={{ display: "inline-flex", gap: 32, fontSize: 12, fontWeight: 700, color: "#0a0a0a", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <i className={`fa-solid ${i % TICKER_ITEMS.length === 0 ? "fa-star" : "fa-circle"}`} style={{ fontSize: 6 }} />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section style={{ background: "linear-gradient(160deg,#060606 0%,#111 55%,#0f0c04 100%)", padding: "100px 24px 80px", textAlign: "center", position: "relative" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#1a1a1a", border: "1px solid #333", borderRadius: 20, padding: "7px 16px", fontSize: 12, color: "#C9A84C", marginBottom: 32, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
            <i className="fa-solid fa-location-dot" /> London, United Kingdom
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.8rem,8vw,5rem)", color: "#fff", lineHeight: 1.1, marginBottom: 24 }}>
            Your New City<br /><em>Awaits You</em>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 17, lineHeight: 1.8, maxWidth: 580, margin: "0 auto 40px" }}>
            The ultimate local guide for international students and visitors arriving in London. From navigating the Tube to finding your favourite chippy — we have got you covered.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap", marginBottom: 56 }}>
            <button onClick={() => setPage("explore")} style={{ background: "#C9A84C", color: "#0a0a0a", border: "none", borderRadius: 6, padding: "14px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Lato', sans-serif" }}>
              Explore London <i className="fa-solid fa-arrow-right" style={{ marginLeft: 8 }} />
            </button>
            <button onClick={() => setPage("about")} style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 6, padding: "14px 28px", fontWeight: 400, fontSize: 15, cursor: "pointer", fontFamily: "'Lato', sans-serif" }}>
              Learn More
            </button>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
            {[["500k+", "Students in London"], ["200+", "Universities & Colleges"], ["33", "Boroughs to Discover"]].map(([num, lbl], i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: "#C9A84C", fontWeight: 900 }}>{num}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, letterSpacing: "0.08em", marginTop: 4 }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 64, color: "rgba(255,255,255,0.2)", fontSize: 20 }}>
          <i className="fa-solid fa-chevron-down" />
        </div>
      </section>

      {/* Essentials */}
      <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div ref={r1} className="reveal" style={{ marginBottom: 48 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              <i className="fa-solid fa-bolt" /> Quick Essentials
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff" }}>
              Everything You Need<br /><em>On Arrival</em>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {ESSENTIALS.map((e) => (
              <div key={e.title}
                style={{ background: e.featured ? "linear-gradient(135deg,#1a130a,#251c0e)" : "#111", border: e.featured ? "1px solid #C9A84C44" : "1px solid #1e1e1e", borderRadius: 12, padding: "28px 24px", transition: "border-color 0.2s" }}
                onMouseEnter={el => el.currentTarget.style.borderColor = "#C9A84C66"}
                onMouseLeave={el => el.currentTarget.style.borderColor = e.featured ? "#C9A84C44" : "#1e1e1e"}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: e.featured ? "#C9A84C22" : "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <i className={`fa-solid ${e.icon}`} style={{ color: "#C9A84C", fontSize: 18 }} />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "#fff", marginBottom: 10 }}>{e.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>{e.desc}</p>
                <span style={{ color: "#C9A84C", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                  {e.link} <i className="fa-solid fa-arrow-right" style={{ fontSize: 10, marginLeft: 4 }} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighbourhoods */}
      <section style={{ padding: "80px 24px", background: "#080808" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div ref={r2} className="reveal" style={{ marginBottom: 48 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              <i className="fa-solid fa-map-pin" /> Neighbourhoods
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff" }}>
              Find Your<br /><em>Part of the City</em>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {NEIGHBOURHOODS.map(h => (
              <div key={h.name} style={{ background: "#111", borderRadius: 12, overflow: "hidden", border: "1px solid #1e1e1e" }}>
                <div style={{ background: `${h.color}22`, borderBottom: `3px solid ${h.color}`, padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ background: "#0a0a0a", color: h.color, fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 12, letterSpacing: "0.08em" }}>{h.zone}</span>
                  <i className={`fa-solid ${h.icon}`} style={{ color: h.color, fontSize: 22 }} />
                </div>
                <div style={{ padding: "20px" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "#fff", marginBottom: 8 }}>{h.name}</h3>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.7, marginBottom: 14 }}>{h.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {h.tags.map(t => <span key={t} style={{ background: "#1a1a1a", color: "rgba(255,255,255,0.5)", fontSize: 11, padding: "3px 10px", borderRadius: 4 }}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section style={{ padding: "80px 24px", background: "#0d0d0d" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div ref={r3} className="reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 60, alignItems: "start" }}>
            <div style={{ background: "linear-gradient(160deg,#1a130a,#100e06)", border: "1px solid #C9A84C33", borderRadius: 16, padding: "40px 32px", textAlign: "center" }}>
              <i className="fa-solid fa-lightbulb" style={{ color: "#C9A84C", fontSize: 40, marginBottom: 20 }} />
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", lineHeight: 1.2, marginBottom: 16 }}>Insider<br />Knowledge</div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.7 }}>Tips from students and visitors who have been exactly where you are.</p>
            </div>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
                <i className="fa-solid fa-star" /> Student Tips
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem,4vw,2.4rem)", color: "#fff", marginBottom: 28 }}>
                Local Know-How<br /><em>That Really Helps</em>
              </h2>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 0 }}>
                {TIPS.map((t, i) => (
                  <li key={i} style={{ display: "flex", gap: 16, padding: "18px 0", borderBottom: "1px solid #1a1a1a" }}>
                    <i className="fa-solid fa-check-circle" style={{ color: "#C9A84C", fontSize: 18, marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <strong style={{ color: "#fff", fontSize: 14, display: "block", marginBottom: 6 }}>{t.title}</strong>
                      <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.7 }}>{t.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand icon="fa-crown" title={"Ready to Explore<br /><em>Your New Home?</em>"} sub="Join thousands of international students and visitors who have settled into London life with our help." btnLabel="Start Exploring" btnPage="explore" setPage={setPage} />
    </div>
  );
}

// ─── ABOUT PAGE ──────────────────────────────────────────────────────────────

function AboutPage({ setPage }) {
  const r1 = useReveal(), r2 = useReveal();

  return (
    <div>
      <PageHeader breadcrumb="About" title={"New to London?<br /><em>You Belong</em><br />Here."} sub="LondonLocal is the community social network built for everyone arriving in this city — whether you are here for a weekend, a semester, or a whole new chapter of your life." />

      {/* Story */}
      <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 60, alignItems: "start" }}>
          <div ref={r1} className="reveal">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>Who We Are</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff", marginBottom: 32 }}>
              One City.<br /><em>Every Kind<br />of Arrival.</em>
            </h2>
            <div style={{ background: "linear-gradient(160deg,#1a130a,#100e06)", border: "1px solid #C9A84C33", borderRadius: 16, padding: "32px", textAlign: "center" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#C9A84C22", border: "2px solid #C9A84C44", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <i className="fa-solid fa-people-group" style={{ color: "#C9A84C", fontSize: 24 }} />
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, color: "#C9A84C", letterSpacing: "0.2em", textTransform: "uppercase" }}>Est. 2023</div>
            </div>
          </div>
          <div ref={r2} className="reveal">
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 15, lineHeight: 1.9, marginBottom: 20 }}>
              London welcomes millions of people every year — tourists excited for their first weekend, international students arriving for three or four years of university life. <strong style={{ color: "#fff" }}>What they all share is the same feeling when they land: where do I even begin?</strong>
            </p>
            <div style={{ borderLeft: "3px solid #C9A84C", paddingLeft: 24, margin: "28px 0", color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.8, fontStyle: "italic", fontFamily: "'Playfair Display', serif" }}>
              "Whether you have three days or three years in this city, you deserve to experience it the way locals do. LondonLocal makes sure you never have to figure it out alone."
            </div>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 15, lineHeight: 1.9, marginBottom: 28 }}>
              For international students, it means something deeper: <strong style={{ color: "#fff" }}>finding your community, settling into your neighbourhood, and building a life in a city that can feel enormous at first.</strong>
            </p>
            <button onClick={() => setPage("explore")} style={{ background: "#C9A84C", color: "#0a0a0a", border: "none", borderRadius: 6, padding: "13px 26px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Lato', sans-serif" }}>
              Explore the Network <i className="fa-solid fa-arrow-right" style={{ marginLeft: 8 }} />
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: "linear-gradient(135deg,#1a130a,#0f0f0f)", padding: "64px 24px", borderTop: "1px solid #2a2010", borderBottom: "1px solid #2a2010" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32, marginBottom: 48 }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.05)", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Our Community</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem,4vw,2.4rem)", color: "#fff" }}>Our Targeted<br /><em>Network Numbers</em></h2>
            </div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.8, maxWidth: 320 }}>Tourists, international students, and proud Londoners — all sharing the same city, all connected through LondonLocal.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 2 }}>
            {STATS_ABOUT.map((s, i) => (
              <div key={i} style={{ background: "#0a0a0a", padding: "32px 24px", textAlign: "center", border: "1px solid #1a1a1a" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#C9A84C", fontWeight: 900, marginBottom: 8 }}>{s.num}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, letterSpacing: "0.06em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 56 }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>Mission & Values</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,4vw,2.6rem)", color: "#fff", marginBottom: 20 }}>Why We<br /><em>Built This</em></h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.8 }}>Arriving somewhere new should feel exciting, not isolating. We built LondonLocal because every person who comes to this city deserves to feel connected from day one.</p>
            </div>
            <div style={{ background: "linear-gradient(160deg,#1a130a,#100e06)", border: "1px solid #C9A84C33", borderRadius: 12, padding: "32px" }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontSize: 15, marginBottom: 16, letterSpacing: "0.1em", textTransform: "uppercase" }}>Our Mission</h3>
              <blockquote style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, lineHeight: 1.9, fontStyle: "italic", fontFamily: "'Playfair Display', serif" }}>
                "To make every arrival in London — whether for a weekend trip or a four-year degree — feel supported, connected, and genuinely at home in the world's most dynamic city."
              </blockquote>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {VALUES.map(v => (
              <div key={v.title} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 12, padding: "28px 24px" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#C9A84C44"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1e1e"}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <i className={`fa-solid ${v.icon}`} style={{ color: "#C9A84C", fontSize: 18 }} />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: "#fff", marginBottom: 10 }}>{v.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand icon="fa-crown" title={"Arriving in London —<br />for a <em>visit or a degree?</em>"} sub="Join thousands of tourists, international students, and local residents already sharing the city they love. It is free, it is instant, and it makes London feel like home far sooner than you expect." btnLabel="Join Free Today" btnPage="contact" setPage={setPage} />
    </div>
  );
}

// ─── EXPLORE PAGE ────────────────────────────────────────────────────────────

function ExplorePage({ setPage }) {
  return (
    <div>
      <PageHeader breadcrumb="Explore" title={"Discover London<br /><em>Like a Local</em>"} sub="Landmarks, hidden gems, transport tips, food markets and cultural spots — everything a student needs to explore this incredible city." />

      {/* Attractions */}
      <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              <i className="fa-solid fa-map-location-dot" /> Top Attractions
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff" }}>
              Must-See<br /><em>London Landmarks</em>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {ATTRACTIONS.map(p => (
              <div key={p.name} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 12, overflow: "hidden" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#C9A84C44"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1e1e"}>
                <div style={{ background: "linear-gradient(160deg,#1a130a,#0f0f0f)", padding: "32px 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <i className={`fa-solid ${p.icon}`} style={{ color: "#C9A84C", fontSize: 32 }} />
                  <span style={{ background: "#C9A84C22", border: "1px solid #C9A84C44", color: "#C9A84C", fontSize: 10, fontWeight: 700, padding: "4px 10px", borderRadius: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.badge}</span>
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, color: "#fff", marginBottom: 8 }}>{p.name}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.35)", fontSize: 12, marginBottom: 12 }}>
                    <i className="fa-solid fa-location-dot" style={{ color: "#C9A84C", fontSize: 10 }} />
                    {p.loc}
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.7 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transport */}
      <section style={{ padding: "80px 24px", background: "#080808" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              <i className="fa-solid fa-route" /> Getting Around
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff" }}>
              London<br /><em>Transport Guide</em>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {TRANSPORT.map(t => (
              <div key={t.name} style={{ background: "#111", borderRadius: 12, overflow: "hidden", border: "1px solid #1e1e1e" }}>
                <div style={{ background: `${t.color}22`, borderBottom: `3px solid ${t.color}`, padding: "24px", display: "flex", justifyContent: "center" }}>
                  <div style={{ width: 50, height: 50, borderRadius: "50%", background: t.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <i className={`fa-solid ${t.icon}`} style={{ color: "#fff", fontSize: 20 }} />
                  </div>
                </div>
                <div style={{ padding: "20px" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "#fff", marginBottom: 10 }}>{t.name}</h3>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.7 }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deals */}
      <section style={{ padding: "80px 24px", background: "linear-gradient(160deg,#0a0a0a,#0f0c04)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              <i className="fa-solid fa-tag" /> Exclusive Deals
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff" }}>
              Student Discounts<br /><em>Worth Knowing</em>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {DEALS.map(d => (
              <div key={d.title} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 10, padding: "22px", display: "flex", gap: 16, alignItems: "flex-start" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#C9A84C44"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1e1e"}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "#C9A84C22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className={`fa-solid ${d.icon}`} style={{ color: "#C9A84C", fontSize: 16 }} />
                </div>
                <div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: "#fff", marginBottom: 6 }}>{d.title}</h4>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, lineHeight: 1.7 }}>{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand icon="fa-map" title={"Any Questions About<br /><em>Life in London?</em>"} sub="Our team of former international students is here to help with anything you need." btnLabel="Contact Us" btnPage="contact" setPage={setPage} />
    </div>
  );
}

// ─── CONTACT PAGE ────────────────────────────────────────────────────────────

function ContactPage() {
  const [form, setForm] = useState({ fname: "", lname: "", email: "", university: "", topic: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ fname: "", lname: "", email: "", university: "", topic: "", message: "" });
  };

  const inputStyle = {
    width: "100%", background: "#111", border: "1px solid #2a2a2a", borderRadius: 6,
    padding: "12px 14px", color: "#fff", fontSize: 14, fontFamily: "'Lato', sans-serif",
    outline: "none", transition: "border-color 0.2s",
  };

  return (
    <div>
      <PageHeader breadcrumb="Contact" title={"Get in <em>Touch</em><br />With Our Team"} sub="Whether you have a question, need help settling in or want to contribute to LondonLocal — we would love to hear from you." />

      {/* Main */}
      <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 56, alignItems: "start" }}>

          {/* Left */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              <i className="fa-solid fa-address-book" /> Contact Info
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem,4vw,2.4rem)", color: "#fff", marginBottom: 32 }}>
              We Are Here<br /><em>To Help You</em>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 28 }}>
              {CONTACT_INFO.map(c => (
                <div key={c.title} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 10, padding: "18px 20px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: "#C9A84C22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={`fa-solid ${c.icon}`} style={{ color: "#C9A84C", fontSize: 16 }} />
                  </div>
                  <div>
                    <h4 style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 3 }}>{c.title}</h4>
                    <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, marginBottom: 4 }}>{c.sub}</p>
                    <a href="#" style={{ color: "#C9A84C", fontSize: 13 }}>{c.value}</a>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick resources */}
            <div style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", borderRadius: 10, padding: "20px 22px" }}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#C9A84C", marginBottom: 14 }}>
                <i className="fa-solid fa-bolt" style={{ marginRight: 6 }} />Quick Resources
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {QUICK_RESOURCES.map(r => (
                  <li key={r} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                    <i className="fa-solid fa-arrow-right" style={{ color: "#C9A84C", fontSize: 10 }} />
                    <a href="#" style={{ color: "rgba(255,255,255,0.4)" }}>{r}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right - Form */}
          <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 16, padding: "36px 32px" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#fff", marginBottom: 8 }}>Send Us a Message</h3>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginBottom: 28 }}>Fill in the form below and our team will reply within 24 hours on working days.</p>

            {submitted && (
              <div style={{ background: "#1a2a1a", border: "1px solid #4CAF5066", borderRadius: 8, padding: "14px 18px", marginBottom: 24, color: "#4CAF50", fontSize: 14, display: "flex", alignItems: "center", gap: 10 }}>
                <i className="fa-solid fa-check-circle" />
                Message sent! We'll get back to you within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                {[["fname", "First Name", "Your first name"], ["lname", "Last Name", "Your last name"]].map(([key, label, ph]) => (
                  <div key={key}>
                    <label style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 700, marginBottom: 7, letterSpacing: "0.06em" }}>{label}</label>
                    <input type="text" value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={ph} required
                      style={inputStyle} onFocus={e => e.target.style.borderColor = "#C9A84C"} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
                  </div>
                ))}
              </div>
              {[["email", "Email Address", "email", "your@email.com", true], ["university", "Your University (optional)", "text", "e.g. University of Manchester", false]].map(([key, label, type, ph, req]) => (
                <div key={key} style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 700, marginBottom: 7, letterSpacing: "0.06em" }}>{label}</label>
                  <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={ph} required={req}
                    style={inputStyle} onFocus={e => e.target.style.borderColor = "#C9A84C"} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
                </div>
              ))}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 700, marginBottom: 7, letterSpacing: "0.06em" }}>Topic</label>
                <select value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })}
                  style={{ ...inputStyle, cursor: "pointer" }} onFocus={e => e.target.style.borderColor = "#C9A84C"} onBlur={e => e.target.style.borderColor = "#2a2a2a"}>
                  <option value="">Select a topic...</option>
                  {["Transport & Getting Around", "Housing & Accommodation", "NHS & Healthcare", "Banking & Finance", "University Life", "Visa & Immigration", "Contribute to LondonLocal", "Something Else"].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 700, marginBottom: 7, letterSpacing: "0.06em" }}>Your Message</label>
                <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us how we can help you..." required rows={5}
                  style={{ ...inputStyle, resize: "vertical" }} onFocus={e => e.target.style.borderColor = "#C9A84C"} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
              </div>
              <button type="submit" style={{ width: "100%", background: "#C9A84C", color: "#0a0a0a", border: "none", borderRadius: 6, padding: "14px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Lato', sans-serif" }}>
                Send Message &nbsp;<i className="fa-solid fa-paper-plane" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "80px 24px", background: "linear-gradient(160deg,#0a0a0a,#0f0c04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 4, padding: "5px 14px", fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              <i className="fa-solid fa-circle-question" /> FAQs
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff" }}>
              Common Student<br /><em>Questions</em>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {FAQS.map(f => (
              <div key={f.q} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 12, padding: "28px 24px" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#C9A84C44"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1e1e"}>
                <i className={`fa-solid ${f.icon}`} style={{ color: "#C9A84C", fontSize: 22, marginBottom: 14, display: "block" }} />
                <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#fff", marginBottom: 12 }}>{f.q}</h4>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.8 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand icon="fa-graduation-cap" title={"Ready to Start Your<br /><em>London Journey?</em>"} sub="Explore our guides and make the most of your time in this incredible city." btnLabel="Explore London" btnPage="explore" setPage={() => {}} />
    </div>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");

  const handleSetPage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage setPage={handleSetPage} />;
      case "about": return <AboutPage setPage={handleSetPage} />;
      case "explore": return <ExplorePage setPage={handleSetPage} />;
      case "contact": return <ContactPage setPage={handleSetPage} />;
      default: return <HomePage setPage={handleSetPage} />;
    }
  };

  return (
    <>
      <GlobalStyles />
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar page={page} setPage={handleSetPage} />
        <main style={{ flex: 1 }}>{renderPage()}</main>
        <Footer setPage={handleSetPage} />
      </div>
    </>
  );
}
