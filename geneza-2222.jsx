import { useState, useEffect } from "react";

const events = [
  {
    id: 1, title: "Імплантологія: сучасні протоколи", lecturer: "Dr. Олена Ковальчук",
    org: "MedDent Academy", center: "Київський стомат. центр", spec: "Імплантологія",
    date: "15 берез.", time: "10:00", type: "Курс", vip: true, cert: true,
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=120&h=120&fit=crop&crop=face",
    cover: "https://images.unsplash.com/photo-1588776814546-1ffbb172d4b0?w=500&h=220&fit=crop",
    points: 12, rating: 4.9, students: 847, price: "2 400 ₴"
  },
  {
    id: 2, title: "Ортодонтія XXI: брекети vs алайнери", lecturer: "Prof. Андрій Мельник",
    org: "OrthoConf", center: "Denta Pro", spec: "Ортодонтія",
    date: "18 берез.", time: "14:00", type: "Конференція", vip: false, cert: false,
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=120&h=120&fit=crop&crop=face",
    cover: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=220&fit=crop",
    points: 8, rating: 4.7, students: 1203, price: "Безкоштовно"
  },
  {
    id: 3, title: "Естетична реставрація зубів", lecturer: "Dr. Ірина Павленко",
    org: "Aesthetic Dental", center: "SmileLab", spec: "Естетика",
    date: "22 берез.", time: "09:00", type: "Вебінар", vip: true, cert: false,
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=120&h=120&fit=crop&crop=face",
    cover: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=500&h=220&fit=crop",
    points: 6, rating: 4.8, students: 563, price: "1 200 ₴"
  },
  {
    id: 4, title: "Хірургія: атравматичне видалення", lecturer: "Dr. Михайло Зінченко",
    org: "SurgeDent", center: "MedCenter UA", spec: "Хірургія",
    date: "25 берез.", time: "11:30", type: "Курс", vip: false, cert: true,
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=120&h=120&fit=crop&crop=face",
    cover: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=500&h=220&fit=crop",
    points: 10, rating: 4.6, students: 391, price: "3 100 ₴"
  },
  {
    id: 5, title: "Digital Dentistry Forum 2026", lecturer: "Dr. Світлана Бойко",
    org: "DigiDent", center: "FutureDent", spec: "Цифрова стоматологія",
    date: "28 берез.", time: "09:00", type: "Виставка", vip: true, cert: false,
    photo: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=120&h=120&fit=crop&crop=face",
    cover: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=500&h=220&fit=crop",
    points: 15, rating: 5.0, students: 2100, price: "VIP"
  },
];

