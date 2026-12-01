import { useEffect, useRef, useState } from "react";

const ROLES = [
  "Crypto Explorer",
  "Airdrop Hunter",
  "Smart Contract Developer",
  "Testnet Farmer",
  "Degen Meme Coin Hunter",
  "AI Agent Builder",
];

const CARDS = [
  {
    icon: "◈",
    color: "cyan",
    title: "Crypto",
    text: "Exploring blockchain ecosystems and Web3 trends — new chains, new protocols, new narratives, before they trend.",
  },
  {
    icon: "◎",
    color: "magenta",
    title: "Airdrop Hunter",
    text: "Farming testnets and discovering early projects. If a network is handing out points, I am already there.",
  },
  {
    icon: "✦",
    color: "green",
    title: "Degen Meme Coins",
    text: "Love meme culture and hunting viral communities early. High risk, high conviction, fast hands.",
  },
  {
    icon: "⬡",
    color: "violet",
    title: "Smart Contracts",
    text: "Solidity systems for agent payments and trading — designed, tested, deployed on testnet with live demos.",
  },
  {
    icon: "⌖",
    color: "amber",
    title: "On-chain Research",
    text: "Evidence and data research across prediction markets and protocols — primary sources only, everything verified on-chain.",
  },
  {
    icon: "⬢",
    color: "teal",
    title: "AI Agents",
    text: "Autonomous agents for on-chain workflows — evidence research, market monitoring, and guarded execution.",
  },
];

const PROJECTS = [
  {
    tag: "Solidity • Aevum Testnet",
    title: "AgentPay — Trusted Agent Payments",
    text: "ERC-8004-style invoice payment system for AI agents: payee registry, invoice checkout, and a capped agent vault. Deployed on-chain with a working live demo.",
    links: [
      { label: "Live Demo", href: "https://aevum-agentpay-invoice.vercel.app" },
      { label: "GitHub", href: "https://github.com/sirfitoo10/aevum-agentpay-invoice" },
    ],
  },
  {
    tag: "Solidity • HSK Testnet",
    title: "Guarded Mean-Reversion Agent",
    text: "An autonomous trading agent with on-chain guardrails — position limits, drawdown stops, and a mini AMM, built for the HSK Chain hackathon.",
    links: [{ label: "GitHub", href: "https://github.com/sirfitoo10/hsk-agent-trader" }],
  },
];

const SOCIALS = [
  { name: "Instagram", handle: "@alfitoms", href: "https://instagram.com/alfitoms", cls: "ig", glyph: "IG" },
  { name: "Telegram", handle: "@alfitoms", href: "https://t.me/alfitoms", cls: "tg", glyph: "TG" },
  { name: "TikTok", handle: "@alfitoms", href: "https://www.tiktok.com/@alfitoms", cls: "tt", glyph: "TT" },
  { name: "Facebook", handle: "Alfito Muzzamil", href: "https://www.facebook.com/share/1A8MQendNY/", cls: "fb", glyph: "FB" },
  { name: "X (Twitter)", handle: "@sirfitoo", href: "https://x.com/sirfitoo", cls: "x", glyph: "X" },
  { name: "GitHub", handle: "sirfitoo10", href: "https://github.com/sirfitoo10", cls: "gh", glyph: "GH" },
];

