import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Lenis from 'lenis';
import {
  ACHIEVEMENTS,
  ABOUT_HEADING,
  ENGINEER_PARAGRAPHS,
  ABOUT_PARAGRAPHS,
  CONDUCTIVE_PROJECT as CP,
  DENIM_PROJECT as T,
  EDUCATION,
  EVENTS,
  EXPERIENCE,
  CURRENT_WORK,
  AWARDS,
  AWARD_LISTS,
  FEATURED_PROJECTS,
  PROFILE,
  SOCIALS,
} from '../data/content';
import { YT_CHANNEL, YT_VIDEOS } from '../data/youtube';
import './site.css';

/* =========================================================
   Nazzas Ibn Shams Unib — portfolio.
   Curtain opener → hero → about → journey → craft →
   the engineer → work → thesis → apps → moments → contact.
   ========================================================= */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;
const go = (id) => (e) => {
  e?.preventDefault?.();
  if (id.startsWith('app-')) window.dispatchEvent(new CustomEvent('nis:open-app', { detail: id.slice(4) }));
  /* Home closes the curtain again and plays the opening once more */
  if (id === 'home') {
    window.dispatchEvent(new Event('nis:curtain'));
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70 });
  else el.scrollIntoView({ behavior: 'smooth' });
};

const NAV_L = [
  ['home', 'Home'],
  ['about', 'About'],
  ['journey', 'Journey'],
  ['craft', 'Craft'],
];
const NAV_R = [
  ['work', 'Work'],
  ['thesis', 'Thesis'],
  ['apps', 'Apps'],
  ['moments', 'Moments'],
  ['channel', 'My Channel'],
  ['contact', 'Contact'],
];

/* ---------- theme ---------- */
const THEMES = [
  ['plum', 'Wine', '#4e1131'],
  ['navy', 'Deep Navy', '#0a1433'],
  ['charcoal', 'Royal Charcoal Purple', '#29213a'],
  ['royalplum', 'Royal Plum', '#3d1a45'],
  ['emerald', 'Emerald', '#0b3a2d'],
  ['silver', 'Silver Mist', '#dce2e2'],
  ['taupe', 'Champagne Taupe', '#cbb9a4'],
  ['linen', 'Linen', '#f3eee5'],
  ['onyx', 'Onyx', '#121110'],
];
function useThemeState() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'plum');
  const choose = (next) => {
    document.documentElement.dataset.theme = next;
    const c = THEMES.find((t) => t[0] === next)?.[2];
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', c || '#4e1131');
    try {
      localStorage.setItem('nis-theme', next);
    } catch {
      /* private mode */
    }
    setTheme(next);
  };
  return [theme, choose];
}

/* ---------- reveal on scroll ---------- */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -10% 0px' }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- gold dust, progress bar, cursor ring ---------- */
/* ---------- Onyx only: AI agents build the page as you scroll ---------- */
const AGENTS = [
  { n: 'Layout agent', c: '#4da3ff' },
  { n: 'Copy agent', c: '#ffd166' },
  { n: 'Design agent', c: '#b48cff' },
  { n: 'Code agent', c: '#3ddc97' },
  { n: 'QA agent', c: '#ff7a6b' },
];
const AGENT_TARGETS =
  '.hero h2, .hero .pad, .hero-pic, .hero-stats, [data-reveal], .app-card, .wcard, .jitem, .yt-card, .soc, .ccard, .craft, .chart, .story, .find';
const SECTION_NAMES = {
  home: 'Hero', about: 'About', journey: 'Journey', awards: 'Awards', craft: 'Craft', engineer: 'The engineer', work: 'Work', thesis: 'Thesis',
  project: 'Woven Circuits', apps: 'Apps', moments: 'Moments', channel: 'My Channel', contact: 'Contact',
};
const kindOf = (el) => {
  if (el.matches('h1, h2, h3, .h-xl, .h-lg')) return 'heading';
  if (el.matches('.eyebrow, .caps')) return 'label';
  if (el.matches('.btn, .btns, button:not(.app-card)')) return 'button';
  if (el.matches('img, .arch-wrap, .hero-pic, .wcard, .mcard, .yt-card')) return 'media';
  if (el.matches('.app-card, .story, .ccard, .soc, .craft, .chart, .jitem, .find')) return 'card';
  if (el.matches('ul, .feats, .ac-tags')) return 'list';
  if (el.matches('p, .lead')) return 'text';
  return 'block';
};

function AgentLayer() {
  const layer = useRef(null);
  const cursors = useRef([]);
  const [hud, setHud] = useState({ section: 'Hero', built: 0 });
  useEffect(() => {
    const root = layer.current;
    if (!root) return undefined;
    const still = reduced();
    let turn = 0;
    let built = 0;
    let live = 0;
    const pos = AGENTS.map((_, i) => ({ x: 120 + i * 160, y: window.scrollY + 140 + (i % 2) * 90 }));
    const place = (i, x, y, instant) => {
      const c = cursors.current[i];
      if (!c) return;
      pos[i] = { x, y };
      c.style.transition = instant ? 'none' : '';
      c.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    pos.forEach((p, i) => place(i, p.x, p.y, true));

    const build = (el) => {
      if (live > 7) return; /* never pile up: skip a box rather than slow down */
      const r = el.getBoundingClientRect();
      if (r.width < 24 || r.height < 14) return;
      const top = r.top + window.scrollY;
      const left = r.left + window.scrollX;
      const i = turn % AGENTS.length;
      turn += 1;
      const a = AGENTS[i];
      const box = document.createElement('div');
      box.className = 'ag-box';
      box.style.cssText = `top:${top}px;left:${left}px;width:${r.width}px;height:${r.height}px;--ac:${a.c}`;
      box.innerHTML = `<i class="h tl"></i><i class="h tr"></i><i class="h bl"></i><i class="h br"></i><b>${a.n.split(' ')[0]} · ${kindOf(el)}</b>`;
      root.appendChild(box);
      live += 1;
      el.classList.add('ag-built');
      /* the agent flies in from wherever it is; if it is far off screen it first hops to the edge */
      const p = pos[i];
      const vt = window.scrollY;
      const vh = window.innerHeight;
      if (p.y < vt - 120 || p.y > vt + vh + 120) place(i, p.x, p.y < vt ? vt - 40 : vt + vh + 40, true);
      requestAnimationFrame(() => place(i, left + Math.min(r.width * 0.7, r.width - 20), top + Math.min(r.height * 0.6, r.height - 10)));
      built += 1;
      setHud((h) => ({ ...h, built }));
      setTimeout(() => box.classList.add('done'), still ? 0 : 520);
      setTimeout(() => {
        box.remove();
        live -= 1;
      }, still ? 50 : 900);
    };

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          build(e.target);
        }),
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 }
    );
    const els = [...document.querySelectorAll(AGENT_TARGETS)].filter((el) => !el.closest('.app-ov, .story-ov, .sw-tray, .nav'));
    els.forEach((el) => io.observe(el));

    const sio = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setHud((h) => ({ ...h, section: SECTION_NAMES[e.target.id] || h.section }))),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    Object.keys(SECTION_NAMES).forEach((id) => {
      const el = document.getElementById(id);
      if (el) sio.observe(el);
    });
    return () => {
      io.disconnect();
      sio.disconnect();
      document.querySelectorAll('.ag-built').forEach((el) => el.classList.remove('ag-built'));
    };
  }, []);
  return (
    <>
      <div className="ag-layer" ref={layer} aria-hidden="true">
        {AGENTS.map((a, i) => (
          <span className="ag-cursor" key={a.n} ref={(el) => (cursors.current[i] = el)} style={{ '--ac': a.c }}>
            <svg viewBox="0 0 24 24">
              <path d="M3 2l7 19 2.6-7.6L20 11z" />
            </svg>
            <em>{a.n}</em>
          </span>
        ))}
      </div>
      <div className="ag-hud" aria-hidden="true">
        <span className="dot" />
        <span>{AGENTS.length} agents online</span>
        <span className="sep" />
        <span>
          Building <b>{hud.section}</b>
        </span>
        <span className="sep" />
        <span className="n">{hud.built} parts</span>
      </div>
    </>
  );
}

/* ---------- scenes: every colour theme gets its own animated backdrop ---------- */
const rnd = (seed) => {
  let x = seed;
  return () => {
    x = (x * 9301 + 49297) % 233280;
    return x / 233280;
  };
};
const many = (n, seed, f) => {
  const r = rnd(seed);
  return Array.from({ length: n }, (_, i) => f(r, i));
};
const LEAF = 'M12 2C6 6 3 12 4 20c4-1 10-4 13-9 2-3 2-6-5-9z';