const typeColor = { "Курс": "#00E5C0", "Конференція": "#3B82F6", "Вебінар": "#F59E0B", "Виставка": "#EF4444" };
const catMap = { "Курси": "Курс", "Конференції": "Конференція", "Вебінари": "Вебінар", "Виставки": "Виставка" };
const CATS = ["Всі", "Курси", "Конференції", "Вебінари", "Виставки"];
const DAYS = ["Пн","Вт","Ср","Чт","Пт","Сб","Нд"];
const eventDays = [3, 8, 15, 18, 22, 25, 28];
const calDays = Array.from({ length: 31 }, (_, i) => i + 1);
const TABS = [
  { id: "calendar", label: "Календар", icon: "📅" },
  { id: "favorites", label: "Обрані", icon: "❤️" },
  { id: "home", label: "Головна", icon: "✦" },
  { id: "search", label: "Пошук", icon: "🔍" },
  { id: "profile", label: "Профіль", icon: "👤" },
];

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  ::-webkit-scrollbar { display: none; }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  @keyframes orb-drift { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(20px,-15px) scale(1.1)} 66%{transform:translate(-10px,20px) scale(0.95)} }
  @keyframes slide-up { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  @keyframes glow-pulse { 0%,100%{box-shadow:0 0 16px rgba(168,85,247,0.35)} 50%{box-shadow:0 0 32px rgba(168,85,247,0.7)} }
  @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes badge-pop { 0%{transform:scale(0)} 70%{transform:scale(1.25)} 100%{transform:scale(1)} }
  .card-hover { transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s; }
  .card-hover:hover { transform: translateY(-3px); box-shadow: 0 20px 50px rgba(0,0,0,0.6) !important; }
  .tab-btn { transition: all 0.2s; }
  .tab-btn:active { transform: scale(0.88); }
  .star-btn:active { transform: scale(1.45) !important; }
`;

function GlowOrb({ x, y, color, size = 200, opacity = 0.12, delay = "0s" }) {
  return (
    <div style={{
      position: "absolute", left: x, top: y,
      width: size, height: size, borderRadius: "50%",
      background: color, filter: `blur(${size * 0.38}px)`,
      opacity, pointerEvents: "none",
      animation: `orb-drift 9s ease-in-out infinite`,
      animationDelay: delay, zIndex: 0
    }} />
  );
}

function Stars({ value = 5, size = 12 }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ fontSize: size, color: i <= value ? "#FFD700" : "rgba(255,255,255,0.15)", lineHeight: 1 }}>★</span>
      ))}
    </span>
  );
}

function TypeChip({ type, small }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      fontSize: small ? 9 : 10, fontWeight: 700,
      padding: small ? "2px 7px" : "3px 10px", borderRadius: 20,
      background: typeColor[type] + "22",
      border: `1px solid ${typeColor[type]}50`,
      color: typeColor[type], fontFamily: "'Syne', sans-serif",
    }}>
      <span style={{ width: small ? 4 : 5, height: small ? 4 : 5, borderRadius: "50%", background: typeColor[type], flexShrink: 0 }} />
      {type}
    </span>
  );
}

function EventCard({ ev, onFav, favorites, compact }) {
  const isFav = favorites.includes(ev.id);
  return (
    <div className="card-hover" style={{
      borderRadius: 20, overflow: "hidden", marginBottom: 14,
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.09)",
      animation: "slide-up 0.4s ease both", position: "relative"
    }}>
      {!compact && (
        <div style={{ position: "relative", height: 120, overflow: "hidden" }}>
          <img src={ev.cover} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 30%, rgba(8,10,18,0.96))" }} />
          {ev.vip && (
            <div style={{
              position: "absolute", top: 10, left: 10,
              background: "linear-gradient(135deg,#a855f7,#7c3aed)",
              borderRadius: 20, padding: "3px 10px",
              fontSize: 9, fontWeight: 800, color: "#fff",
              fontFamily: "'Syne',sans-serif", letterSpacing: 1.5,
              animation: "glow-pulse 2s ease-in-out infinite"
            }}>✦ VIP</div>
          )}
          <div style={{ position: "absolute", top: 10, right: 10 }}>
            <TypeChip type={ev.type} small />
          </div>
          <div style={{ position: "absolute", bottom: 10, left: 14, display: "flex", alignItems: "center", gap: 6 }}>
            <Stars value={Math.round(ev.rating)} size={10} />
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
              {ev.rating} · {ev.students.toLocaleString()} слухачів
            </span>
          </div>
        </div>
      )}
      <div style={{ padding: "12px 14px 14px", position: "relative" }}>
        {compact && ev.vip && (
          <div style={{
            position: "absolute", top: 0, right: 14,
            background: "linear-gradient(135deg,#a855f7,#7c3aed)",
            borderRadius: "0 0 10px 10px", padding: "2px 10px",
            fontSize: 8, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif", letterSpacing: 1
          }}>VIP</div>
        )}
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <img src={ev.photo} alt={ev.lecturer} style={{
              width: 46, height: 46, borderRadius: 14, objectFit: "cover",
              border: "2px solid rgba(0,229,192,0.4)"
            }} />
            {ev.cert && (
              <div style={{
                position: "absolute", bottom: -4, right: -4,
                width: 18, height: 18, borderRadius: "50%",
                background: "linear-gradient(135deg,#FFD700,#F59E0B)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 9, border: "2px solid #08080f", fontWeight: 800,
                animation: "badge-pop 0.4s cubic-bezier(0.34,1.56,0.64,1)"
              }}>✓</div>
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
              {compact && <TypeChip type={ev.type} small />}
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
                📅 {ev.date} · ⏰ {ev.time}
              </span>
            </div>
            <div style={{ fontSize: compact ? 13 : 14, fontWeight: 700, color: "#fff", marginBottom: 3, fontFamily: "'Syne',sans-serif", lineHeight: 1.3 }}>{ev.title}</div>
            <div style={{ fontSize: 11.5, color: "#00E5C0", fontWeight: 600, marginBottom: 2, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{ev.lecturer}</div>
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.4)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{ev.center} · {ev.spec}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
            <button className="star-btn" onClick={() => onFav(ev.id)} style={{
              background: isFav ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.06)",
              border: `1px solid ${isFav ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.1)"}`,
              borderRadius: 10, width: 32, height: 32,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", fontSize: 16, color: isFav ? "#EF4444" : "rgba(255,255,255,0.35)",
              transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)"
            }}>{isFav ? "♥" : "♡"}</button>
            <span style={{
              fontSize: 10, fontWeight: 800, fontFamily: "'Syne',sans-serif",
              color: ev.price === "Безкоштовно" ? "#00E5C0" : ev.price === "VIP" ? "#a855f7" : "#F59E0B",
              whiteSpace: "nowrap"
            }}>{ev.price}</span>
          </div>
        </div>
        <div style={{
          marginTop: 10, display: "flex", alignItems: "center", gap: 8,
          padding: "6px 10px", background: "rgba(0,229,192,0.07)",
          borderRadius: 10, border: "1px solid rgba(0,229,192,0.12)"
        }}>
          <span style={{ fontSize: 14 }}>🎓</span>
          <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.4)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Балів БПН:</span>
          <span style={{ fontSize: 11, fontWeight: 800, color: "#00E5C0", fontFamily: "'Syne',sans-serif", marginLeft: "auto" }}>+{ev.points} БАЛ</span>
        </div>
      </div>
    </div>
  );
}

