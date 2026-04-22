"use client";

import { useState, useEffect, useCallback } from "react";

const CATEGORIES = [
  { id: "all", label: "ALL", query: "fine art galleries art fairs high jewelry design culture NYC auctions music 2026" },
  { id: "art", label: "ART WORLD", query: "blue chip galleries art fairs Gagosian Hauser Wirth Frieze Art Basel 2026" },
  { id: "auctions", label: "AUCTIONS", query: "Sotheby's Christie's Phillips Bonhams auction results estate jewelry fine art 2026" },
  { id: "culture", label: "CULTURE", query: "Dazed Fader Paper magazine culture fashion music editorial 2026" },
  { id: "jewelry", label: "HIGH JEWELRY", query: "high jewelry fine jewelry Cartier Van Cleef luxury jewelry news 2026" },
  { id: "craft", label: "CRAFT", query: "metalsmithing lapidary studio jewelry craft material innovation jewelry makers 2026" },
  { id: "design", label: "DESIGN", query: "Architectural Digest Wallpaper magazine design architecture interiors 2026" },
  { id: "trade", label: "TRADE", query: "jewelry trade news JCK Rapaport gemstone market auction jewelry industry 2026" },
  { id: "music", label: "MUSIC", query: "independent music artist deals label news sync licensing music industry culture 2026" },
  { id: "luxury", label: "LUXURY", query: "LVMH Kering luxury conglomerate brand acquisitions retail luxury market news 2026" },
  { id: "print", label: "PRINT", query: "art books Phaidon Rizzoli zines limited edition print culture publishing 2026" },
  { id: "nyc", label: "NYC", query: "New York City culture events openings art scene nightlife Brooklyn 2026" },
  { id: "ritual", label: "RITUAL", query: "altar culture sacred objects indigenous craft ceremonial art spiritual practice 2026" },
];