/* thin gold lines that flow like silk; drawn on a canvas, paused when the tab is hidden */
function SilkLines() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return undefined;
    const ctx = cv.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    const still = reduced();
    const size = () => {
      const d = Math.min(1.5, window.devicePixelRatio || 1);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * d;
      cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    size();
    window.addEventListener('resize', size);
    const LINES = 22;
    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 33) return; /* ~30 fps is plenty for slow silk */
      if (document.documentElement.classList.contains('scrolling')) return;
      last = t;
      const s = still ? 0 : t / 1000;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < LINES; i += 1) {
        const k = i / (LINES - 1);
        const base = h * (0.18 + k * 0.7);
        const amp = h * (0.05 + 0.05 * Math.sin(k * 3 + s * 0.15));
        const g = ctx.createLinearGradient(0, 0, w, 0);
        const a = 0.05 + 0.13 * Math.sin(Math.PI * k);
        g.addColorStop(0, 'rgba(236, 201, 143, 0)');
        g.addColorStop(0.35, `rgba(236, 201, 143, ${a})`);
        g.addColorStop(0.7, `rgba(255, 150, 190, ${a * 0.8})`);
        g.addColorStop(1, 'rgba(236, 201, 143, 0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 18) {
          const u = x / w;
          const y =
            base +
            Math.sin(u * 4.2 + s * 0.35 + k * 2.4) * amp +
            Math.sin(u * 9.0 - s * 0.22 + k * 5.1) * amp * 0.28 +
            (u - 0.5) * h * 0.18 * Math.sin(s * 0.08 + k);
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };
    raf = requestAnimationFrame(draw);
    const vis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', vis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      document.removeEventListener('visibilitychange', vis);
    };
  }, []);
  return <canvas className="silk" ref={ref} />;
}

/* a soft light that eases toward the cursor */
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (reduced() || !window.matchMedia('(pointer: fine)').matches) return undefined;
    let tx = window.innerWidth * 0.7;
    let ty = window.innerHeight * 0.3;
    let x = tx;
    let y = ty;
    let raf = 0;
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return <div className="cglow" ref={ref} />;
}

function SceneBits({ scene }) {
  switch (scene) {
    case 'plum': /* signature wine: liquid silk mesh, fine gold flow lines, a light that follows the cursor */
      return (
        <>
          <div className="mesh">
            <i className="m1" />
            <i className="m2" />
            <i className="m3" />
            <i className="m4" />
            <i className="m5" />
          </div>
          <SilkLines />
          <CursorGlow />
          <div className="sheen" />
          <div className="grain" />
          <div className="vignette" />
        </>
      );
    case 'navy': /* deep sea: aurora bands, light caustics, rising bubbles */
      return (
        <>
          <div className="aur a1" />
          <div className="aur a2" />
          <div className="aur a3" />
          <div className="caustic" />
          {many(22, 7, (r, i) => (
            <i key={i} className="bubble" style={{ left: `${r() * 100}%`, animationDelay: `${-r() * 16}s`, animationDuration: `${10 + r() * 12}s`, '--s': `${6 + r() * 18}px` }} />
          ))}
        </>
      );
    case 'charcoal': { /* neural net: nodes, links and pulses running along them */
      const pts = many(16, 23, (r) => [80 + r() * 1280, 60 + r() * 780]);
      const links = [];
      pts.forEach((a, i) =>
        pts.forEach((b, j) => {
          if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 330) links.push([a, b]);
        })
      );
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <g className="orbit">
            <circle cx="1160" cy="200" r="160" />
            <circle cx="1160" cy="200" r="260" />
            <circle cx="1160" cy="200" r="360" />
          </g>
          {links.map(([a, b], i) => (
            <g key={i}>
              <line className="lk" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
              {i % 3 === 0 && <line className="pulse" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ animationDelay: `${-(i * 0.37) % 4}s` }} />}
            </g>
          ))}
          {pts.map(([x, y], i) => (
            <circle key={i} className="node" cx={x} cy={y} r={3 + (i % 3)} style={{ animationDelay: `${-i * 0.4}s` }} />
          ))}
        </svg>
      );
    }
    case 'royalplum': /* royal: turning crown rays and floating jewels of light */
      return (
        <>
          <div className="rays" />
          <div className="crown-glow" />
          {many(12, 5, (r, i) => (
            <i key={i} className="jewel" style={{ left: `${r() * 100}%`, top: `${r() * 100}%`, animationDelay: `${-r() * 12}s`, '--s': `${40 + r() * 140}px` }} />
          ))}
        </>
      );
    case 'emerald': /* forest: light shafts and falling leaves */
      return (
        <>
          <div className="shafts" />
          {many(16, 3, (r, i) => (
            <svg
              key={i}
              className="fleaf"
              viewBox="0 0 24 24"
              style={{ left: `${r() * 100}%`, animationDelay: `${-r() * 18}s`, animationDuration: `${12 + r() * 12}s`, '--s': `${18 + r() * 34}px`, '--rot': `${r() * 360}deg` }}
            >
              <path d={LEAF} />
              <path className="vein" d="M5 19C9 14 12 10 15 5" />
            </svg>
          ))}
        </>
      );
    case 'silver': /* frosted mist: liquid blobs that morph and drift */
      return (
        <>
          <div className="blob b1" />
          <div className="blob b2" />
          <div className="blob b3" />
          <div className="blob b4" />
          <div className="mist" />
        </>
      );
    case 'taupe': /* soft-focus room behind dashboard glass */
      return (
        <>
          <div className="room" />
          <div className="beam" />
          <div className="lamp l1" />
          <div className="lamp l2" />
          <div className="sweep" />
        </>
      );
    case 'linen': /* woven linen cloth with sunlight moving through a sheer curtain */
      return (
        <>
          <div className="weft" />
          <div className="sheer" />
          <div className="sun s1" />
          <div className="sun s2" />
          <div className="thread" />
        </>
      );
    case 'onyx': /* black marble and turning gold geometry */
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <g className="veins">
            <path d="M-20 200 C 200 260, 380 140, 620 230 S 980 380, 1460 300" />
            <path d="M-20 640 C 260 560, 420 720, 760 640 S 1160 520, 1460 600" />
            <path d="M300 -20 C 340 200, 260 420, 380 620 S 420 860, 360 920" />
          </g>
          <g className="geo g1">
            <polygon points="1140,90 1300,370 980,370" />
            <polygon points="1140,150 1250,340 1030,340" />
          </g>
          <g className="geo g2">
            <polygon points="240,560 380,640 380,800 240,880 100,800 100,640" />
            <polygon points="240,610 336,665 336,775 240,830 144,775 144,665" />
          </g>
          <g className="geo g3">
            <rect x="660" y="60" width="120" height="120" />
          </g>
          <line className="gold-sweep" x1="-200" y1="900" x2="900" y2="-200" />
        </svg>
      );
    case 'weave': /* thesis: warp and weft with a light running through the twill */
      return (
        <>
          <div className="warp" />
          <div className="twill" />
          <div className="shuttle" />
        </>
      );
    case 'circuit': { /* woven circuits: traces and current pulses */
      const paths = [
        'M0 160 H320 V300 H620 V180 H980',
        'M1440 260 H1180 V420 H860 V560 H520',
        'M0 640 H260 V520 H560 V700 H900 V620 H1440',
        'M200 0 V120 H420 V420',
        'M1100 900 V760 H1300 V560',
      ];
      return (
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {paths.map((d, i) => (
            <g key={i}>
              <path className="trace" d={d} />
              <path className="current" d={d} style={{ animationDelay: `${-i * 1.3}s` }} />
            </g>
          ))}
          {[[320, 160], [620, 300], [980, 180], [1180, 420], [860, 560], [260, 640], [560, 520], [900, 700], [420, 420], [1300, 560]].map(([x, y], i) => (
            <circle key={i} className="led" cx={x} cy={y} r="6" style={{ animationDelay: `${-i * 0.5}s` }} />
          ))}
        </svg>
      );
    }
    default:
      return null;
  }
}
function Scene({ scene, local = false }) {
  return (
    <div className={`scene scene-${scene} ${local ? 'local' : ''}`} aria-hidden="true">
      <SceneBits scene={scene} />
    </div>
  );
}