function HomeTab({ favorites, onFav }) {
  const [cat, setCat] = useState("Всі");
  const [bIdx, setBIdx] = useState(0);
  const banners = [
    { img: "https://images.unsplash.com/photo-1588776814546-1ffbb172d4b0?w=700&h=300&fit=crop", title: "Digital Dentistry Forum 2026", sub: "28 березня · Київ", tag: "★ FEATURED" },
    { img: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=700&h=300&fit=crop", title: "Імплантологія: нові протоколи", sub: "15 березня · Онлайн", tag: "🔥 HOT" },
    { img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&h=300&fit=crop", title: "Ортодонтія XXI Conference", sub: "18 березня · Львів", tag: "FREE" },
  ];
  useEffect(() => { const t = setInterval(() => setBIdx(i => (i+1)%3), 3500); return () => clearInterval(t); }, []);
  const filtered = cat === "Всі" ? events : events.filter(e => e.type === catMap[cat]);

  return (
    <div style={{ paddingBottom: 8 }}>
      {/* Promo banner */}
      <div style={{ margin: "0 16px 20px", borderRadius: 22, overflow: "hidden", position: "relative", height: 185 }}>
        {banners.map((b, i) => (
          <div key={i} style={{ position: "absolute", inset: 0, opacity: bIdx===i ? 1 : 0, transition: "opacity 0.7s ease" }}>
            <img src={b.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.15) 100%)" }} />
          </div>
        ))}
        <div style={{ position: "absolute", inset: 0, padding: "16px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <span style={{ alignSelf: "flex-start", fontSize: 9, fontWeight: 800, padding: "3px 10px", borderRadius: 20, background: "rgba(0,229,192,0.9)", color: "#000", fontFamily: "'Syne',sans-serif", letterSpacing: 1.2 }}>{banners[bIdx].tag}</span>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif", lineHeight: 1.2, marginBottom: 4, textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>{banners[bIdx].title}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", fontFamily: "'Plus Jakarta Sans',sans-serif", marginBottom: 12 }}>{banners[bIdx].sub}</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <button style={{ background: "linear-gradient(135deg,#00E5C0,#0A84FF)", border: "none", borderRadius: 20, padding: "8px 20px", fontSize: 12, fontWeight: 800, color: "#000", cursor: "pointer", fontFamily: "'Syne',sans-serif" }}>Детальніше →</button>
              <div style={{ display: "flex", gap: 5 }}>
                {banners.map((_,i) => <div key={i} onClick={() => setBIdx(i)} style={{ width: bIdx===i ? 22 : 6, height: 6, borderRadius: 3, background: bIdx===i ? "#00E5C0" : "rgba(255,255,255,0.3)", cursor: "pointer", transition: "all 0.3s" }} />)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 10, padding: "0 16px", marginBottom: 20 }}>
        {[{ icon: "🎓", val: "127", label: "Курсів" }, { icon: "👨‍⚕️", val: "84", label: "Лекторів" }, { icon: "🏆", val: "32к", label: "Слухачів" }].map(s => (
          <div key={s.label} style={{ flex: 1, background: "rgba(255,255,255,0.04)", borderRadius: 16, padding: "12px 8px", textAlign: "center", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>{s.icon}</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#00E5C0", fontFamily: "'Syne',sans-serif" }}>{s.val}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Lecturers row */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "0 16px", marginBottom: 12 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif" }}>Топ лектори</span>
          <span style={{ fontSize: 11, color: "#00E5C0", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Всі →</span>
        </div>
        <div style={{ display: "flex", gap: 14, paddingLeft: 16, overflowX: "auto", scrollbarWidth: "none" }}>
          {events.map(ev => (
            <div key={ev.id} style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, width: 62 }}>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", inset: -2, borderRadius: "50%", background: `conic-gradient(${typeColor[ev.type]}, transparent 60%, ${typeColor[ev.type]})`, animation: "spin-slow 5s linear infinite" }} />
                <img src={ev.photo} alt="" style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover", position: "relative", border: "2.5px solid #08080f" }} />
                {ev.vip && <div style={{ position: "absolute", bottom: -2, right: -2, width: 16, height: 16, borderRadius: "50%", background: "linear-gradient(135deg,#a855f7,#7c3aed)", fontSize: 7, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, border: "1.5px solid #08080f" }}>V</div>}
              </div>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.55)", fontFamily: "'Plus Jakarta Sans',sans-serif", textAlign: "center", lineHeight: 1.2 }}>{ev.lecturer.split(" ").slice(-1)[0]}</span>
            </div>
          ))}
          <div style={{ width: 12, flexShrink: 0 }} />
        </div>
      </div>

      {/* Categories */}
      <div style={{ display: "flex", gap: 8, padding: "0 16px", marginBottom: 16, overflowX: "auto", scrollbarWidth: "none" }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{
            flexShrink: 0, padding: "7px 16px", borderRadius: 20,
            border: cat===c ? "none" : "1px solid rgba(255,255,255,0.1)",
            background: cat===c ? "linear-gradient(135deg,#00E5C0,#0A84FF)" : "rgba(255,255,255,0.04)",
            color: cat===c ? "#000" : "rgba(255,255,255,0.45)",
            fontWeight: cat===c ? 800 : 500, fontSize: 12, cursor: "pointer",
            fontFamily: "'Syne',sans-serif", transition: "all 0.25s"
          }}>{c}</button>
        ))}
      </div>

      <div style={{ padding: "0 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif" }}>Популярні події</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{filtered.length} подій</span>
        </div>
        {filtered.map((ev, i) => (
          <div key={ev.id} style={{ animationDelay: `${i * 0.07}s` }}>
            <EventCard ev={ev} favorites={favorites} onFav={onFav} />
          </div>
        ))}
      </div>
    </div>
  );
}

function CalendarTab({ favorites, onFav }) {
  const [selected, setSelected] = useState(null);
  const selEvs = selected ? events.filter(e => parseInt(e.date) === selected) : [];
  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <button style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.5)", fontSize: 16, cursor: "pointer" }}>‹</button>
        <span style={{ fontSize: 16, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif" }}>Березень 2026</span>
        <button style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.5)", fontSize: 16, cursor: "pointer" }}>›</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", marginBottom: 4 }}>
        {DAYS.map(d => <div key={d} style={{ textAlign: "center", fontSize: 10, color: "rgba(255,255,255,0.25)", fontWeight: 700, paddingBottom: 8, fontFamily: "'Syne',sans-serif" }}>{d}</div>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "3px 0" }}>
        {Array(6).fill(null).map((_,i) => <div key={"e"+i} />)}
        {calDays.map(d => {
          const hasEv = eventDays.includes(d);
          const isSel = selected === d;
          return (
            <div key={d} onClick={() => setSelected(hasEv ? (selected===d ? null : d) : null)} style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingBottom: 4, cursor: hasEv ? "pointer" : "default" }}>
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: isSel ? "linear-gradient(135deg,#00E5C0,#0A84FF)" : hasEv ? "rgba(0,229,192,0.1)" : "transparent",
                border: hasEv && !isSel ? "1px solid rgba(0,229,192,0.3)" : isSel ? "none" : "1px solid transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: isSel ? "#000" : hasEv ? "#00E5C0" : "rgba(255,255,255,0.45)",
                fontWeight: hasEv ? 800 : 400, fontSize: 13,
                fontFamily: "'Plus Jakarta Sans',sans-serif", transition: "all 0.2s"
              }}>{d}</div>
              {hasEv && <div style={{ width: 4, height: 4, borderRadius: "50%", background: isSel ? "#0A84FF" : "#00E5C0", marginTop: 2 }} />}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, marginBottom: 20 }}>
        <div style={{ width: 18, height: 6, borderRadius: 3, background: "rgba(0,229,192,0.12)", border: "1px solid rgba(0,229,192,0.3)" }} />
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>є події</span>
      </div>
      {selected && selEvs.length > 0 ? (
        <div style={{ animation: "slide-up 0.3s ease" }}>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginBottom: 12, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
            📅 Події {selected} березня
          </div>
          {selEvs.map(ev => <EventCard key={ev.id} ev={ev} favorites={favorites} onFav={onFav} compact />)}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ fontSize: 40, marginBottom: 10, animation: "float 3s ease-in-out infinite", display: "block" }}>📅</div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.2)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Оберіть виділену дату</div>
        </div>
      )}
    </div>
  );
}