/* 3D starfield / particle canvas with depth + mouse parallax */
function ParticleField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let raf = 0;
    const mouse = { x: 0.5, y: 0.5 };
    const COLORS = ["34,211,238", "232,121,249", "52,211,153", "167,139,250"];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const N = Math.min(130, Math.floor(window.innerWidth / 11));
    const parts = Array.from({ length: N }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.25 + Math.random() * 0.75, // depth 0.25..1
      r: 0.6 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      tw: Math.random() * Math.PI * 2,
    }));

    const onMouse = (e) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMouse);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const px = (mouse.x - 0.5) * 26;
      const py = (mouse.y - 0.5) * 26;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.tw += 0.02;
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;
        if (p.y < -0.02) p.y = 1.02;
        if (p.y > 1.02) p.y = -0.02;
        const x = p.x * w - px * p.z;
        const y = p.y * h - py * p.z;
        const alpha = 0.25 + 0.55 * p.z * (0.75 + 0.25 * Math.sin(p.tw));
        ctx.beginPath();
        ctx.arc(x, y, p.r * p.z + 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},${alpha.toFixed(3)})`;
        ctx.shadowColor = `rgba(${p.c},0.9)`;
        ctx.shadowBlur = 8 * p.z;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}

/* live ETH price + WIB clock shown in the navbar — tap the pill to refresh */
function LiveBar() {
  const [eth, setEth] = useState(null);
  const [time, setTime] = useState("");
  const [spin, setSpin] = useState(false);
  const fetchRef = useRef(null);

  useEffect(() => {
    let dead = false;
    const fetchEth = async () => {
      try {
        const r = await fetch("https://api.coinbase.com/v2/prices/ETH-USD/spot");
        const j = await r.json();
        if (!dead) setEth(parseFloat(j.data.amount));
      } catch {
        try {
          const r2 = await fetch("https://api.binance.com/api/v3/ticker/price?symbol=ETHUSDT");
          const j2 = await r2.json();
          if (!dead) setEth(parseFloat(j2.price));
        } catch {
          /* keep last value */
        }
      }
    };
    fetchRef.current = fetchEth;
    fetchEth();
    const priceId = setInterval(fetchEth, 30000);
    const tickClock = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tickClock();
    const clockId = setInterval(tickClock, 1000);
    return () => {
      dead = true;
      clearInterval(priceId);
      clearInterval(clockId);
    };
  }, []);

  const onTap = () => {
    if (fetchRef.current) fetchRef.current();
    setSpin(true);
    setTimeout(() => setSpin(false), 700);
  };

  return (
    <button className="livebar" onClick={onTap} title="Harga ETH live — ketuk untuk refresh">
      <span className="live-dot" />
      <span className="live-eth">
        ETH{" "}
        <b>
          {eth
            ? "$" + eth.toLocaleString("en-US", { maximumFractionDigits: 0 })
            : "…"}
        </b>
      </span>
      <span className={`live-refresh ${spin ? "spinning" : ""}`}>↻</span>
      <span className="live-sep">•</span>
      <span className="live-clock">{time} WIB</span>
    </button>
  );
}

/* pointer-driven 3D tilt wrapper */
function Tilt({ children, className = "", max = 10 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
      <div className="glare" aria-hidden="true" />
    </div>
  );
}

export default function App() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [toast, setToast] = useState("");
  const [animOff, setAnimOff] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const toastTimer = useRef(null);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) {
      const a = new Audio("/music.mp3");
      a.loop = true;
      a.volume = 0.7;
      audioRef.current = a;
    }
    const a = audioRef.current;
    if (musicOn) {
      a.pause();
      setMusicOn(false);
    } else {
      a.play()
        .then(() => setMusicOn(true))
        .catch(() => showToast("Musik belum bisa diputar"));
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  };

  const copyText = async (text, msg) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(msg);
      } catch {
        showToast(text);
      }
      document.body.removeChild(ta);
    }
  };

  const shareSite = async () => {
    const url = "https://alfitoms-web.vercel.app";
    if (navigator.share) {
      try {
        await navigator.share({ title: "Alfito Muzzamil — Web3 Builder", url });
      } catch {
        /* user closed the share sheet */
      }
    } else {
      copyText(url, "Link web disalin!");
    }
  };

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`page ${animOff ? "paused" : ""}`}>
      <div className="bg" aria-hidden="true">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="orb orb-c" />
        <div className="grid-overlay" />
      </div>
      <ParticleField />

      <header className="nav">
        <LiveBar />
        <div className="nav-right">
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#connect">Connect</a>
          </nav>
          <div className="nav-actions">
            <button className="util-btn" onClick={shareSite} title="Bagikan web ini">
              ↗ <span className="util-label">Bagikan</span>
            </button>
            <button
              className="util-btn"
              onClick={() => copyText("@alfitoms", "Telegram @alfitoms disalin!")}
              title="Salin username Telegram"
            >
              ⧉ <span className="util-label">Salin TG</span>
            </button>
            <button
              className="util-btn"
              onClick={() => setAnimOff((v) => !v)}
              title={animOff ? "Jalankan animasi 3D" : "Jeda animasi 3D"}
            >
              {animOff ? "▶" : "⏸"} <span className="util-label">3D</span>
            </button>
            <button
              className={`util-btn ${musicOn ? "playing" : ""}`}
              onClick={toggleMusic}
              title={musicOn ? "Matikan musik latar" : "Putar musik latar"}
            >
              {musicOn ? "⏸" : "♪"} <span className="util-label">Musik</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="badge reveal">🇮🇩 Indonesia • Web3 Builder • Open for Work</div>

          <div className="cube-wrap reveal" aria-hidden="true">
            <div className="cube">
              <div className="face f-front">₿</div>
              <div className="face f-back">Ξ</div>
              <div className="face f-right">◎</div>
              <div className="face f-left">✦</div>
              <div className="face f-top">⬡</div>
              <div className="face f-bottom">⬢</div>
            </div>
          </div>

          <h1 className="hero-name reveal">
            ALFITO
            <br />
            <span className="grad">MUZZAMIL</span>
          </h1>
          <div className="role-line reveal">
            <span className="role-prefix">I am a</span>
            <span className="role-rotator" key={roleIdx}>
              {ROLES[roleIdx]}
            </span>
          </div>
          <p className="hero-sub reveal">
            Web3 builder from Indonesia — deep into crypto, airdrop hunting, and degen
            meme coins. I farm testnets, discover early projects before they trend, and
            build Solidity smart contracts and AI agents that work on-chain.
          </p>
          <div className="hero-cta reveal">
            <a className="btn btn-primary" href="https://github.com/sirfitoo10" target="_blank" rel="noreferrer">
              GitHub — sirfitoo10
            </a>
            <a className="btn btn-ghost" href="https://t.me/alfitoms" target="_blank" rel="noreferrer">
              Telegram — @alfitoms
            </a>
          </div>

          <div className="float-chips" aria-hidden="true">
            <span className="chip chip-1">Testnet Farmer</span>
            <span className="chip chip-2">Solidity</span>
            <span className="chip chip-3">DeFi Explorer</span>
            <span className="chip chip-4">Meme Degen</span>
          </div>
        </section>

        <section id="about" className="section">
          <h2 className="section-title reveal">What I Do</h2>
          <div className="cards">
            {CARDS.map((c) => (
              <Tilt key={c.title} className="reveal" max={9}>
                <article className={`card card-${c.color}`}>
                  <div className="card-icon">{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              </Tilt>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="section-title reveal">Featured Builds</h2>
          <div className="projects">
            {PROJECTS.map((p) => (
              <Tilt key={p.title} className="reveal" max={7}>
                <article className="project">
                  <div className="project-tag">{p.tag}</div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="project-links">
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                        {l.label} →
                      </a>
                    ))}
                  </div>
                </article>
              </Tilt>
            ))}
          </div>
        </section>

        <section id="connect" className="section">
          <h2 className="section-title reveal">Connect With Me</h2>
          <div className="socials">
            {SOCIALS.map((s) => (
              <a className={`social social-${s.cls} reveal`} key={s.name} href={s.href} target="_blank" rel="noreferrer">
                <span className="social-glyph">{s.glyph}</span>
                <span className="social-meta">
                  <span className="social-name">{s.name}</span>
                  <span className="social-handle">{s.handle}</span>
                </span>
              </a>
            ))}
          </div>
          <p className="hire reveal">
            Freelance smart-contract work:{" "}
            <a href="https://ugig.net/u/sirfitoo" target="_blank" rel="noreferrer">
              ugig.net/u/sirfitoo
            </a>{" "}
            • $30/hr
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Alfito Muzzamil — Indonesia. Built on-chain, deployed on Vercel.</p>
      </footer>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