function Ticker({ items }) {
  const text = items.length
    ? items.map((i) => `${i.source.toUpperCase()} — ${i.headline}`).join("   ·   ")
    : "LOADING FEED...";
  return (
    <div style={{ borderTop: "1px solid #e8e8e8", borderBottom: "1px solid #e8e8e8", overflow: "hidden", whiteSpace: "nowrap", padding: "6px 0", background: "#f7f7f7" }}>
      <div style={{ display: "inline-block", animation: "ticker 40s linear infinite", color: "#aaa", fontSize: "10px", letterSpacing: "0.12em", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}>
        {text}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{text}
      </div>
    </div>
  );
}

function StoryCard({ story, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ borderBottom: "1px solid #ebebeb", padding: "22px 0", cursor: "default", transition: "background 0.2s", background: hovered ? "#fafafa" : "transparent", animation: "fadeUp 0.4s ease forwards", animationDelay: `${index * 0.07}s`, animationFillMode: "both", opacity: 0 }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <span style={{ fontSize: "9px", letterSpacing: "0.2em", color: "#111", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, textTransform: "uppercase" }}>{story.tag}</span>
            <span style={{ color: "#ddd", fontSize: "9px" }}>·</span>
            <span style={{ fontSize: "9px", letterSpacing: "0.08em", color: "#999", fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>{story.source}</span>
            <span style={{ color: "#ddd", fontSize: "9px" }}>·</span>
            <span style={{ fontSize: "9px", color: "#bbb", fontFamily: "'DM Sans', sans-serif" }}>{story.timeAgo}</span>
          </div>
          <h3 style={{ margin: "0 0 8px", fontSize: "17px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "#111", lineHeight: 1.3, letterSpacing: "-0.025em" }}>{story.headline}</h3>
          <p style={{ margin: 0, fontSize: "13px", color: "#777", lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>{story.summary}</p>
        </div>
        <div style={{ fontSize: "18px", flexShrink: 0, paddingTop: "2px", transition: "color 0.2s, transform 0.2s", color: hovered ? "#111" : "#e0e0e0", transform: hovered ? "translateX(3px)" : "translateX(0)" }}>→</div>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div style={{ padding: "60px 0", textAlign: "center", color: "#ccc", fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "0.2em" }}>
      <div style={{ display: "inline-block", animation: "pulse 1.5s ease-in-out infinite" }}>SCANNING FEEDS...</div>
    </div>
  );
}

export default function Newsfeed() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [stories, setStories] = useState({});
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchStories = useCallback(async (catId) => {
    if (stories[catId]) return;
    setLoading(true);
    const cat = CATEGORIES.find((c) => c.id === catId);
    try {
      const res = await fetch("/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: cat.query }),
      });
      const data = await res.json();
      if (data.stories) {
        setStories((prev) => ({ ...prev, [catId]: data.stories }));
        setLastUpdated(new Date());
      } else {
        setStories((prev) => ({ ...prev, [catId]: [] }));
      }
    } catch {
      setStories((prev) => ({ ...prev, [catId]: [] }));
    }
    setLoading(false);
  }, [stories]);

  useEffect(() => { fetchStories("all"); }, []);

  const handleCategoryClick = (catId) => { setActiveCategory(catId); fetchStories(catId); };
  const currentStories = stories[activeCategory] || [];

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        button:focus { outline: none; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #fff; }
        ::-webkit-scrollbar-thumb { background: #eee; }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#fff", color: "#111", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}>

        {/* Header */}
        <div style={{ padding: "32px 40px 24px", borderBottom: "1px solid #ebebeb" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#bbb", marginBottom: "6px", textTransform: "uppercase", fontWeight: 500 }}>Personal Intelligence Feed</div>
              <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, letterSpacing: "-0.04em", color: "#111", lineHeight: 1 }}>THE BRIEF</h1>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.1em", color: "#ccc", textTransform: "uppercase", fontWeight: 500 }}>
                {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
              </div>
              {lastUpdated && <div style={{ fontSize: "9px", color: "#111", letterSpacing: "0.1em", marginTop: "4px", fontWeight: 700 }}>● LIVE</div>}
            </div>
          </div>
        </div>

        <Ticker items={currentStories} />

        {/* Nav */}
        <div style={{ padding: "0 40px", borderBottom: "1px solid #ebebeb", display: "flex", overflowX: "auto" }}>
          {CATEGORIES.map((cat) => (
            <button key={cat.id} onClick={() => handleCategoryClick(cat.id)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "15px 18px", fontSize: "9px", letterSpacing: "0.2em", fontWeight: 600, color: activeCategory === cat.id ? "#111" : "#bbb", borderBottom: activeCategory === cat.id ? "2px solid #111" : "2px solid transparent", transition: "all 0.2s", whiteSpace: "nowrap", marginBottom: "-1px" }}>
              {cat.label}
            </button>
          ))}
          <div style={{ flex: 1 }} />
          <button
            onClick={() => { setStories({}); setTimeout(() => fetchStories(activeCategory), 0); }}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "15px 0", fontSize: "9px", letterSpacing: "0.2em", fontWeight: 500, color: "#ccc", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.target.style.color = "#111")}
            onMouseLeave={(e) => (e.target.style.color = "#ccc")}
          >↻ REFRESH</button>
        </div>

        {/* Stories */}
        <div style={{ padding: "0 40px", maxWidth: "860px" }}>
          {loading ? <LoadingState /> : currentStories.length === 0 ? (
            <div style={{ padding: "60px 0", color: "#ccc", fontSize: "11px", letterSpacing: "0.15em" }}>NO STORIES LOADED — SELECT A CATEGORY OR REFRESH</div>
          ) : currentStories.map((story, i) => <StoryCard key={i} story={story} index={i} />)}
        </div>

        {/* Footer */}
        <div style={{ padding: "24px 40px", borderTop: "1px solid #f0f0f0", marginTop: "40px", display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: "9px", color: "#ddd", letterSpacing: "0.2em", fontWeight: 500 }}>CURATED FOR SK CASTRO · NEW YORK</span>
          <span style={{ fontSize: "9px", color: "#ddd", letterSpacing: "0.2em", fontWeight: 500 }}>AI-POWERED · LIVE SEARCH</span>
        </div>
      </div>
    </>
  );
}