function FavoritesTab({ favorites, onFav }) {
  const favEvs = events.filter(e => favorites.includes(e.id));
  if (!favEvs.length) return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 400, gap: 12 }}>
      <div style={{ fontSize: 64, animation: "float 3s ease-in-out infinite" }}>💔</div>
      <div style={{ fontSize: 15, color: "rgba(255,255,255,0.25)", fontFamily: "'Syne',sans-serif" }}>Обраних подій немає</div>
    </div>
  );
  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, padding: "12px 14px", background: "rgba(0,229,192,0.07)", borderRadius: 16, border: "1px solid rgba(0,229,192,0.15)", alignItems: "center" }}>
        <span style={{ fontSize: 22 }}>❤️</span>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif" }}>{favEvs.length} подій в обраному</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{favEvs.reduce((s,e) => s+e.points, 0)} балів навчання загалом</div>
        </div>
      </div>
      {favEvs.map(ev => <EventCard key={ev.id} ev={ev} favorites={favorites} onFav={onFav} />)}
    </div>
  );
}

function SearchTab({ favorites, onFav }) {
  const [q, setQ] = useState("");
  const [af, setAf] = useState(null);
  const FILTERS = ["Дата", "Лектор", "Організатор", "Спеціалізація"];
  const filtered = q ? events.filter(e => [e.title, e.lecturer, e.spec, e.org].some(f => f.toLowerCase().includes(q.toLowerCase()))) : events;
  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "11px 16px", marginBottom: 14 }}>
        <span style={{ fontSize: 16, opacity: 0.4 }}>🔍</span>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Пошук подій, лекторів, центрів..." style={{ flex: 1, background: "none", border: "none", outline: "none", color: "#fff", fontSize: 13, fontFamily: "'Plus Jakarta Sans',sans-serif" }} />
        {q && <button onClick={() => setQ("")} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, width: 22, height: 22, color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>}
      </div>
      <div style={{ display: "flex", gap: 7, marginBottom: 18, overflowX: "auto", scrollbarWidth: "none" }}>
        {FILTERS.map(f => (
          <button key={f} onClick={() => setAf(af===f ? null : f)} style={{
            flexShrink: 0, padding: "6px 14px", borderRadius: 20,
            border: af===f ? "none" : "1px solid rgba(255,255,255,0.1)",
            background: af===f ? "linear-gradient(135deg,#3B82F6,#1D4ED8)" : "rgba(255,255,255,0.04)",
            color: af===f ? "#fff" : "rgba(255,255,255,0.4)",
            fontWeight: af===f ? 800 : 500, fontSize: 12, cursor: "pointer", fontFamily: "'Syne',sans-serif"
          }}>{f}</button>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif" }}>Усі події</span>
        <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 20, background: "rgba(0,229,192,0.15)", color: "#00E5C0", fontFamily: "'Syne',sans-serif" }}>{filtered.length}</span>
      </div>
      {filtered.map(ev => <EventCard key={ev.id} ev={ev} favorites={favorites} onFav={onFav} compact />)}
      {q && (() => {
        const lects = [...new Set(filtered.map(e => e.lecturer))];
        return lects.length > 0 && <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4, marginBottom: 12 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif" }}>Лектори</span>
            <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 20, background: "rgba(59,130,246,0.15)", color: "#3B82F6", fontWeight: 700, fontFamily: "'Syne',sans-serif" }}>{lects.length}</span>
          </div>
          {lects.map(l => {
            const lev = events.find(e => e.lecturer === l);
            return <div key={l} style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 14px", background: "rgba(255,255,255,0.04)", borderRadius: 16, border: "1px solid rgba(255,255,255,0.08)", marginBottom: 10 }}>
              <img src={lev.photo} alt="" style={{ width: 44, height: 44, borderRadius: 12, objectFit: "cover", border: "2px solid rgba(59,130,246,0.4)" }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif" }}>{l}</div>
                <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.3)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{lev.spec} · {filtered.filter(e => e.lecturer === l).length} подій</div>
              </div>
              <Stars value={Math.round(lev.rating)} size={11} />
            </div>;
          })}
        </>;
      })()}
    </div>
  );
}

