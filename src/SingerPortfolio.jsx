import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   GLOBAL STYLES  (injected once via <style>)
───────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@200;300;400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink:      #0c0c0f;
      --ink2:     #13131a;
      --ink3:     #1a1a24;
      --rose:     #c0304a;
      --rose-lt:  #e0546c;
      --rose-dim: #6b1a28;
      --cream:    #f2ede6;
      --mist:     #8b8890;
      --border:   rgba(192,48,74,0.2);
      --ff-disp:  'Playfair Display', Georgia, serif;
      --ff-body:  'DM Sans', sans-serif;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--ink);
      color: var(--cream);
      font-family: var(--ff-body);
      font-weight: 300;
      overflow-x: hidden;
      line-height: 1.6;
    }

    ::selection { background: var(--rose); color: #fff; }

    /* scrollbar */
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: var(--ink2); }
    ::-webkit-scrollbar-thumb { background: var(--rose); }

    /* ── NAV ── */
    .nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 200;
      display: flex; align-items: center; justify-content: space-between;
      padding: 24px 60px;
      transition: background 0.4s, padding 0.4s;
    }
    .nav.scrolled {
      background: rgba(12,12,15,0.92);
      backdrop-filter: blur(16px);
      padding: 16px 60px;
      border-bottom: 1px solid var(--border);
    }
    .nav-logo {
      font-family: var(--ff-disp);
      font-size: 1.4rem;
      font-style: italic;
      color: var(--cream);
      letter-spacing: 0.02em;
      cursor: pointer;
    }
    .nav-logo span { color: var(--rose); }
    .nav-links { display: flex; gap: 36px; list-style: none; }
    .nav-links li a {
      font-size: 0.68rem;
      font-weight: 400;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--mist);
      text-decoration: none;
      transition: color 0.25s;
    }
    .nav-links li a:hover { color: var(--rose-lt); }
    .nav-cta {
      font-size: 0.65rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--rose);
      border: 1px solid var(--rose-dim);
      padding: 10px 24px;
      background: none;
      cursor: pointer;
      transition: all 0.25s;
    }
    .nav-cta:hover { background: var(--rose); color: #fff; border-color: var(--rose); }

    /* ── HERO ── */
    .hero {
      min-height: 100vh;
      position: relative;
      display: flex;
      align-items: flex-end;
      overflow: hidden;
    }
    .hero-bg {
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 70% 60% at 65% 40%, rgba(192,48,74,0.18) 0%, transparent 70%),
        radial-gradient(ellipse 40% 50% at 20% 80%, rgba(192,48,74,0.08) 0%, transparent 60%),
        var(--ink);
    }
    .hero-noise {
      position: absolute; inset: 0; opacity: 0.035;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
      background-size: 180px;
    }
    .hero-content {
      position: relative; z-index: 2;
      padding: 0 60px 100px;
      max-width: 820px;
    }
    .hero-label {
      display: inline-flex; align-items: center; gap: 14px;
      font-size: 0.62rem; font-weight: 400; letter-spacing: 0.35em;
      text-transform: uppercase; color: var(--rose);
      margin-bottom: 28px;
    }
    .hero-label::before {
      content: ''; width: 32px; height: 1px; background: var(--rose);
    }
    .hero-title {
      font-family: var(--ff-disp);
      font-size: clamp(3.8rem, 9vw, 9.5rem);
      font-weight: 900;
      line-height: 0.92;
      color: var(--cream);
      margin-bottom: 12px;
      letter-spacing: -0.01em;
    }
    .hero-title em {
      font-style: italic;
      color: var(--rose-lt);
      display: block;
    }
    .hero-sub {
      font-family: var(--ff-disp);
      font-size: clamp(1rem, 2.2vw, 1.5rem);
      font-style: italic;
      color: var(--mist);
      margin-bottom: 52px;
      font-weight: 400;
    }
    .hero-actions { display: flex; gap: 18px; flex-wrap: wrap; align-items: center; }
    .btn-fill {
      font-size: 0.65rem; font-weight: 500; letter-spacing: 0.22em;
      text-transform: uppercase; color: #fff;
      background: var(--rose); border: none;
      padding: 17px 40px; cursor: pointer;
      transition: all 0.28s; text-decoration: none;
      display: inline-block;
    }
    .btn-fill:hover { background: var(--rose-lt); transform: translateY(-2px); box-shadow: 0 14px 40px rgba(192,48,74,0.35); }
    .btn-outline {
      font-size: 0.65rem; font-weight: 500; letter-spacing: 0.22em;
      text-transform: uppercase; color: var(--cream);
      border: 1px solid rgba(242,237,230,0.25); background: none;
      padding: 16px 40px; cursor: pointer;
      transition: all 0.28s; text-decoration: none;
      display: inline-block;
    }
    .btn-outline:hover { border-color: var(--cream); }

    /* sound-wave decoration */
    .hero-wave {
      position: absolute; right: 60px; top: 50%; transform: translateY(-50%);
      z-index: 1; opacity: 0.22;
    }

    /* scroll indicator */
    .scroll-hint {
      position: absolute; bottom: 40px; right: 60px;
      display: flex; flex-direction: column; align-items: center; gap: 10px;
      font-size: 0.58rem; letter-spacing: 0.28em; text-transform: uppercase;
      color: var(--mist); z-index: 2;
    }
    .scroll-line {
      width: 1px; height: 56px;
      background: linear-gradient(to bottom, var(--rose), transparent);
      animation: scrollPulse 2s ease-in-out infinite;
    }
    @keyframes scrollPulse {
      0%,100% { opacity: 0.4; transform: scaleY(1); }
      50% { opacity: 1; transform: scaleY(1.15); }
    }

    /* ── MARQUEE ── */
    .marquee-wrap {
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      padding: 14px 0;
      overflow: hidden;
      background: var(--ink2);
    }
    .marquee-track {
      display: inline-flex; white-space: nowrap;
      animation: marqueeScroll 28s linear infinite;
    }
    .marquee-track:hover { animation-play-state: paused; }
    .marquee-item {
      font-size: 0.6rem; font-weight: 400; letter-spacing: 0.3em;
      text-transform: uppercase; color: var(--mist);
      padding: 0 48px;
    }
    .marquee-dot { color: var(--rose); }
    @keyframes marqueeScroll {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }

    /* ── SECTIONS ── */
    .section { padding: 120px 60px; }
    .section-alt { background: var(--ink2); }
    .section-dark { background: var(--ink3); }

    .sec-eyebrow {
      display: flex; align-items: center; gap: 16px;
      font-size: 0.6rem; font-weight: 400; letter-spacing: 0.3em;
      text-transform: uppercase; color: var(--rose);
      margin-bottom: 20px;
    }
    .sec-eyebrow::before { content: ''; width: 28px; height: 1px; background: var(--rose); }

    .sec-title {
      font-family: var(--ff-disp);
      font-size: clamp(2.2rem, 4vw, 4.2rem);
      font-weight: 700;
      line-height: 1.08;
      color: var(--cream);
    }
    .sec-title em { font-style: italic; color: var(--rose-lt); }
    .sec-lead {
      font-family: var(--ff-disp);
      font-size: 1.15rem;
      font-style: italic;
      color: var(--mist);
      margin-top: 16px;
      line-height: 1.7;
    }

    /* ── ABOUT ── */
    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      gap: 80px;
      align-items: start;
      margin-top: 60px;
    }
    .about-image-wrap {
      position: relative;
    }
    .about-image {
      width: 100%;
      aspect-ratio: 3/4;
      background: var(--ink3);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      position: relative;
    }
    .about-image-border {
      position: absolute;
      top: 18px; left: 18px; right: -18px; bottom: -18px;
      border: 1px solid var(--border);
      z-index: 0;
    }
    .about-image-inner {
      position: relative; z-index: 1;
      width: 100%; height: 100%;
      display: flex; align-items: center; justify-content: center;
    }
    .about-text-col { display: flex; flex-direction: column; gap: 28px; padding-top: 12px; }
    .about-text-col p {
      font-size: 1.05rem;
      font-family: var(--ff-disp);
      line-height: 1.85;
      color: rgba(242,237,230,0.72);
    }
    .about-text-col p strong { color: var(--rose-lt); font-weight: 700; }
    .about-stats {
      display: grid; grid-template-columns: repeat(3, 1fr);
      gap: 0; border: 1px solid var(--border);
      margin-top: 20px;
    }
    .stat {
      padding: 28px 24px;
      border-right: 1px solid var(--border);
      text-align: center;
    }
    .stat:last-child { border-right: none; }
    .stat-n {
      font-family: var(--ff-disp);
      font-size: 2.8rem;
      font-weight: 900;
      color: var(--rose);
      line-height: 1;
    }
    .stat-l {
      font-size: 0.6rem;
      font-weight: 400;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--mist);
      margin-top: 6px;
    }

    /* ── RELEASES / ALBUMS ── */
    .releases-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2px;
      margin-top: 60px;
    }
    .release-card {
      background: var(--ink3);
      position: relative;
      overflow: hidden;
      cursor: pointer;
      group: true;
    }
    .release-thumb {
      aspect-ratio: 1;
      display: flex; align-items: center; justify-content: center;
      position: relative;
      overflow: hidden;
    }
    .release-thumb-bg {
      position: absolute; inset: 0;
      transition: transform 0.5s ease;
    }
    .release-card:hover .release-thumb-bg { transform: scale(1.06); }
    .release-info {
      padding: 22px 24px 28px;
      border-top: 1px solid var(--border);
    }
    .release-tag {
      font-size: 0.55rem; font-weight: 400; letter-spacing: 0.25em;
      text-transform: uppercase; color: var(--rose);
      margin-bottom: 8px;
    }
    .release-title {
      font-family: var(--ff-disp);
      font-size: 1.2rem; font-weight: 700;
      color: var(--cream);
    }
    .release-year {
      font-size: 0.72rem; color: var(--mist);
      margin-top: 4px;
    }
    .release-play {
      position: absolute; top: 50%; left: 50%;
      transform: translate(-50%,-50%) scale(0.8);
      width: 56px; height: 56px;
      background: rgba(192,48,74,0.9);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      opacity: 0;
      transition: all 0.3s;
    }
    .release-card:hover .release-play { opacity: 1; transform: translate(-50%,-50%) scale(1); }

    /* ── PERFORMANCES ── */
    .perf-list { margin-top: 60px; }
    .perf-item {
      display: grid;
      grid-template-columns: 90px 1fr auto;
      align-items: center;
      gap: 32px;
      padding: 28px 0;
      border-bottom: 1px solid var(--border);
      transition: background 0.2s;
      cursor: pointer;
    }
    .perf-item:first-child { border-top: 1px solid var(--border); }
    .perf-item:hover { background: rgba(192,48,74,0.04); padding-left: 12px; padding-right: 12px; margin: 0 -12px; }
    .perf-date-block { text-align: center; }
    .perf-day {
      font-family: var(--ff-disp);
      font-size: 2.2rem; font-weight: 900;
      color: var(--rose); line-height: 1;
    }
    .perf-month {
      font-size: 0.6rem; font-weight: 400; letter-spacing: 0.22em;
      text-transform: uppercase; color: var(--mist);
    }
    .perf-venue {
      font-family: var(--ff-disp);
      font-size: 1.2rem; font-weight: 700; color: var(--cream);
    }
    .perf-city {
      font-size: 0.78rem; color: var(--mist);
      margin-top: 4px;
    }
    .perf-ticket {
      font-size: 0.6rem; font-weight: 500; letter-spacing: 0.2em;
      text-transform: uppercase; color: var(--rose);
      border: 1px solid var(--rose-dim); padding: 10px 22px;
      transition: all 0.25s; white-space: nowrap;
    }
    .perf-item:hover .perf-ticket { background: var(--rose); color: #fff; border-color: var(--rose); }

    /* ── VIDEOS ── */
    .videos-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 3px;
      margin-top: 60px;
    }
    .video-card {
      position: relative;
      overflow: hidden;
      cursor: pointer;
      background: var(--ink3);
    }
    .video-thumb {
      aspect-ratio: 16/9;
      display: flex; align-items: center; justify-content: center;
      position: relative;
    }
    .video-thumb-side { aspect-ratio: 4/3; }
    .video-overlay {
      position: absolute; inset: 0;
      background: rgba(12,12,15,0.5);
      transition: background 0.3s;
    }
    .video-card:hover .video-overlay { background: rgba(12,12,15,0.25); }
    .video-play-btn {
      position: absolute; top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 64px; height: 64px;
      border: 2px solid rgba(255,255,255,0.7);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      transition: all 0.3s;
      z-index: 2;
    }
    .video-card:hover .video-play-btn {
      border-color: var(--rose);
      background: rgba(192,48,74,0.15);
      transform: translate(-50%, -50%) scale(1.08);
    }
    .video-info {
      padding: 20px 22px;
    }
    .video-tag {
      font-size: 0.55rem; letter-spacing: 0.22em;
      text-transform: uppercase; color: var(--rose);
      margin-bottom: 6px;
    }
    .video-title {
      font-family: var(--ff-disp);
      font-size: 1rem; font-weight: 700; color: var(--cream);
    }

    /* ── TESTIMONIALS ── */
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2px;
      margin-top: 60px;
    }
    .testi-card {
      background: var(--ink3);
      padding: 44px 40px;
      position: relative;
      overflow: hidden;
    }
    .testi-card::before {
      content: '\u201C';
      font-family: var(--ff-disp);
      font-size: 8rem;
      font-weight: 900;
      color: var(--rose-dim);
      position: absolute;
      top: -20px; left: 28px;
      line-height: 1;
      opacity: 0.5;
    }
    .testi-text {
      font-family: var(--ff-disp);
      font-size: 1.1rem;
      font-style: italic;
      line-height: 1.75;
      color: rgba(242,237,230,0.78);
      position: relative; z-index: 1;
      margin-bottom: 28px;
    }
    .testi-author {
      display: flex; align-items: center; gap: 14px;
    }
    .testi-avatar {
      width: 40px; height: 40px;
      border-radius: 50%;
      background: var(--rose-dim);
      display: flex; align-items: center; justify-content: center;
      font-family: var(--ff-disp);
      font-size: 1rem;
      font-weight: 700;
      color: var(--rose-lt);
      flex-shrink: 0;
    }
    .testi-name {
      font-size: 0.8rem; font-weight: 500; color: var(--cream);
    }
    .testi-role {
      font-size: 0.65rem; color: var(--mist);
      letter-spacing: 0.1em;
    }

    /* ── CONTACT ── */
    .contact-wrap {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 80px;
      margin-top: 60px;
      align-items: start;
    }
    .contact-info { display: flex; flex-direction: column; gap: 36px; }
    .contact-item {}
    .contact-item-label {
      font-size: 0.58rem; font-weight: 400; letter-spacing: 0.28em;
      text-transform: uppercase; color: var(--rose);
      margin-bottom: 6px;
    }
    .contact-item-val {
      font-family: var(--ff-disp);
      font-size: 1.1rem; color: var(--cream);
    }
    .socials {
      display: flex; gap: 14px; margin-top: 8px; flex-wrap: wrap;
    }
    .social-btn {
      width: 40px; height: 40px;
      border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      color: var(--mist); font-size: 0.8rem;
      text-decoration: none;
      transition: all 0.25s;
    }
    .social-btn:hover { border-color: var(--rose); color: var(--rose); }

    .contact-form { display: flex; flex-direction: column; gap: 18px; }
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    .form-label {
      font-size: 0.6rem; font-weight: 400; letter-spacing: 0.22em;
      text-transform: uppercase; color: var(--mist);
    }
    .form-input {
      background: var(--ink3);
      border: 1px solid var(--border);
      color: var(--cream);
      font-family: var(--ff-body);
      font-size: 0.92rem;
      padding: 14px 18px;
      outline: none;
      transition: border-color 0.25s;
      width: 100%;
    }
    .form-input:focus { border-color: var(--rose); }
    .form-input::placeholder { color: var(--mist); }
    textarea.form-input { resize: vertical; min-height: 130px; }

    /* ── FOOTER ── */
    .footer {
      background: var(--ink);
      border-top: 1px solid var(--border);
      padding: 48px 60px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 20px;
    }
    .footer-brand {
      font-family: var(--ff-disp);
      font-size: 1.2rem;
      font-style: italic;
      color: var(--cream);
    }
    .footer-brand span { color: var(--rose); }
    .footer-copy {
      font-size: 0.65rem; color: var(--mist); letter-spacing: 0.1em;
    }
    .footer-links { display: flex; gap: 28px; }
    .footer-links a {
      font-size: 0.62rem; letter-spacing: 0.2em;
      text-transform: uppercase; color: var(--mist);
      text-decoration: none;
      transition: color 0.2s;
    }
    .footer-links a:hover { color: var(--rose-lt); }

    /* ── ANIMATIONS ── */
    .fade-up {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .fade-up.visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* responsive */
    @media (max-width: 900px) {
      .nav { padding: 20px 24px; }
      .nav.scrolled { padding: 14px 24px; }
      .nav-links { display: none; }
      .section { padding: 80px 24px; }
      .hero-content { padding: 0 24px 80px; }
      .hero-wave { display: none; }
      .about-grid { grid-template-columns: 1fr; gap: 40px; }
      .releases-grid { grid-template-columns: 1fr 1fr; }
      .videos-grid { grid-template-columns: 1fr; }
      .testimonials-grid { grid-template-columns: 1fr; }
      .contact-wrap { grid-template-columns: 1fr; gap: 40px; }
      .footer { flex-direction: column; text-align: center; }
      .scroll-hint { display: none; }
      .perf-item { grid-template-columns: 70px 1fr; }
      .perf-ticket { display: none; }
    }
  `}</style>
);

/* ─────────────────────────────────────────────
   SVG ILLUSTRATIONS
───────────────────────────────────────────── */
const SoundWave = () => (
  <svg
    className="hero-wave"
    width="320"
    height="520"
    viewBox="0 0 320 520"
    fill="none"
  >
    {[...Array(22)].map((_, i) => {
      const x = i * 14 + 8;
      const h =
        [
          60, 110, 80, 160, 90, 200, 70, 180, 95, 140, 85, 190, 75, 165, 100,
          155, 65, 175, 90, 145, 80, 120,
        ][i] || 80;
      const y = 260 - h / 2;
      return (
        <rect
          key={i}
          x={x}
          y={y}
          width={6}
          height={h}
          rx={3}
          fill="rgba(192,48,74,1)"
          style={{
            animation: `barPulse ${0.8 + (i % 5) * 0.18}s ease-in-out ${i * 0.06}s infinite alternate`,
          }}
        />
      );
    })}
    <style>{`
      @keyframes barPulse {
        from { transform: scaleY(0.35); transform-origin: center; }
        to   { transform: scaleY(1);    transform-origin: center; }
      }
    `}</style>
  </svg>
);

const MicIcon = ({ size = 80, color = "rgba(192,48,74,0.25)" }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <ellipse cx="40" cy="28" rx="14" ry="20" stroke={color} strokeWidth="2.5" />
    <path
      d="M18 36c0 12.15 9.85 22 22 22s22-9.85 22-22"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <line
      x1="40"
      y1="58"
      x2="40"
      y2="72"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <line
      x1="28"
      y1="72"
      x2="52"
      y2="72"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

const PlayIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <polygon points="8,5 19,11 8,17" fill="white" />
  </svg>
);

const AlbumArt = ({ gradient, label }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      minHeight: 200,
      background: gradient,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 12,
    }}
  >
    <MicIcon size={56} color="rgba(255,255,255,0.18)" />
    <span
      style={{
        fontSize: "0.65rem",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.3)",
      }}
    >
      {label}
    </span>
  </div>
);

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const RELEASES = [
  {
    tag: "EP",
    title: "Midnight Bloom",
    year: "2024",
    gradient: "linear-gradient(135deg,#1a0a12,#3d1020)",
  },
  {
    tag: "Single",
    title: "Echo Chamber",
    year: "2024",
    gradient: "linear-gradient(135deg,#0d1520,#1a3040)",
  },
  {
    tag: "Album",
    title: "Unwritten Skies",
    year: "2023",
    gradient: "linear-gradient(135deg,#1a1008,#3d2a10)",
  },
  {
    tag: "Single",
    title: "Still Waters",
    year: "2023",
    gradient: "linear-gradient(135deg,#0a1a14,#103028)",
  },
  {
    tag: "Collab",
    title: "Two Voices",
    year: "2022",
    gradient: "linear-gradient(135deg,#1a0a1a,#301030)",
  },
  {
    tag: "Album",
    title: "First Light",
    year: "2022",
    gradient: "linear-gradient(135deg,#0f0f1a,#20203a)",
  },
];

const PERFORMANCES = [
  {
    day: "14",
    month: "Jun",
    venue: "The Grand Amphitheatre",
    city: "Mumbai, Maharashtra",
  },
  { day: "22", month: "Jun", venue: "Lalit Kala Akademi", city: "New Delhi" },
  {
    day: "05",
    month: "Jul",
    venue: "Mysore Palace Grounds",
    city: "Mysore, Karnataka",
  },
  {
    day: "19",
    month: "Jul",
    venue: "Alliance Française",
    city: "Bengaluru, Karnataka",
  },
  {
    day: "03",
    month: "Aug",
    venue: "Chowdaiah Memorial Hall",
    city: "Bengaluru, Karnataka",
  },
];

const VIDEOS = [
  {
    tag: "Live Performance",
    title: "Midnight Bloom — Live at Grand Amphitheatre",
    main: true,
    gradient: "linear-gradient(135deg,#1a0814,#2d0e20)",
  },
  {
    tag: "Music Video",
    title: "Echo Chamber — Official Video",
    main: false,
    gradient: "linear-gradient(135deg,#080d14,#121d28)",
  },
  {
    tag: "Studio Session",
    title: "Unwritten Skies — Behind the Scenes",
    main: false,
    gradient: "linear-gradient(135deg,#120d08,#261a10)",
  },
];

const TESTIMONIALS = [
  {
    text: "A voice that carries the weight of a thousand stories. Every note she sings lands somewhere deep and refuses to leave.",
    name: "Ravi Menon",
    role: "Music Director, Sony Music India",
    init: "RM",
  },
  {
    text: "She commands a stage with a rare combination of vulnerability and power. A genuinely extraordinary artist.",
    name: "Priya Chandrasekhar",
    role: "Senior Editor, Rolling Stone India",
    init: "PC",
  },
  {
    text: "What sets her apart is the sincerity — you feel every word is lived, not performed.",
    name: "Arun Iyer",
    role: "Founder, Coke Studio India",
    init: "AI",
  },
  {
    text: "Her tonality is unlike anything in the contemporary Indian music landscape. Timeless, yet utterly modern.",
    name: "Divya Mathur",
    role: "A&R, Universal Music Group",
    init: "DM",
  },
];

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */
function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [threshold]);
  return scrolled;
}

function useFadeUp() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("visible");
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ─────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────── */
function Nav({ scrolled }) {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-logo">
        Aria<span>.</span>Verse
      </div>
      <ul className="nav-links">
        {["about", "releases", "performances", "videos", "contact"].map((s) => (
          <li key={s}>
            <a
              href={`#${s}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(s);
              }}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </a>
          </li>
        ))}
      </ul>
      <button className="nav-cta" onClick={() => scrollTo("contact")}>
        Book Now
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-noise" />
      <SoundWave />
      <div className="hero-content">
        <div className="hero-label">Singer · Composer · Performer</div>
        <h1 className="hero-title">
          Aria
          <br />
          <em>Kavitha</em>
        </h1>
        <p className="hero-sub">Where silence ends and music begins.</p>
        <div className="hero-actions">
          <a
            href="#releases"
            className="btn-fill"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("releases")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Music
          </a>
          <a
            href="#performances"
            className="btn-outline"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("performances")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Upcoming Shows
          </a>
        </div>
      </div>
      <div className="scroll-hint">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Classical Carnatic",
    "Indie Pop",
    "Soul",
    "Hindustani",
    "World Music",
    "Live Performer",
    "Collaborations",
    "Studio Artist",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="marquee-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  const ref = useFadeUp();
  return (
    <section className="section" id="about">
      <div className="fade-up" ref={ref}>
        <div className="sec-eyebrow">About the artist</div>
        <h2 className="sec-title">
          A voice born
          <br />
          from <em>two worlds</em>
        </h2>
        <div className="about-grid">
          <div className="about-image-wrap">
            <div className="about-image-border" />
            <div className="about-image">
              <div className="about-image-inner">
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: 420,
                    background:
                      "linear-gradient(160deg, #1a0812 0%, #0c0c0f 50%, #120818 100%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 20,
                  }}
                >
                  <MicIcon size={100} color="rgba(192,48,74,0.35)" />
                  <div
                    style={{
                      fontSize: "0.6rem",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      color: "var(--mist)",
                    }}
                  >
                    Aria Kavitha
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="about-text-col">
            <p>
              <strong>Aria Kavitha</strong> is a Bengaluru-born singer and
              composer whose music lives at the crossroads of Carnatic
              classicism and contemporary indie soul. She began training at age
              seven under the legendary Vidushi Kamala Devi, and by seventeen
              had already graced the stage at the Madras Music Festival.
            </p>
            <p>
              Her debut EP <strong>Midnight Bloom</strong> (2024) amassed over
              three million streams in its first month, drawing critical acclaim
              for its seamless blending of raga-based melodic structure with
              modern production. She writes every lyric herself — most in a
              notebook she carries everywhere.
            </p>
            <p>
              When she isn't recording in her home studio in Indiranagar, she
              teaches underprivileged children through the{" "}
              <strong>Sura Foundation</strong>, a music literacy initiative she
              co-founded in 2021.
            </p>
            <div className="about-stats">
              <div className="stat">
                <div className="stat-n">8M+</div>
                <div className="stat-l">Streams</div>
              </div>
              <div className="stat">
                <div className="stat-n">14</div>
                <div className="stat-l">Years on Stage</div>
              </div>
              <div className="stat">
                <div className="stat-n">3</div>
                <div className="stat-l">Albums</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Releases() {
  const ref = useFadeUp();
  return (
    <section className="section section-alt" id="releases">
      <div className="fade-up" ref={ref}>
        <div className="sec-eyebrow">Discography</div>
        <h2 className="sec-title">
          Music &amp; <em>Releases</em>
        </h2>
        <p className="sec-lead">Every song is a room. Step inside.</p>
        <div className="releases-grid">
          {RELEASES.map((r, i) => (
            <div className="release-card" key={i}>
              <div className="release-thumb">
                <div
                  className="release-thumb-bg"
                  style={{ position: "absolute", inset: 0 }}
                >
                  <AlbumArt gradient={r.gradient} label={r.title} />
                </div>
                <div className="release-play">
                  <PlayIcon />
                </div>
              </div>
              <div className="release-info">
                <div className="release-tag">{r.tag}</div>
                <div className="release-title">{r.title}</div>
                <div className="release-year">{r.year}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Performances() {
  const ref = useFadeUp();
  return (
    <section className="section" id="performances">
      <div className="fade-up" ref={ref}>
        <div className="sec-eyebrow">Live Shows</div>
        <h2 className="sec-title">
          Upcoming <em>Performances</em>
        </h2>
        <p className="sec-lead">Find her near you. Get there early.</p>
        <div className="perf-list">
          {PERFORMANCES.map((p, i) => (
            <div className="perf-item" key={i}>
              <div className="perf-date-block">
                <div className="perf-day">{p.day}</div>
                <div className="perf-month">{p.month} 2025</div>
              </div>
              <div>
                <div className="perf-venue">{p.venue}</div>
                <div className="perf-city">{p.city}</div>
              </div>
              <div className="perf-ticket">Get Tickets →</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Videos() {
  const ref = useFadeUp();
  return (
    <section className="section section-dark" id="videos">
      <div className="fade-up" ref={ref}>
        <div className="sec-eyebrow">Watch &amp; Listen</div>
        <h2 className="sec-title">
          Videos &amp; <em>Live Cuts</em>
        </h2>
        <div className="videos-grid">
          {VIDEOS.map((v, i) => (
            <div
              className="video-card"
              key={i}
              style={
                !v.main
                  ? { gridColumn: "1", gridRow: i === 1 ? "1 / 2" : "2 / 3" }
                  : {}
              }
            >
              <div
                className={`video-thumb${!v.main ? " video-thumb-side" : ""}`}
                style={{ background: v.gradient }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: v.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <MicIcon
                    size={v.main ? 80 : 50}
                    color="rgba(255,255,255,0.12)"
                  />
                </div>
                <div className="video-overlay" />
                <div className="video-play-btn">
                  <PlayIcon />
                </div>
              </div>
              <div className="video-info">
                <div className="video-tag">{v.tag}</div>
                <div className="video-title">{v.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const ref = useFadeUp();
  return (
    <section className="section section-alt" id="testimonials">
      <div className="fade-up" ref={ref}>
        <div className="sec-eyebrow">What they say</div>
        <h2 className="sec-title">
          In <em>their words</em>
        </h2>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div className="testi-card" key={i}>
              <p className="testi-text">{t.text}</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.init}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const ref = useFadeUp();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="section" id="contact">
      <div className="fade-up" ref={ref}>
        <div className="sec-eyebrow">Get in touch</div>
        <h2 className="sec-title">
          Book, <em>Collaborate</em>,<br />
          or Simply Say Hello
        </h2>
        <div className="contact-wrap">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-item-label">Email</div>
              <div className="contact-item-val">aria@ariakaviitha.com</div>
            </div>
            <div className="contact-item">
              <div className="contact-item-label">Based in</div>
              <div className="contact-item-val">
                Bengaluru, Karnataka, India
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-label">Management</div>
              <div className="contact-item-val">+91 98765 43210</div>
            </div>
            <div className="contact-item">
              <div className="contact-item-label">Follow</div>
              <div className="socials">
                {["♪ Spotify", "▶ YouTube", "◎ Instagram", "✦ Twitter"].map(
                  (s, i) => (
                    <a
                      key={i}
                      className="social-btn"
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      style={{
                        fontSize: "0.55rem",
                        letterSpacing: "0.08em",
                        width: "auto",
                        padding: "0 14px",
                      }}
                    >
                      {s}
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>
          <div>
            {sent ? (
              <div
                style={{
                  border: "1px solid var(--rose-dim)",
                  padding: "56px 40px",
                  textAlign: "center",
                  background: "var(--ink3)",
                }}
              >
                <MicIcon size={48} color="var(--rose)" />
                <h3
                  style={{
                    fontFamily: "var(--ff-disp)",
                    fontSize: "1.6rem",
                    margin: "20px 0 10px",
                    color: "var(--cream)",
                  }}
                >
                  Message Received
                </h3>
                <p style={{ color: "var(--mist)", fontSize: "0.9rem" }}>
                  Aria's team will get back to you within 48 hours.
                </p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 18,
                  }}
                >
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input
                      className="form-input"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      className="form-input"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input
                    className="form-input"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Booking, collaboration, press…"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-input"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us more…"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn-fill"
                  style={{
                    alignSelf: "flex-start",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        Aria<span>.</span>Verse
      </div>
      <div className="footer-copy">
        © 2025 Aria Kavitha. All rights reserved.
      </div>
      <div className="footer-links">
        <a href="#">Press Kit</a>
        <a href="#">Privacy</a>
        <a href="#">Sitemap</a>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   ROOT
───────────────────────────────────────────── */
export default function App() {
  const scrolled = useScrolled();
  return (
    <>
      <GlobalStyles />
      <Nav scrolled={scrolled} />
      <Hero />
      <Marquee />
      <About />
      <Releases />
      <Performances />
      <Videos />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