function Effects() {
  const canvas = useRef(null);
  const bar = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv.getContext('2d');
    let w = 0;
    let h = 0;
    const size = () => {
      const d = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * d;
      cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    size();
    window.addEventListener('resize', size);
    const N = Math.min(70, Math.round(window.innerWidth / 22));
    const dots = Array.from({ length: N }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.4 + Math.random() * 1.3,
      s: 0.02 + Math.random() * 0.05,
      p: Math.random() * Math.PI * 2,
    }));
    let raf = 0;
    const still = reduced();
    /* the dust canvas is hidden now, so nothing is drawn every frame; the
       progress bar and the "scrolling" flag update only on scroll */
    void dots;
    void still;
    let max = 1;
    const measure = () => {
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    measure();
    window.addEventListener('resize', measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    let idle = 0;
    const onScroll = () => {
      if (bar.current) bar.current.style.transform = `scaleX(${window.scrollY / max})`;
      document.documentElement.classList.add('scrolling');
      clearTimeout(idle);
      idle = setTimeout(() => document.documentElement.classList.remove('scrolling'), 160);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    raf = 0;
    const cleanupScroll = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      ro.disconnect();
      clearTimeout(idle);
    };

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let craf = 0;
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const hot = e.target.closest && e.target.closest('a,button');
      ring.current?.classList.toggle('big', Boolean(hot));
    };
    const follow = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${cx}px, ${cy}px)`;
      craf = requestAnimationFrame(follow);
    };
    window.addEventListener('pointermove', move, { passive: true });
    craf = requestAnimationFrame(follow);
    return () => {
      cleanupScroll();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(craf);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <>
      <span className="progress" ref={bar} />
      <canvas className="dust" ref={canvas} aria-hidden="true" />
      <span className="cursor" ref={ring} aria-hidden="true" />
    </>
  );
}

/* ---------- navigation ---------- */

function Swatches({ theme, choose, className = '' }) {
  return (
    <div className={className} role="radiogroup" aria-label="Colour theme">
      {THEMES.map(([id, label, c]) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={theme === id}
          aria-label={`${label} theme`}
          title={label}
          className={`sw ${theme === id ? 'on' : ''}`}
          style={{ '--c': c }}
          onClick={() => choose(id)}
        />
      ))}
    </div>
  );
}

function ThemePick({ theme, choose }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const off = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', off);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', off);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  const now = THEMES.find((t) => t[0] === theme)?.[2];
  return (
    <div className={`theme-pick ${open ? 'open' : ''}`} ref={box}>
      <button className="theme-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Choose a colour theme">
        <span className="sw-now" style={{ '--now': now }} />
      </button>
      <Swatches theme={theme} choose={choose} className="sw-tray" />
    </div>
  );
}

function Nav({ theme, toggle, opened }) {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState('home');
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 1.05);
    on();
    window.addEventListener('scroll', on, { passive: true });
    const ids = [...NAV_L, ...NAV_R].map(([id]) => id);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', on);
      io.disconnect();
    };
  }, []);

  const link = ([id, label]) => (
    <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={go(id)}>
      {label}
    </a>
  );
  const pick = (id) => (e) => {
    setMenu(false);
    go(id)(e);
  };

  return (
    <>
      <header className={`nav ${solid ? 'solid' : ''} ${opened ? '' : 'hide'}`}>
        <div className="wrap nav-in">
          <nav className="nav-links l" aria-label="Sections">
            {NAV_L.map(link)}
          </nav>
          <a className="mono" href="#home" onClick={go('home')} aria-label="Back to top">
            <span className="mono-ring">NU</span>
            <small>NAZZAS UNIB</small>
          </a>
          <nav className="nav-links r" aria-label="More sections">
            {NAV_R.map(link)}
            <ThemePick theme={theme} choose={toggle} />
            <button className="burger" onClick={() => setMenu(true)} aria-label="Open menu">
              <i />
              <i />
            </button>
          </nav>
        </div>
      </header>
      <div className={`mmenu ${menu ? 'open' : ''}`} aria-hidden={!menu}>
        <button className="close" onClick={() => setMenu(false)} aria-label="Close menu">
          ×
        </button>
        {[...NAV_L, ...NAV_R].map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={pick(id)}>
            {label}
          </a>
        ))}
        <Swatches theme={theme} choose={toggle} className="mm-sw" />
      </div>
    </>
  );
}

/* ---------- notebook pad: the role flips over like a page ---------- */
const ROLES = ['Textile Engineer', 'Business Development Executive'];
function Notebook() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(null);
  useEffect(() => {
    if (reduced()) return undefined;
    const id = setInterval(() => {
      setI((v) => {
        setPrev(v);
        return (v + 1) % ROLES.length;
      });
    }, 1500);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="pad" aria-live="polite">
      <span className="pad-rings" aria-hidden="true">
        {Array.from({ length: 14 }, (_, k) => (
          <i key={k} />
        ))}
      </span>
      <div className="pad-stack">
        <div className="pad-page under" aria-hidden="true" />
        <div className="pad-page cur" key={`c${i}`}>
          <span>{ROLES[i]}</span>
        </div>
        {prev !== null && (
          <div className="pad-page flip" key={`f${i}`} aria-hidden="true" onAnimationEnd={() => setPrev(null)}>
            <span>{ROLES[prev]}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- 3D tilt + glare for every card, driven by one listener ---------- */
function useTilt() {
  useEffect(() => {
    if (reduced() || window.matchMedia('(hover: none)').matches) return undefined;
    let cur = null;
    const move = (e) => {
      const el = e.target.closest && e.target.closest('[data-tilt]');
      if (cur && cur !== el) {
        cur.style.removeProperty('--rx');
        cur.style.removeProperty('--ry');
        cur.classList.remove('tilting');
      }
      cur = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.classList.add('tilting');
      el.style.setProperty('--rx', `${((0.5 - y) * 10).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${((x - 0.5) * 12).toFixed(2)}deg`);
      el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
}

/* ---------- curtain opener + hero ---------- */
function Home({ onOpen }) {
  const sec = useRef(null);
  const l = useRef(null);
  const r = useRef(null);
  const val = useRef(null);
  const intro = useRef(null);
  const hero = useRef(null);
  const pic = useRef(null);

  useEffect(() => {
    /* the curtain is no longer tied to scroll distance: it opens on its own
       shortly after load, or at once on the first wheel / touch / key. The
       page is held still for the ~1.4s it takes, then scrolls normally, so
       there is no stretch of "dead" scrolling before About. */
    const DUR = 1400;
    let raf = 0;
    let start = null;
    let held = false;
    let wasOpen = false;
    let prevT = -1;
    const still = reduced();
    const begin = () => {
      if (start !== null) return;
      if (still || window.scrollY > 40) {
        start = -Infinity;
        return;
      }
      start = performance.now();
      if (lenis) {
        lenis.stop();
        held = true;
      }
    };
    let timer = setTimeout(begin, 2600);
    let quietUntil = 0;
    const intent = () => {
      if (performance.now() > quietUntil) begin();
    };
    const opts = { passive: true };
    const evs = ['wheel', 'touchstart', 'keydown'];
    evs.forEach((ev) => window.addEventListener(ev, intent, opts));
    if (window.scrollY > 40) begin();
    /* Home in the nav: jump to the top with the curtain closed, then open it */
    const replay = () => {
      clearTimeout(timer);
      if (held) lenis?.start();
      held = false;
      start = null;
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      quietUntil = performance.now() + 1200;
      timer = setTimeout(() => {
        if (still) {
          start = -Infinity;
          return;
        }
        start = performance.now();
        if (lenis) {
          lenis.stop();
          held = true;
        }
      }, 1400);
    };
    window.addEventListener('nis:curtain', replay);
    const loop = (now) => {
      const t = start === null ? 0 : clamp((now - start) / DUR);
      if (t >= 1 && held) {
        held = false;
        lenis?.start();
      }
      if (t === prevT) {
        raf = requestAnimationFrame(loop);
        return;
      }
      prevT = t;
      const o = ease(t);
      l.current.style.transform = `translateX(${-o * 102}%) scaleX(${1 - o * 0.35})`;
      r.current.style.transform = `translateX(${o * 102}%) scaleX(${1 - o * 0.35})`;
      val.current.style.transform = `translateY(${-o * 70}px)`;
      intro.current.style.opacity = clamp(1 - o * 2.4);
      intro.current.style.transform = `scale(${1 + o * 0.12})`;
      hero.current.style.opacity = clamp((o - 0.25) / 0.6);
      hero.current.style.transform = `scale(${1.04 - 0.04 * clamp((o - 0.2) / 0.8)})`;
      /* the photo's doors swing open just after the curtain */
      pic.current?.style.setProperty('--door', clamp((o - 0.45) / 0.5).toFixed(3));
      const open = o > 0.55;
      if (open !== wasOpen) {
        wasOpen = open;
        onOpen(open);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      evs.forEach((ev) => window.removeEventListener(ev, intent, opts));
      window.removeEventListener('nis:curtain', replay);
      if (held) lenis?.start();
    };
  }, [onOpen]);

  return (
    <section className="home" id="home" ref={sec}>
      <div className="stage">
        <div className="hero" ref={hero}>
          <div className="wrap hero-in">
            <div>
              <span className="eyebrow caps">Textile · Business · Technology</span>
              <h2>
                Nazzas Ibn Shams
                <em>Unib</em>
              </h2>
              <Notebook />
              <a className="btn" href="#about" onClick={go('about')}>
                Meet Nazzas <span className="arr">→</span>
              </a>
              <div className="hero-stats">
                <div>
                  <span className="caps">Studied at</span>
                  <b>BUFT, Dhaka</b>
                </div>
                <div>
                  <span className="caps">Working at</span>
                  <b>NidusLab</b>
                </div>
                <div>
                  <span className="caps">Resume</span>
                  <a className="hs-cv" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
                    View CV <span className="arr">↗</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="arch-wrap hero-pic" data-tilt ref={pic}>
              <div className="arch door-arch">
                <img src={PROFILE.portrait} alt={`Portrait of ${PROFILE.name}`} />
                <span className="glare" aria-hidden="true" />
                <span className="leaf l" aria-hidden="true">
                  <i />
                  <b />
                </span>
                <span className="leaf r" aria-hidden="true">
                  <i />
                  <b />
                </span>
              </div>
              <span className="arch-line" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="curtain" aria-hidden="true">
          <span className="drape l" ref={l} />
          <span className="drape r" ref={r} />
          <span className="valance" ref={val} />
        </div>
        <div className="intro" ref={intro}>
          <span className="mono-ring">NU</span>
          <h1>{PROFILE.name}</h1>
          <span className="bar" />
          <span className="hint caps">Opening…</span>
        </div>
      </div>
    </section>
  );
}

function Marquee({ words }) {
  const row = words.map(([a, b], i) => (
    <span key={i}>
      {a} <em>{b}</em>
    </span>
  ));
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}

/* ---------- about ---------- */
function About() {
  const aboutPic = useRef(null);
  /* the photo is unveiled bottom-up and settles from a zoom as you scroll past */
  useEffect(() => {
    let raf = 0;
    let prev = '';
    const still = reduced();
    const loop = () => {
      const el = aboutPic.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const p = clamp((window.innerHeight - r.top) / (window.innerHeight * 0.9));
        const v = still ? '1' : ease(p).toFixed(3);
        if (v !== prev) {
          prev = v;
          el.style.setProperty('--p', v);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <span className="eyebrow caps" data-reveal>
          About the engineer
        </span>
        <h2 className="h-xl" data-reveal="2">
          About <em>Nazzas</em>
        </h2>
        <div className="about-grid">
          <div className="about-pic" data-reveal ref={aboutPic}>
            <span className="frame-off" aria-hidden="true" />
            <div className="arch wipe" data-tilt>
              <img src="assets/photos/nazzas-suit.jpg" alt="Nazzas Ibn Shams Unib in a navy suit" loading="lazy" />
              <span className="glare" aria-hidden="true" />
            </div>
            <div className="cap-row caps">
              <span>Nazzas Ibn Shams Unib</span>
              <span>Dhaka, BD</span>
            </div>
          </div>
          <div className="about-copy">
            <span className="eyebrow caps" data-reveal>
              My story
            </span>
            <h3 className="about-h" data-reveal="2">
              {ABOUT_HEADING}
            </h3>
            <p className="lead" data-reveal="2">
              {ABOUT_PARAGRAPHS[0]}
            </p>
            {ABOUT_PARAGRAPHS.slice(1).map((p, i) => (
              <p key={i} data-reveal="3">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- journey ---------- */
function Journey() {
  const [openJ, setOpenJ] = useState(-1);
  /* SSC → HSC → B.Sc., oldest first */
  const edu = [...EDUCATION].reverse().map((e) => {
    const [place, when] = e.org.split(' · ');
    return { short: e.short, when: when || '', title: e.title, sub: place, desc: e.desc };
  });
  return (
    <section className="sec sec-alt" id="journey">
      <div className="wrap">
        <span className="eyebrow caps" data-reveal>
          Education · Work · Leadership
        </span>
        <h2 className="h-xl" data-reveal="2">
          Journey &amp; <em>Roles</em>
        </h2>
        <div className="jcol jnow" data-reveal>
          <span className="caps">Current work</span>
          <div className="jnow-head">
            <div className="jnow-who">
              <span className="jnow-live">
                <i aria-hidden="true" /> Now
              </span>
              <h3>{CURRENT_WORK.org}</h3>
              <p className="jnow-role">{CURRENT_WORK.role}</p>
              <span className="jx-meta">{[CURRENT_WORK.when, CURRENT_WORK.place].join(' · ')}</span>
            </div>
            <p className="jnow-intro">{CURRENT_WORK.intro}</p>
          </div>
          <span className="jnow-sub caps">Products I work on</span>
          <div className="jnow-prods">
            {CURRENT_WORK.products.map((pr) => (
              <div className="jprod" key={pr.brand + pr.name}>
                <span className="jprod-tag">{pr.tag}</span>
                <h4>
                  <b>{pr.brand}</b> {pr.name}
                </h4>
                <p>{pr.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="jedu" data-reveal>
          <span className="jedu-label caps">Education</span>
          <div className="craft-grid edu-grid">
            {edu.map((e) => (
              <div className="craft edu" key={e.title}>
                <div className="edu-top">
                  <span className="edu-short">{e.short}</span>
                  <span className="caps">{e.when}</span>
                </div>
                <h4>{e.title}</h4>
                <p className="edu-sub">{e.sub}</p>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="journey-grid jwork">
          <div className="jcol" data-reveal="2">
            <span className="caps">Work &amp; Leadership</span>
            {EXPERIENCE.map((x, i) => {
              const isOpen = openJ === i;
              return (
                <div className={`jitem jx ${isOpen ? 'open' : ''}`} key={x.title}>
                  <button className="jx-head" onClick={() => setOpenJ(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`jx-${i}`}>
                    <span className="caps">{x.tag}</span>
                    <h4>{x.org}</h4>
                    <p>{x.title}</p>
                    <span className="jx-plus" aria-hidden="true" />
                  </button>
                  <div className="jx-body" id={`jx-${i}`} role="region" aria-label={`${x.org} details`}>
                    <div className="jx-in">
                      {(x.when || x.place) && <span className="jx-meta">{[x.when, x.place].filter(Boolean).join(' · ')}</span>}
                      <ul>
                        {x.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                      {x.exposure && (
                        <p className="jx-ex">
                          <b>Exposure:</b> {x.exposure}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- craft ---------- */
const CRAFT = [
  ['Textile Engineering', 'B.Sc. from BUFT and real time on the mill floor. Spinning, knitting, dyeing and garments.'],
  ['Business Development', 'I find leads, build partnerships and run campus outreach for NidusLab.'],
  ['Web & AI', 'Four apps built and shipped. Plus this site, handmade by yours truly.'],
  ['Leadership', 'Leadership roles in four clubs. Media and events and volunteering.'],
];
function Craft() {
  return (
    <section className="sec" id="craft">
      <div className="wrap">
        <span className="eyebrow caps" data-reveal>
          Craft &amp; Expertise
        </span>
        <h2 className="h-xl" data-reveal="2">
          What I bring <em>to the table</em>
        </h2>
        <div className="craft-grid" data-reveal="3">
          {CRAFT.map(([t, d], i) => (
            <div className="craft" key={t} data-tilt>
              <span className="caps">{String(i + 1).padStart(2, '0')}</span>
              <h4>{t}</h4>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- awards & achievements ---------- */
function Awards() {
  return (
    <section className="sec" id="awards">
      <div className="wrap">
        <span className="eyebrow caps" data-reveal>
          Recognition
        </span>
        <h2 className="h-xl" data-reveal="2">
          Awards &amp; <em>Achievements</em>
        </h2>
        <div className="aw-grid" data-reveal="3">
          {AWARDS.map((a) => (
            <div className={`jcol aw ${a.featured ? 'aw-feat' : ''}`} key={a.title}>
              <span className="aw-year" aria-hidden="true">
                {a.year}
              </span>
              <span className="caps aw-kind">
                {a.kind} · {a.year}
              </span>
              <div className="aw-body">
                {a.photo && <img className="aw-photo" src={a.photo} alt="Nazzas Unib" loading="lazy" />}
                <div>
                  <h4>{a.title}</h4>
                  <p className="aw-org">{a.org}</p>
                  <p className="aw-text">{a.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="aw-lists" data-reveal="3">
          {AWARD_LISTS.map((l) => (
            <div className="jcol aw-list" key={l.label}>
              <span className="caps">{l.label}</span>
              <ul>
                {l.items.map((it) => (
                  <li key={it.t}>
                    <b>{it.t}</b>
                    <span>{it.s}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- the engineer ---------- */
function Engineer() {
  return (
    <section className="sec sec-alt" id="engineer">
      <div className="wrap eng-grid">
        <div className="arch-wrap" data-reveal data-tilt>
          <div className="arch eng-pic">
            <img src="assets/photos/engineer.jpg" alt="Golden thread from a yarn cone turning into a growth chart beside denim, a laptop and a loom: textile engineering meets business" loading="lazy" />
          </div>
          <span className="arch-line" aria-hidden="true" />
        </div>
        <div className="eng-copy">
          <span className="eyebrow caps" data-reveal>
            The engineer
          </span>
          <h2 className="h-lg" data-reveal="2" style={{ marginTop: 18 }}>
            Engineering with a <em>sense of business.</em>
          </h2>
          <p className="lead" data-reveal="3">
            {ENGINEER_PARAGRAPHS[0]}
          </p>
          {ENGINEER_PARAGRAPHS.slice(1).map((p) => (
            <p key={p} data-reveal="3">
              {p}
            </p>
          ))}
          <a className="btn" href="#work" onClick={go('work')} data-reveal="4">
            View the work <span className="arr">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- work grid ---------- */
const WORK = [
  { id: 'thesis', k: 'Work 01 · B.Sc. thesis', t: 'Denting Order & Denim', denim: true },
  { id: 'project', k: 'Work 02 · B.Sc. final project', t: 'Woven Circuits', img: 'assets/projects/conductive/cover-card.jpg' },
  { id: 'app-task-management', k: 'Work 03 · App', t: 'Task Management', logo: 'assets/Task Management.png', bg: '#ffffff' },
  { id: 'app-money-keeper', k: 'Work 04 · App', t: 'Money Keeper', logo: 'assets/MoneyKeeper.webp', bg: '#0a1433' },
  { id: 'app-mealmate', k: 'Work 05 · App', t: 'MealMate', logo: 'assets/MealMate.png', bg: '#ffffff' },
  { id: 'app-nutrimetric', k: 'Work 06 · App', t: 'NutriMetric', logo: 'assets/NutriMetric.webp', bg: '#ffffff' },
  { k: 'Work 07 · Live site', t: 'KASH Coffee', url: 'https://noire-coffee-website.vercel.app/', img: 'assets/work/kash-coffee.jpg' },
  { k: 'Work 08 · Live site', t: 'Pizza & Burger', url: 'https://slice-stack-showcase.vercel.app/', img: 'assets/work/pizza-burger.jpg' },
  { k: 'Work 09 · Web & Android app', t: 'NidusFlow CRM', url: 'https://nidusflow-crm.vercel.app/', img: 'assets/work/nidusflow-crm.jpg' },
  { k: 'Work 10 · Web app', t: 'Daily Work', url: 'https://daily-work-sandy.vercel.app/', img: 'assets/work/daily-work.jpg' },
  { k: 'Work 11 · Web app', t: 'NidusLab Finance', url: 'https://niduslab-finance.vercel.app/', img: 'assets/work/niduslab-finance.jpg' },
  { k: 'Work 12 · Live site', t: 'UNA Mart', url: 'https://unamart.online/', img: 'assets/work/una-mart.jpg' },
  { k: 'Work 13 · Live site', t: "Vesture's", url: 'https://www.vestures.online/', img: 'assets/work/vestures.jpg' },
];
function Work() {
  return (
    <section className="sec" id="work">
      <div className="wrap">
        <span className="eyebrow caps" data-reveal>
          Selected work
        </span>
        <h2 className="h-xl" data-reveal="2">
          The <em>work</em>
        </h2>
        <div className="work-grid">
          {WORK.map((w, i) => (
            <a key={w.t} className={`wcard ${w.logo ? 'is-logo' : ''} ${w.url ? 'is-site' : ''}`} href={w.url || `#${w.id}`} {...(w.url ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: go(w.id) })} data-reveal={(i % 2) + 1} data-tilt style={w.bg ? { '--logo-bg': w.bg } : undefined}>
              {w.denim && <span className="wimg denim" />}
              {w.logo && (
                <span className="wimg logo">
                  <img src={encodeURI(w.logo)} alt={`${w.t} logo`} loading="lazy" />
                </span>
              )}
              {w.img && <img className="wimg" src={w.img} alt="" loading="lazy" style={w.pos ? { objectPosition: w.pos } : undefined} />}
              <span className="wcard-txt">
                <span className="caps">{w.k}</span>
                <h3>{w.t}</h3>
                <span className="more">{w.url ? 'Visit live ↗' : 'Explore →'}</span>
              </span>
              <span className="glare" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- thesis feature ---------- */
function Bars({ title, rows, max }) {
  return (
    <div className="chart" data-reveal data-tilt>
      <div className="chart-h">
        <h4>{title}</h4>
        <span className="legend">
          <span>
            <i className="w" />
            Warp
          </span>
          <span>
            <i className="f" />
            Weft
          </span>
        </span>
      </div>
      <ul>
        {rows.map((r) => (
          <li key={r.name}>
            <span className="n">{r.name}</span>
            {['warp', 'weft'].map((k) => (
              <span className="barrow" key={k}>
                <span className="bartrack">
                  <span className={`cbar ${k === 'warp' ? 'w' : 'f'}`} style={{ '--v': r[k] / max }} />
                </span>
                <b>{r[k]} N</b>
              </span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Thesis() {
  const story = [
    ['I · The question', 'What does the reed do to denim?', T.summary],
    [
      'II · The samples',
      'Four fabrics. One variable.',
      'Regular-2,2 and Regular-4,4. Then irregular (2,4) and skip (2,0,4,0). We wove all four on a bulk loom with indigo warp and white weft at 60 EPI and 3,800 ends.',
    ],
    [
      'III · The tests',
      'Strength, wear and weight',
      'We tested tear and tensile strength first. Then seam slippage and pilling. Abrasion and GSM after that. All by ISO methods at the Square Denims Ltd. lab.',
    ],
    ['IV · The finding', 'The reed leaves its mark', T.conclusion],
  ];
  return (
    <section id="thesis" className="thesis-fixed">
      <Scene scene="weave" local />
      <div className="feature-hero">
        <span className="bgx denim" />
        <div className="wrap">
          <span className="caps gold" data-reveal>
            {T.kind} · {T.date}
          </span>
          <h2 data-reveal="2">
            <span className="star">✦</span>Denting <em>Order</em>
            <span className="star">✦</span>
          </h2>
          <p className="serif" data-reveal="3" style={{ fontSize: '1.3rem', fontStyle: 'italic', maxWidth: 680, margin: '-10px 0 30px' }}>
            {T.title}
          </p>
          <div className="meta-row" data-reveal="4">
            <div>
              <span className="caps">Team</span>
              <b>Five students, BUFT</b>
            </div>
            <div>
              <span className="caps">Supervised by</span>
              <b>Mohammad Hossain</b>
            </div>
            <div>
              <span className="caps">Fabric</span>
              <b>100% cotton denim</b>
            </div>
          </div>
        </div>
      </div>

      <div className="sec wrap" style={{ paddingTop: 100 }}>
        <span className="eyebrow caps" data-reveal>
          The story
        </span>
        <h2 className="h-lg" data-reveal="2">
          Where the reed <em>meets the cloth</em>
        </h2>
        <div className="story-grid">
          {story.map(([k, h, p]) => (
            <div className="story" key={k} data-reveal data-tilt>
              <span className="caps">{k}</span>
              <h4>{h}</h4>
              <p>{p}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 100 }}>
          <span className="eyebrow caps" data-reveal>
            Four denting orders
          </span>
          <div className="swatches">
            {T.orders.map((o, i) => (
              <div className="swatch" key={o.name} data-reveal={(i % 4) + 1} data-tilt>
                <div className="reed" aria-hidden="true">
                  {o.pattern.map((n, k) => (
                    <span className={`dent ${n === 0 ? 'empty' : ''}`} key={k}>
                      {Array.from({ length: n }, (_, j) => (
                        <i key={j} />
                      ))}
                    </span>
                  ))}
                </div>
                <div className="sw-t">
                  <b>{o.name}</b>
                  <span className="caps">{o.note}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="charts">
            <Bars title="Tear strength" rows={T.tear} max={80} />
            <Bars title="Tensile strength" rows={T.tensile} max={820} />
          </div>
          <div className="finds" data-reveal>
            {T.findings.map((f) => (
              <div className="find" key={f.label} data-tilt>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="closing" data-reveal>
          <span className="star">✦</span>
          <p className="serif">Every move away from an even reed cost the fabric strength.</p>
          <p className="team">
            {T.team.join(' · ')}
            <br />
            Supervised by {T.supervisor}
          </p>
          <div className="btns">
            <a className="btn solid" href={T.pdf} target="_blank" rel="noopener noreferrer">
              Read the full report <span className="arr">→</span>
            </a>
            <a className="btn" href={T.pdf} download="Denting-Order-Denim-Thesis-BUFT.pdf">
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- final project: lappet-woven conductive fabric ---------- */
function Project() {
  const maxAbs = Math.max(...CP.change.map((c) => Math.abs(c.v)));
  const maxR = 3;
  return (
    <section id="project" className="thesis-fixed steel-fixed">
      <Scene scene="circuit" local />
      <div className="feature-hero">
        <span className="bgx steel-bg" style={{ backgroundImage: `url("${CP.cover}")` }} />
        <div className="wrap">
          <span className="caps gold" data-reveal>
            {CP.kind} · BUFT
          </span>
          <h2 data-reveal="2">
            <span className="star">✦</span>Woven <em>Circuits</em>
            <span className="star">✦</span>
          </h2>
          <p className="serif" data-reveal="3" style={{ fontSize: '1.3rem', fontStyle: 'italic', maxWidth: 760, margin: '-10px 0 30px' }}>
            {CP.title}
          </p>
          <div className="meta-row" data-reveal="4">
            <div>
              <span className="caps">Team</span>
              <b>Five students, BUFT</b>
            </div>
            <div>
              <span className="caps">Supervised by</span>
              <b>Aiead Ibne Fahim</b>
            </div>
            <div>
              <span className="caps">Fabric</span>
              <b>Cotton plain 1/1 + steel PET yarn</b>
            </div>
          </div>
        </div>
      </div>

      <div className="sec wrap" style={{ paddingTop: 100 }}>
        <span className="eyebrow caps" data-reveal>
          The story
        </span>
        <h2 className="h-lg" data-reveal="2">
          Where the yarn <em>becomes a wire</em>
        </h2>
        <div className="story-grid">
          {CP.story.map(([k, h, p]) => (
            <div className="story" key={k} data-reveal data-tilt>
              <span className="caps">{k}</span>
              <h4>{h}</h4>
              <p>{p}</p>
            </div>
          ))}
        </div>

        <div className="proj-photos">
          {CP.photos.map((ph, i) => (
            <figure key={ph.src} data-reveal={(i % 4) + 1} data-tilt>
              <img src={ph.src} alt={ph.cap} loading="lazy" />
              <figcaption>{ph.cap}</figcaption>
            </figure>
          ))}
        </div>

        <div style={{ marginTop: 90 }}>
          <span className="eyebrow caps" data-reveal>
            What the tests showed
          </span>
          <div className="charts">
            <div className="chart" data-reveal data-tilt>
              <div className="chart-h">
                <h4>Change in path resistance</h4>
              </div>
              <ul>
                {CP.change.map((c) => (
                  <li key={c.name}>
                    <span className="n">
                      {c.name} <em className="dim">· {c.note}</em>
                    </span>
                    <span className="barrow">
                      <span className="bartrack">
                        <span className={`cbar ${c.v < 0 ? 'neg' : 'pos'}`} style={{ '--v': Math.abs(c.v) / maxAbs }} />
                      </span>
                      <b>
                        {c.v > 0 ? '+' : '−'}
                        {Math.abs(c.v)}%
                      </b>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="chart" data-reveal="2" data-tilt>
              <div className="chart-h">
                <h4>Resistance during Martindale abrasion</h4>
              </div>
              <ul>
                {CP.abrasion.map((a) => (
                  <li key={a.c}>
                    <span className="barrow ab">
                      <span className="n">{a.c} cycles</span>
                      <span className="bartrack">
                        <span className="cbar pos" style={{ '--v': a.r / maxR }} />
                      </span>
                      <b>{a.r} Ω</b>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="finds eight" data-reveal>
            {CP.findings.map((f) => (
              <div className="find" key={f.label} data-tilt>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="closing" data-reveal>
          <span className="star">✦</span>
          <p className="serif">The loom drew the circuit. No needle, print or coating came after.</p>
          <p className="team">
            {CP.team.join(' · ')}
            <br />
            Supervised by {CP.supervisor}
          </p>
          <div className="btns">
            <a className="btn solid" href={CP.pdf} target="_blank" rel="noopener noreferrer">
              Read the full report <span className="arr">→</span>
            </a>
            <a className="btn" href={CP.pdf} download="Woven-Circuits-Lappet-Conductive-Fabric-BUFT.pdf">
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- apps ---------- */
const APP_LOGO_BG = { 'money-keeper': '#0a1433', 'nidusflow-crm': '#0a1148' };
function Apps() {
  const [open, setOpen] = useState(-1);
  /* "Explore" on a Work card scrolls here; a hash like #app-mealmate also opens that app */
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace('#app-', '');
      const i = FEATURED_PROJECTS.findIndex((p) => p.id === id);
      if (i >= 0) setOpen(i);
    };
    const onOpenApp = (e) => {
      const i = FEATURED_PROJECTS.findIndex((p) => p.id === e.detail);
      if (i >= 0) setOpen(i);
    };
    window.addEventListener('nis:open-app', onOpenApp);
    fromHash();
    return () => window.removeEventListener('nis:open-app', onOpenApp);
  }, []);
  useEffect(() => {
    if (open < 0) return undefined;
    lenis?.stop();
    return () => lenis?.start();
  }, [open]);
  return (
    <section id="apps" className="sec">
      <div className="wrap">
        <span className="eyebrow caps" data-reveal>
          Built &amp; shipped
        </span>
        <h2 className="h-xl" data-reveal="2">
          Apps I <em>made</em>
        </h2>
        <div className="app-grid">
          {FEATURED_PROJECTS.map((p, i) => (
            <button
              type="button"
              className="app-card"
              style={{ '--logo-bg': APP_LOGO_BG[p.id] || '#fff' }}
              id={`app-${p.id}`}
              key={p.id}
              onClick={() => setOpen(i)}
              data-reveal={(i % 3) + 1}
              data-tilt
              aria-haspopup="dialog"
            >
              <span className="ac-top">
                <span className="caps">App {String(i + 1).padStart(2, '0')}</span>
                <span className="ac-logo">
                  <img src={encodeURI(p.logo)} alt="" loading="lazy" />
                </span>
              </span>
              <h4>{p.name}</h4>
              <p>{p.tagline}</p>
              <span className="ac-tags">
                {p.tags.slice(0, 3).map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </span>
              <span className="ac-more caps">
                View details <span className="arr">→</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      {open >= 0 && <AppSheet p={FEATURED_PROJECTS[open]} n={open} onClose={() => setOpen(-1)} />}
    </section>
  );
}

/* the full write-up of one app, opened from its card */
function AppSheet({ p, n, onClose }) {
  const box = useRef(null);
  useEffect(() => {
    box.current?.scrollTo({ top: 0 });
    box.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', k);
    };
  }, [p.id, onClose]);
  return createPortal(
    <div className="app-ov" onClick={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={p.name}>
      <div className={`app-sheet app-band band-${p.id}`} ref={box} tabIndex={-1} data-lenis-prevent>
        <button className="st-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <article className="app">
          <div className="app-pic arch-wrap">
            <div className="arch">
              <img src={encodeURI(p.logo)} alt={`${p.name} logo`} />
            </div>
            <span className="arch-line" aria-hidden="true" />
          </div>
          <div>
            <span className="caps gold">
              App {String(n + 1).padStart(2, '0')} · {p.tags.join(' · ')}
            </span>
            <h3>{p.name}</h3>
            <p className="tag">{p.tagline}</p>
            {p.about.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <ul className="feats">
              {p.features.map((f) => (
                <li key={f.t}>
                  <b>{f.t}.</b> {f.d.replace(/:$/, '.')}
                  {f.sub && (
                    <ul className="feats-sub">
                      {f.sub.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            {p.roles && (
              <p className="app-note">
                <b>Roles:</b> {p.roles.map((r) => `${r.t} (${r.d.replace(/\.$/, '')})`).join(', ')}.
              </p>
            )}
            {p.audience && (
              <p className="app-note">
                <b>Made for:</b> {p.audience}
              </p>
            )}
            {p.install && (
              <p className="app-note">
                <b>Install:</b> {p.install}
              </p>
            )}
            <div className="btns">
              {p.links.map((l, k) => (
                <a key={l.url} className={`btn ${k === 0 ? 'solid' : ''}`} href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>,
    document.body
  );
}

/* ---------- moments: pinned sideways drift ---------- */
function Moments() {
  const items = useMemo(
    () =>
      [...EVENTS, ...ACHIEVEMENTS]
        .filter((x) => x.cover)
        /* newest first, read from the date in each entry's meta line */
        .map((x, i) => ({ x, i, k: dateKey(x.meta) }))
        .sort((a, b) => b.k - a.k || a.i - b.i)
        .map(({ x }) => x)
        .map((x) => ({
          id: x.id,
          name: x.name,
          meta: x.meta,
          blurb: x.blurb,
          cover: x.cover,
          photos: (x.photos || []).map((ph) => ({ src: ph.src, alt: ph.alt })),
          blocks: x.article?.blocks || [],
        })),
    []
  );
  const sec = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  const [open, setOpen] = useState(-1);
  /* stories already opened this visit; they drop out of "More moments" until a refresh */
  const [seen, setSeen] = useState(() => new Set());
  useEffect(() => {
    if (open < 0) return;
    const id = items[open]?.id;
    if (id) setSeen((s) => (s.has(id) ? s : new Set(s).add(id)));
  }, [open, items]);

  useEffect(() => {
    /* travel exactly from the first card in the middle to the last card in the middle */
    const on = () => {
      const cs = track.current.querySelectorAll('.mcard');
      if (!cs.length) return;
      const first = cs[0];
      const last = cs[cs.length - 1];
      setDist(Math.max(0, last.offsetLeft + last.offsetWidth / 2 - (first.offsetLeft + first.offsetWidth / 2)));
    };
    on();
    const ro = new ResizeObserver(on);
    ro.observe(track.current);
    window.addEventListener('resize', on);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', on);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let cur = -1;
    /* cover-flow: the card in the middle faces you, the ones beside it turn away and shrink */
    const cards = [...track.current.querySelectorAll('.mcard')];
    const centers = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
    const cw = cards[0]?.offsetWidth || 300;
    const still = reduced();
    const flow = (shift) => {
      const mid = window.innerWidth / 2;
      cards.forEach((c, i) => {
        const d = clamp((centers[i] - shift - mid) / (cw * 1.05), -2.2, 2.2);
        const a = Math.min(Math.abs(d), 1.6);
        const rot = still ? 0 : -d * 34;
        const sc = 1 - Math.min(a, 1) * 0.2 - Math.max(0, a - 1) * 0.1;
        const z = -a * 140;
        c.style.transform = `perspective(1300px) translate3d(${(-Math.sign(d) * Math.min(a, 1.6) * cw * 0.2).toFixed(1)}px,0,${z}px) rotateY(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        c.style.zIndex = String(100 - Math.round(a * 20));
        c.style.setProperty('--focus', (1 - Math.min(a, 1)).toFixed(3));
      });
    };
    const loop = () => {
      const r = sec.current.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) {
        /* the carousel finishes at 82% of the pinned scroll, so the last card rests in the middle before the page moves on */
        const goal = clamp(-r.top / Math.max(1, r.height - window.innerHeight) / 0.82);
        const next = cur < 0 ? goal : cur + (goal - cur) * 0.18;
        if (Math.abs(next - cur) > 0.0002) {
          cur = next;
          const shift = cur * dist;
          track.current.style.transform = `translate3d(${-shift}px,0,0)`;
          flow(shift);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    flow(0);
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [dist]);

  useEffect(() => {
    const k = (e) => {
      if (open < 0) return;
      if (e.key === 'Escape') setOpen(-1);
    };
    window.addEventListener('keydown', k);
    if (open >= 0) lenis?.stop();
    else lenis?.start();
    return () => window.removeEventListener('keydown', k);
  }, [open, items.length]);

  const cur = open >= 0 ? items[open] : null;
  return (
    <section className="drift" id="moments" ref={sec} style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="drift-stage">
        <div className="wrap drift-head">
          <span className="eyebrow caps">Moments · scroll to drift</span>
          <h2 className="h-lg">
            Off the <em>desk</em>
          </h2>
        </div>
        <div className="drift-track" ref={track}>
          {items.map((m, i) => (
            <button className="mcard" key={m.id} onClick={() => setOpen(i)}>
              <span className="ph">
                <img src={encodeURI(m.cover)} alt={m.name} loading="lazy" />
              </span>
              <span className="caps">{m.meta}</span>
              <h4>{m.name}</h4>
            </button>
          ))}
        </div>
      </div>

      {cur && (
        <Story
          item={cur}
          others={items.filter((x) => x.id !== cur.id && !seen.has(x.id))}
          onPick={(id) => setOpen(items.findIndex((x) => x.id === id))}
          onClose={() => setOpen(-1)}
          onDone={() => {
            setOpen(-1);
            setTimeout(() => go('contact')(), 80);
          }}
        />
      )}
    </section>
  );
}

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
function dateKey(meta = '') {
  const t = String(meta).toLowerCase();
  const y = +(t.match(/\b(20\d\d)\b/) || [0, 0])[1];
  const m = MONTHS.findIndex((n) => t.includes(n)) + 1;
  const d = +(t.match(/\b(\d{1,2})\s+[a-z]+\s+20\d\d/) || [0, 0])[1];
  return y * 10000 + m * 100 + d;
}

/* ---------- one event's full story: every photo, the write-up, then the rest ---------- */
function Story({ item, others, onPick, onClose, onDone }) {
  const endRef = useRef(null);
  const box = useRef(null);
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    box.current?.scrollTo({ top: 0 });
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [item.id]);

  /* photos and blocks rise in as the story scrolls */
  useEffect(() => {
    const root = box.current;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { root, rootMargin: '0px 0px -8% 0px' }
    );
    root.querySelectorAll('.st-in').forEach((el) => {
      el.classList.remove('in');
      io.observe(el);
    });
    return () => io.disconnect();
  }, [item.id]);

  useEffect(() => {
    const k = (e) => {
      if (e.key !== 'Escape') return;
      if (zoom) setZoom(null);
      else onClose();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [zoom, onClose]);

  /* scrolling past the last card carries you on to Let's Connect */
  useEffect(() => {
    const root = box.current;
    const end = endRef.current;
    if (!root || !end) return undefined;
    let fired = false;
    let armed = false;
    const t = setTimeout(() => {
      armed = true;
    }, 900);
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (armed && !fired && e.intersectionRatio > 0.85) {
            fired = true;
            onDone();
          }
        }),
      { root, threshold: [0, 0.5, 0.85, 1] }
    );
    io.observe(end);
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, [item.id, onDone]);

  const photos = item.photos.length ? item.photos : [{ src: item.cover, alt: item.name }];
  return createPortal(
    <div className="story-ov" ref={box} data-lenis-prevent role="dialog" aria-modal="true" aria-label={item.name}>
      <button className="st-close" onClick={onClose} aria-label="Close story">
        ×
      </button>
      <header className="st-head wrap">
        <span className="caps gold st-in">{item.meta}</span>
        <h2 className="h-lg st-in">{item.name}</h2>
        {item.blurb && <p className="st-blurb st-in">{item.blurb}</p>}
      </header>

      <div className={`wrap st-photos n${Math.min(photos.length, 3)}`}>
        {photos.map((ph, i) => (
          <button className="st-ph st-in" key={ph.src + i} onClick={() => setZoom(ph)} data-tilt style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
            <img className="st-bg" src={encodeURI(ph.src)} alt="" aria-hidden="true" loading="lazy" />
            <img className="st-fg" src={encodeURI(ph.src)} alt={ph.alt || item.name} loading="lazy" />
            <span className="glare" aria-hidden="true" />
          </button>
        ))}
      </div>

      {item.blocks.length > 0 && (
        <article className="wrap st-body">
          <span className="eyebrow caps st-in">The day</span>
          {item.blocks.map((b, i) =>
            b.t === 'h3' ? (
              <h3 key={i} className="st-in" dangerouslySetInnerHTML={{ __html: b.v }} />
            ) : b.t === 'ul' ? (
              <ul key={i} className="st-in">
                {b.v.map((li, k) => (
                  <li key={k} dangerouslySetInnerHTML={{ __html: li }} />
                ))}
              </ul>
            ) : (
              <p key={i} className="st-in" dangerouslySetInnerHTML={{ __html: b.v }} />
            )
          )}
        </article>
      )}

      {others.length > 0 && (
      <section className="wrap st-more">
        <span className="eyebrow caps st-in">More moments</span>
        <div className="st-grid">
          {others.map((o, i) => (
            <button className="mcard st-card st-in" key={o.id} onClick={() => onPick(o.id)} data-tilt style={{ transitionDelay: `${(i % 3) * 0.07}s` }}>
              <span className="ph">
                <img src={encodeURI(o.cover)} alt={o.name} loading="lazy" />
              </span>
              <span className="caps">{o.meta}</span>
              <h4>{o.name}</h4>
            </button>
          ))}
        </div>
      </section>
      )}

      <div className="st-end" ref={endRef}>
        <span className="caps gold">{others.length ? 'Keep scrolling' : "That's every moment"}</span>
        <span className="st-end-t">
          Let&rsquo;s <em>Connect</em>
        </span>
        <span className="st-end-arrow" aria-hidden="true">↓</span>
      </div>

      {zoom && (
        <div className="st-zoom" onClick={() => setZoom(null)}>
          <img src={encodeURI(zoom.src)} alt={zoom.alt || ''} />
        </div>
      )}
    </div>,
    document.body
  );
}

/* ---------- brand icons ---------- */
const ICONS = {
  github:
    'M12 .5a11.5 11.5 0 00-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 015.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0012 .5z',
  linkedin:
    'M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9.5 9H13v1.7h.1c.5-.9 1.7-1.9 3.5-1.9 3.8 0 4.4 2.5 4.4 5.7V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z',
  facebook:
    'M24 12a12 12 0 10-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0024 12z',
  instagram:
    'M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.9a4.9 4.9 0 100 9.8 4.9 4.9 0 000-9.8zm0 8.1a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zm5.1-9.4a1.15 1.15 0 100 2.3 1.15 1.15 0 000-2.3z',
  youtube:
    'M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4L15.8 12z',
  cart: 'M3 3h2l2.6 12.1a2 2 0 002 1.6h8.6a2 2 0 001.9-1.4L22 7H6.2M10 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm8 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
  doc: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h5',
};
const STROKED = new Set(['cart', 'doc']);
function Ico({ name }) {
  const d = ICONS[name] || ICONS.doc;
  return STROKED.has(name) ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d={d} />
    </svg>
  );
}

/* ---------- contact + footer ---------- */
/* ---------- my channel: videos from YouTube, newest first ---------- */
const YT_STEP = 9;
function Channel() {
  const [shown, setShown] = useState(YT_STEP);
  const list = YT_VIDEOS.slice(0, shown);
  const more = shown < YT_VIDEOS.length;
  return (
    <section className="sec" id="channel">
      <div className="wrap">
        <div className="yt-head">
          <div>
            <span className="eyebrow caps" data-reveal>
              My channel · {YT_CHANNEL.name}
            </span>
            <h2 className="h-xl" data-reveal="2">
              On <em>YouTube</em>
            </h2>
            <p className="yt-sub" data-reveal="3">
              Flashmobs, ramp shows, football and trips. Tap any video and it opens on YouTube.
            </p>
          </div>
          <a className="btn yt-btn" href={YT_CHANNEL.url} target="_blank" rel="noopener noreferrer" data-reveal="3">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6z" />
            </svg>
            {YT_CHANNEL.handle} <span className="arr">↗</span>
          </a>
        </div>
        <div className="yt-grid">
          {list.map((v, i) => (
            <a
              key={v.id}
              className="yt-card"
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noopener noreferrer"
              data-tilt
              style={{ '--d': `${(i % YT_STEP) * 50}ms` }}
            >
              <span className="yt-thumb">
                <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" />
                <span className="yt-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path fill="currentColor" d="M8 5v14l11-7z" />
                  </svg>
                </span>
                {v.len && <span className="yt-len">{v.len}</span>}
              </span>
              <span className="yt-t">{v.title}</span>
            </a>
          ))}
        </div>
        <div className="yt-more">
          {more ? (
            <button className="btn" onClick={() => setShown((n) => n + YT_STEP)}>
              Show more videos <span className="arr">↓</span>
            </button>
          ) : (
            <a className="btn" href={YT_CHANNEL.url} target="_blank" rel="noopener noreferrer">
              See the full channel <span className="arr">↗</span>
            </a>
          )}
          <span className="yt-count caps">
            {list.length} of {YT_VIDEOS.length} videos
          </span>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  /* every profile except the old portfolio links, plus the resume */
  const li = [
    ...SOCIALS.filter((s) => !/portfolio/i.test(s.name)).map((s) => ({
      ...s,
      icon: s.name === 'Shop at UNA Mart' ? 'cart' : s.icon,
      name: s.name === 'Facebook' ? 'Facebook' : s.name,
      handle: s.name === 'Facebook Page' ? 'Business page' : s.handle,
    })),
    { name: 'Resume', handle: 'View or download (PDF)', url: PROFILE.resume, icon: 'doc' },
  ];
  return (
    <section className="sec contact" id="contact">
      <div className="wrap">
        <span className="eyebrow center caps" data-reveal>
          Roles · Partnerships · Collaborations
        </span>
        <h2 className="h-xl" data-reveal="2">
          Let&rsquo;s <em>Connect</em>
        </h2>
        <p className="lead" data-reveal="3">
          Got a role, a partnership or a project in textiles, business or tech? Lemme know. I reply to every message.
        </p>
        <div className="ccards" data-reveal="4">
          <div className="ccard mails" data-tilt>
            <span className="caps">Email</span>
            <a className="mail" href={`mailto:${PROFILE.workEmail}`}>
              <i>Official</i>
              <b>{PROFILE.workEmail}</b>
            </a>
            <a className="mail" href={`mailto:${PROFILE.email}`}>
              <i>Personal</i>
              <b>{PROFILE.email}</b>
            </a>
          </div>
          <a className="ccard" href={`https://wa.me/${PROFILE.whatsapp}`} target="_blank" rel="noopener noreferrer" data-tilt>
            <span className="caps">Phone / WhatsApp</span>
            <b>{PROFILE.phone}</b>
            <span className="s">Call or message</span>
          </a>
          <div className="ccard" data-tilt>
            <span className="caps">Based in</span>
            <b>Gulshan 2, Dhaka</b>
            <span className="s">Bangladesh</span>
          </div>
        </div>
        <div className="soc-grid">
          {li.map((s, i) => (
            <a
              key={s.name}
              className={`soc soc-${s.icon}`}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              data-tilt
              data-reveal={(i % 4) + 1}
            >
              <span className="soc-ic">
                <Ico name={s.icon} />
              </span>
              <span className="soc-t">
                <b>{s.name}</b>
                <span>{s.handle}</span>
              </span>
              <span className="soc-arr" aria-hidden="true">↗</span>
              <span className="glare" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Site() {
  const [theme, toggle] = useThemeState();
  const [opened, setOpened] = useState(false);
  useReveal();
  useTilt();

  useEffect(() => {
    if (reduced()) return undefined;
    lenis = new Lenis({ lerp: 0.13, smoothWheel: true, wheelMultiplier: 1 });
    let raf = 0;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const h = window.location.hash.slice(1);
    if (h) setTimeout(() => go(h)(), 300);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenis = null;
    };
  }, []);

  return (
    <>
      <Effects />
      <Scene scene={theme} />
      {theme === 'onyx' && <AgentLayer key="agents" />}
      <Nav theme={theme} toggle={toggle} opened={opened} />
      <main>
        <Home onOpen={setOpened} />
        <About />
        <Journey />
        <Awards />
        <Craft />
        <Engineer />
        <Work />
        <Thesis />
        <Project />
        <Apps />
        <Moments />
        <Channel />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span className="caps">Textile · Business · Technology</span>
        </div>
      </footer>
    </>
  );
}