const certData = [
  { title: "Імплантологія: сучасні протоколи", date: "15 лют. 2026", points: 12, org: "MedDent Academy", photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop&crop=face" },
  { title: "Ортодонтія XXI", date: "08 січ. 2026", points: 8, org: "OrthoConf", photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=80&h=80&fit=crop&crop=face" },
  { title: "Хірургія: атравматичне видалення", date: "22 груд. 2025", points: 6, org: "SurgeDent", photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=80&h=80&fit=crop&crop=face" },
];

function ProfileTab() {
  const [rating, setRating] = useState(0);
  const [lang, setLang] = useState("UA");
  const [theme, setTheme] = useState("dark");
  const totalPts = certData.reduce((s,c) => s+c.points, 0);
  return (
    <div style={{ padding: "0 16px" }}>
      {/* Hero */}
      <div style={{ borderRadius: 24, overflow: "hidden", marginBottom: 20 }}>
        <div style={{ position: "relative", height: 100 }}>
          <img src="https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=700&h=200&fit=crop" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(8,10,18,0.9))" }} />
        </div>
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderTop: "none", borderRadius: "0 0 24px 24px", padding: "0 16px 16px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginBottom: 14, marginTop: -32 }}>
            <div style={{ position: "relative", zIndex: 2, flexShrink: 0 }}>
              <div style={{ position: "absolute", inset: -2, borderRadius: 22, background: "linear-gradient(135deg,#00E5C0,#0A84FF)", zIndex: -1 }} />
              <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=140&h=140&fit=crop&crop=face" alt="" style={{ width: 68, height: 68, borderRadius: 20, objectFit: "cover", display: "block", border: "3px solid #08080f" }} />
              <div style={{ position: "absolute", bottom: 2, right: 2, width: 14, height: 14, borderRadius: "50%", background: "#22C55E", border: "2px solid #08080f" }} />
            </div>
            <div style={{ flex: 1, paddingBottom: 4 }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif" }}>Олена Лисенко</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>ID: GENEZA-4821 · Стоматолог-хірург</div>
            </div>
            <div style={{ paddingBottom: 4 }}>
              <div style={{ fontSize: 8, fontWeight: 800, padding: "3px 10px", borderRadius: 20, background: "linear-gradient(135deg,#a855f7,#7c3aed)", color: "#fff", fontFamily: "'Syne',sans-serif", letterSpacing: 1 }}>✦ VIP</div>
            </div>
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.35)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Балів БПН: <b style={{ color: "#00E5C0" }}>{totalPts}</b> / 50</span>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Рівень Experta</span>
            </div>
            <div style={{ height: 7, background: "rgba(255,255,255,0.08)", borderRadius: 4, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(totalPts/50)*100}%`, background: "linear-gradient(90deg,#00E5C0,#0A84FF)", borderRadius: 4 }} />
            </div>
          </div>
        </div>
      </div>

      {/* Certificates */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif" }}>🏅 Мої сертифікати</span>
        <span style={{ fontSize: 10, color: "#00E5C0", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{certData.length} отримано</span>
      </div>
      {certData.map((c, i) => (
        <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", background: "rgba(255,255,255,0.04)", borderRadius: 16, padding: "12px 14px", marginBottom: 10, border: "1px solid rgba(255,215,0,0.12)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,215,0,0.04), transparent)", pointerEvents: "none" }} />
          <img src={c.photo} alt="" style={{ width: 42, height: 42, borderRadius: 12, objectFit: "cover", border: "2px solid rgba(255,215,0,0.4)" }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif", marginBottom: 2 }}>{c.title}</div>
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.3)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{c.org} · {c.date}</div>
          </div>
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#FFD700", fontFamily: "'Syne',sans-serif", lineHeight: 1 }}>{c.points}</div>
            <div style={{ fontSize: 8, color: "rgba(255,215,0,0.4)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>БАЛІВ</div>
          </div>
        </div>
      ))}

      {/* Portfolio */}
      <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: 20, position: "relative" }}>
        <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=700&h=120&fit=crop" alt="" style={{ width: "100%", height: 88, objectFit: "cover", display: "block" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(124,58,237,0.9), rgba(168,85,247,0.75))" }} />
        <div style={{ position: "absolute", inset: 0, padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif", marginBottom: 3 }}>✦ Моє портфоліо</div>
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.65)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Звіт для МОЗ України</div>
          </div>
          <button style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", backdropFilter: "blur(8px)", borderRadius: 20, padding: "7px 16px", color: "#fff", fontSize: 11, fontWeight: 800, cursor: "pointer", fontFamily: "'Syne',sans-serif" }}>Експорт ↗</button>
        </div>
      </div>

      {/* Settings */}
      <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif", marginBottom: 12 }}>⚙️ Налаштування</div>
      <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 18, border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden", marginBottom: 20 }}>
        {[
          { label: "🌐 Мова", ctrl: (
            <div style={{ display: "flex", background: "rgba(255,255,255,0.07)", borderRadius: 20, border: "1px solid rgba(255,255,255,0.1)", overflow: "hidden" }}>
              {["UA","EN"].map(l => <button key={l} onClick={() => setLang(l)} style={{ padding: "5px 14px", border: "none", cursor: "pointer", background: lang===l ? "linear-gradient(135deg,#00E5C0,#0A84FF)" : "transparent", color: lang===l ? "#000" : "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 800, fontFamily: "'Syne',sans-serif" }}>{l}</button>)}
            </div>
          )},
          { label: "🌙 Тема", ctrl: (
            <div style={{ display: "flex", background: "rgba(255,255,255,0.07)", borderRadius: 20, border: "1px solid rgba(255,255,255,0.1)", overflow: "hidden" }}>
              {[["🌙","dark"],["☀️","light"]].map(([ic,t]) => <button key={t} onClick={() => setTheme(t)} style={{ padding: "5px 14px", border: "none", cursor: "pointer", background: theme===t ? "rgba(255,255,255,0.15)" : "transparent", fontSize: 14 }}>{ic}</button>)}
            </div>
          )},
          { label: "📄 Публічна оферта", ctrl: <span style={{ fontSize: 16, color: "rgba(255,255,255,0.2)" }}>›</span> },
        ].map((row, i, arr) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 16px", borderBottom: i < arr.length-1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{row.label}</span>
            {row.ctrl}
          </div>
        ))}
      </div>

      {/* Rating */}
      <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 18, border: "1px solid rgba(255,255,255,0.08)", padding: "16px", marginBottom: 20, textAlign: "center" }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 12, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Як вам Geneza?</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 8 }}>
          {[1,2,3,4,5].map(s => (
            <button key={s} className="star-btn" onClick={() => setRating(s)} style={{
              background: "none", border: "none", cursor: "pointer", fontSize: 34,
              color: s <= rating ? "#FFD700" : "rgba(255,255,255,0.08)",
              filter: s <= rating ? "drop-shadow(0 0 6px rgba(255,215,0,0.6))" : "none",
              transition: "all 0.2s"
            }}>★</button>
          ))}
        </div>
        {rating > 0 && <div style={{ fontSize: 12, color: "#00E5C0", fontFamily: "'Plus Jakarta Sans',sans-serif", animation: "slide-up 0.3s ease" }}>Дякуємо! Оцінка: {rating}/5 ✓</div>}
      </div>
    </div>
  );
}

export default function GenezaApp() {
  const [tab, setTab] = useState("home");
  const [favorites, setFavorites] = useState([1, 3]);
  const onFav = id => setFavorites(p => p.includes(id) ? p.filter(f => f !== id) : [...p, id]);
  const titles = { home: "Geneza", calendar: "Календар", favorites: "Обрані", search: "Пошук", profile: "Профіль" };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "radial-gradient(ellipse at 25% 20%, #0b1628 0%, #050709 65%)" }}>
      <style>{css}</style>
      <div style={{
        width: 390, height: 844, background: "#08080f",
        borderRadius: 48,
        boxShadow: "0 0 0 8px #111118, 0 0 0 10px #1c1c26, 0 50px 140px rgba(0,0,0,0.98), 0 0 100px rgba(0,229,192,0.06)",
        overflow: "hidden", display: "flex", flexDirection: "column", position: "relative"
      }}>
        {/* Ambient orbs */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
          <GlowOrb x={-70} y={-70} color="#00E5C0" size={300} opacity={0.08} delay="0s" />
          <GlowOrb x={210} y={280} color="#3B82F6" size={260} opacity={0.06} delay="3s" />
          <GlowOrb x={-50} y={580} color="#a855f7" size={220} opacity={0.07} delay="6s" />
        </div>

        {/* Status bar */}
        <div style={{ height: 44, padding: "0 24px 8px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexShrink: 0, position: "relative", zIndex: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'Syne',sans-serif" }}>9:41</span>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {["●","●","●"].map((d,i) => <span key={i} style={{ fontSize: 7, color: "rgba(255,255,255,0.55)" }}>{d}</span>)}
            <span style={{ fontSize: 9.5, color: "rgba(255,255,255,0.55)", marginLeft: 2 }}>WiFi</span>
            <span style={{ fontSize: 10 }}>🔋</span>
          </div>
        </div>

        {/* Header */}
        <div style={{ padding: "2px 18px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, position: "relative", zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 14, background: "linear-gradient(135deg,#00E5C0,#0A84FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, boxShadow: "0 6px 20px rgba(0,229,192,0.45)" }}>🦷</div>
            <span style={{ fontSize: 21, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif", letterSpacing: -0.5 }}>{titles[tab]}</span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {tab === "favorites" && favorites.length > 0 && (
              <div style={{ background: "rgba(239,68,68,0.18)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700, color: "#EF4444", fontFamily: "'Syne',sans-serif" }}>♥ {favorites.length}</div>
            )}
            <button style={{ width: 38, height: 38, borderRadius: 12, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 17, position: "relative" }}>
              🔔
              <div style={{ position: "absolute", top: 7, right: 7, width: 7, height: 7, borderRadius: "50%", background: "#EF4444", border: "1.5px solid #08080f" }} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none", position: "relative", zIndex: 5 }}>
          {tab === "home"     && <HomeTab favorites={favorites} onFav={onFav} />}
          {tab === "calendar" && <CalendarTab favorites={favorites} onFav={onFav} />}
          {tab === "favorites"&& <FavoritesTab favorites={favorites} onFav={onFav} />}
          {tab === "search"   && <SearchTab favorites={favorites} onFav={onFav} />}
          {tab === "profile"  && <ProfileTab />}
        </div>

        {/* Bottom Nav */}
        <div style={{ height: 82, flexShrink: 0, position: "relative", zIndex: 10, background: "rgba(8,8,15,0.96)", borderTop: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(20px)", display: "flex", alignItems: "flex-start", paddingTop: 10 }}>
          {TABS.map(t => {
            const active = tab === t.id;
            return (
              <button key={t.id} className="tab-btn" onClick={() => setTab(t.id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "none", border: "none", cursor: "pointer", padding: "0 4px" }}>
                <div style={{
                  width: active ? 46 : 32, height: 32, borderRadius: active ? 14 : 10,
                  background: active ? "linear-gradient(135deg, rgba(0,229,192,0.2), rgba(10,132,255,0.2))" : "transparent",
                  border: active ? "1px solid rgba(0,229,192,0.3)" : "1px solid transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: active ? 19 : 17,
                  boxShadow: active ? "0 4px 16px rgba(0,229,192,0.15)" : "none",
                  transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)"
                }}>{t.icon}</div>
                <span style={{ fontSize: 9.5, fontWeight: active ? 800 : 500, color: active ? "#00E5C0" : "rgba(255,255,255,0.28)", fontFamily: "'Syne',sans-serif", transition: "color 0.2s" }}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
