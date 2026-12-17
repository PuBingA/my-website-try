"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Menu, Music2, Volume2, X } from "lucide-react";

const nav = [
  { href: "/", label: "个人简历", en: "PROFILE" },
  { href: "/projects", label: "项目展示", en: "PROJECTS" },
];

const petals = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37 + 9) % 100}%`,
  delay: `${-(i * 1.37)}s`,
  duration: `${13 + (i % 5) * 2.2}s`,
  size: `${8 + (i % 4) * 3}px`,
}));

const bokehs = Array.from({ length: 10 }, (_, i) => ({
  left: `${(i * 23 + 6) % 94}%`,
  top: `${(i * 19 + 12) % 78}%`,
  delay: `${-(i * 1.8)}s`,
  duration: `${7 + (i % 4) * 2}s`,
  size: `${14 + (i % 4) * 10}px`,
}));

export function PageLink({ href, onClick, ...props }: React.ComponentProps<"a"> & { href: string }) {
  const router = useRouter();
  return <a href={href} {...props} onMouseEnter={event => { props.onMouseEnter?.(event); if (window.location.pathname !== href) router.prefetch(href); }} onFocus={event => { props.onFocus?.(event); if (window.location.pathname !== href) router.prefetch(href); }} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (window.location.pathname === href) return;
    try { router.push(href); }
    catch { window.location.assign(href); return; }
  }}/>;
}


function IntroSakuraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const mouse = { x: -999, y: -999, vx: 0, vy: 0 };
    const trails: { x: number; y: number; r: number; life: number; hue: string }[] = [];

    const onMove = (e: MouseEvent) => {
      mouse.vx = (e.clientX - mouse.x) * 0.15;
      mouse.vy = (e.clientY - mouse.y) * 0.15;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (Math.random() < 0.65) {
        trails.push({
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 14,
          r: 2 + Math.random() * 3.5,
          life: 1,
          hue: Math.random() > 0.45 ? "237, 147, 183" : "130, 198, 238",
        });
      }
    };
    window.addEventListener("mousemove", onMove);

    // 36 realistic drifting sakura petals with 3D tumble + depth
    const petals = Array.from({ length: 36 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 7 + Math.random() * 11,
      vx: 0.14 + Math.random() * 0.24,
      vy: 0.20 + Math.random() * 0.32,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.011,
      flip: Math.random() * Math.PI * 2,
      vFlip: 0.008 + Math.random() * 0.012,
      swayPhase: Math.random() * Math.PI * 2,
      depth: i < 8 ? 1.35 : 0.75 + Math.random() * 0.45,
      pink: Math.random() > 0.35 ? "#f7b5d0" : "#ffdbe9",
    }));

    // 26 rising sunlit diamond dust motes
    const motes = Array.from({ length: 26 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.4 + Math.random() * 2.8,
      vy: -(0.08 + Math.random() * 0.16),
      phase: Math.random() * Math.PI * 2,
    }));

    function drawPetal(p: typeof petals[number]) {
      if (!ctx) return;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const scaleY = 0.45 + Math.abs(Math.cos(p.flip)) * 0.55;
      ctx.scale(1, scaleY);

      const s = p.size * p.depth;
      const grad = ctx.createRadialGradient(-s * 0.15, -s * 0.15, 1, 0, 0, s);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      grad.addColorStop(0.55, p.pink);
      grad.addColorStop(1, "rgba(237, 147, 183, 0.75)");

      ctx.globalAlpha = p.depth > 1.2 ? 0.55 : 0.85;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.8);
      ctx.bezierCurveTo(s * 0.75, -s * 0.75, s * 0.85, s * 0.25, 0, s * 0.9);
      ctx.bezierCurveTo(-s * 0.85, s * 0.25, -s * 0.75, -s * 0.75, 0, -s * 0.8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    let t = 0;
    function tick() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      t += 0.016;

      // Rising sunlit motes
      for (const m of motes) {
        m.y += m.vy;
        m.x += Math.sin(t * 0.9 + m.phase) * 0.22;
        if (m.y < -12) { m.y = h + 12; m.x = Math.random() * w; }
        const alpha = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.2 + m.phase));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.shadowColor = "rgba(180, 224, 250, 0.85)";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Sakura petals with gentle cursor wind interaction
      for (const p of petals) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 1) {
          const force = (1 - dist / 130) * 0.55;
          p.x += (dx / dist) * force + mouse.vx * 0.08;
          p.y += (dy / dist) * force + mouse.vy * 0.08;
        }
        p.x += p.vx * p.depth + Math.sin(t * 0.55 + p.swayPhase) * 0.28;
        p.y += p.vy * p.depth;
        p.rot += p.vRot;
        p.flip += p.vFlip;

        if (p.y > h + 24) { p.y = -24; p.x = Math.random() * w; }
        if (p.x > w + 24) { p.x = -24; }
        drawPetal(p);
      }

      // Cursor starlight trail
      for (let i = trails.length - 1; i >= 0; i--) {
        const tr = trails[i];
        tr.life -= 0.018;
        tr.y -= 0.22;
        if (tr.life <= 0) { trails.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, tr.r * tr.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${tr.hue}, ${tr.life * 0.7})`;
        ctx.fill();
      }

      mouse.vx *= 0.85;
      mouse.vy *= 0.85;
      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="intro-sakura-canvas" aria-hidden="true" />;
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [intro, setIntro] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [track, setTrack] = useState<string | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicNotice, setMusicNotice] = useState("");

  useEffect(() => {
    if (!sessionStorage.getItem("cfb-entered")) setIntro(true);
    let cancelled = false;
    async function findMusic() {
      const audio = audioRef.current;
      if (!audio) return;
      for (const [url, type] of [["/music/background.mp3", "audio/mpeg"], ["/music/background.flac", "audio/flac"]]) {
        if (type === "audio/flac" && !audio.canPlayType("audio/flac") && !audio.canPlayType("audio/x-flac")) continue;
        try {
          const response = await fetch(url, { method: "HEAD" });
          const contentType = response.headers.get("content-type") || "";
          if (response.ok && (contentType.startsWith("audio/") || contentType.includes("octet-stream"))) {
            if (cancelled) return;
            audio.src = url;
            audio.loop = true;
            const savedTime = Number(sessionStorage.getItem("cfb-music-time"));
            if (Number.isFinite(savedTime) && savedTime > 0) {
              const restore = () => { try { audio.currentTime = savedTime; } catch {} };
              audio.addEventListener("loadedmetadata", restore, { once: true });
              if (audio.readyState >= 1) restore();
            }
            setTrack(url);
            if (sessionStorage.getItem("cfb-entered") && localStorage.getItem("cfb-music-off") !== "1") {
              try { await audio.play(); setMusicPlaying(true); } catch { setMusicPlaying(false); }
            }
            return;
          }
        } catch {}
      }
    }
    void findMusic();
    return () => { cancelled = true; };
  }, []);

  function enter() {
    if (track && audioRef.current && localStorage.getItem("cfb-music-off") !== "1") {
      void audioRef.current.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    }
    setLeaving(true);
    sessionStorage.setItem("cfb-entered", "1");
    window.setTimeout(() => { setIntro(false); setLeaving(false); }, 620);
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!track || !audio) {
      setMusicNotice("暂未添加音乐");
      window.setTimeout(() => setMusicNotice(""), 2400);
      return;
    }
    if (audio.paused) {
      localStorage.removeItem("cfb-music-off");
      void audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicNotice("浏览器已阻止播放，请再点一次"));
    } else {
      audio.pause();
      localStorage.setItem("cfb-music-off", "1");
      setMusicPlaying(false);
    }
  }

  return <>
    <a className="skip-link" href="#main">跳转到正文</a>
    <audio ref={audioRef} preload="metadata" aria-hidden="true" onTimeUpdate={event => sessionStorage.setItem("cfb-music-time", String(event.currentTarget.currentTime))} onEnded={() => setMusicPlaying(false)}/>
    <div className="petal-field" aria-hidden="true">
      {petals.map((petal, i) => <span key={`p-${i}`} className="petal" style={{ "--petal-left": petal.left, "--petal-delay": petal.delay, "--petal-duration": petal.duration, "--petal-size": petal.size } as React.CSSProperties}/>)}
      {bokehs.map((b, i) => <span key={`b-${i}`} className="bokeh-orb" style={{ left: b.left, top: b.top, width: b.size, height: b.size, animationDelay: b.delay, animationDuration: b.duration } as React.CSSProperties}/>)}
    </div>
    {intro && <div className={`intro-screen ${leaving ? "intro-leaving" : ""}`} role="dialog" aria-label="进入网站">
      <div className="intro-sunbeam" aria-hidden="true"/>
      <div className="intro-glow intro-glow-blue" aria-hidden="true"/>
      <div className="intro-glow intro-glow-pink" aria-hidden="true"/>
      <IntroSakuraCanvas />
      <div className="intro-inner">
        <div className="intro-orbit intro-orbit-one"/><div className="intro-orbit intro-orbit-two"/>
        <div className="intro-open-stage">
          <div className="intro-wing intro-wing-left" aria-hidden="true">
            <span className="wing-star">✦</span>
            <span className="wing-line"/>
            <span className="wing-dot"/>
          </div>
          <div className="intro-wing intro-wing-right" aria-hidden="true">
            <span className="wing-dot"/>
            <span className="wing-line"/>
            <span className="wing-star">✧</span>
          </div>

          <span className="intro-overline">CHEN FUBIN</span>

          <div className="intro-emblem" aria-hidden="true">
            <span className="intro-emblem-orbit">
              <i className="orbit-pearl pearl-blue"/>
              <i className="orbit-pearl pearl-pink"/>
            </span>
            <span className="intro-emblem-ring"/>
            <span className="intro-emblem-pulse"/>
            <img src="/assets/site-avatar.png" alt=""/>
          </div>

          <h1 className="intro-headline">欢迎来到我的个人网站</h1>

          <div className="intro-sakura-divider" aria-hidden="true">
            <span className="divider-line divider-left"/>
            <svg className="divider-blossom" width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2.5C13.6 5.2 13.8 8.2 12 10.6C10.2 8.2 10.4 5.2 12 2.5Z" fill="#f3a4c5" opacity="0.9"/>
              <path d="M21 9.2C18.6 11.4 15.6 12.1 12.9 10.9C14.7 8.6 17.7 7.8 21 9.2Z" fill="#f7bdd6" opacity="0.9"/>
              <path d="M17.8 19.6C14.8 18.4 12.9 16 12.6 13.1C15.5 13.8 17.6 16.2 17.8 19.6Z" fill="#f3a4c5" opacity="0.9"/>
              <path d="M6.2 19.6C6.4 16.2 8.5 13.8 11.4 13.1C11.1 16 9.2 18.4 6.2 19.6Z" fill="#f7bdd6" opacity="0.9"/>
              <path d="M3 9.2C6.3 7.8 9.3 8.6 11.1 10.9C8.4 12.1 5.4 11.4 3 9.2Z" fill="#f3a4c5" opacity="0.9"/>
              <circle cx="12" cy="11.8" r="1.8" fill="#5599c6"/>
            </svg>
            <span className="divider-line divider-right"/>
          </div>

          <p className="intro-jp" lang="ja">ようこそ</p>

          <div className="intro-cta-wrap">
            <button type="button" className="intro-enter-btn" onClick={enter}>
              <span className="intro-enter-glow" aria-hidden="true"/>
              <span className="intro-enter-label">点击进入 <ArrowUpRight size={18}/></span>
            </button>
          </div>
        </div>
      </div>
    </div>}
    <header className="site-header">
      <div className="header-inner container">
        <PageLink className="brand" href="/" aria-label="CHEN FUBIN 的首页"><span className="brand-icon"><img src="/assets/site-avatar.png" alt="" /></span><span><strong>CHEN FUBIN</strong><small>PERSONAL SPACE</small></span></PageLink>
        <nav className={`main-nav ${menu ? "nav-open" : ""}`} aria-label="主导航">
          {nav.map((item, i) => <PageLink key={item.href} href={item.href} className={path === item.href || (item.href === "/projects" && path.startsWith("/projects")) ? "active" : ""} onClick={() => setMenu(false)}><span className="nav-number">0{i + 1}</span>{item.label}<small>{item.en}</small></PageLink>)}
        </nav>
        <a className="header-email" href="mailto:shunrong233@gmail.com">联系我 <ArrowUpRight size={16}/></a>
        <button className={`music-toggle ${musicPlaying ? "is-playing" : ""}`} type="button" aria-label={musicPlaying ? "暂停背景音乐" : "播放背景音乐"} title={musicPlaying ? "暂停音乐" : "播放音乐"} aria-pressed={musicPlaying} onClick={toggleMusic}>{musicPlaying ? <Volume2 size={18}/> : <Music2 size={18}/>}</button>
        <button className="menu-toggle" type="button" aria-label={menu ? "关闭菜单" : "打开菜单"} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
    </header>
    {children}
    {musicNotice && <div className="music-notice" role="status">{musicNotice}</div>}
    <footer className="site-footer">
      <div className="container footer-main">
        <div><img className="footer-avatar" src="/assets/site-avatar.png" alt=""/><strong>CHEN FUBIN</strong><p>Follow your heart</p></div>
        <div className="footer-links">
          <PageLink href="/">个人简历</PageLink>
          <PageLink href="/projects">项目展示</PageLink>
          <a href="mailto:shunrong233@gmail.com">Email ↗</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 CHEN FUBIN</span>
        <span>Q 版角色素材：<a href="https://wiki.biligame.com/blhx/文件:信浓Q版立绘.png" target="_blank" rel="noreferrer">信浓</a> / <a href="https://wiki.biligame.com/blhx/文件:武藏Q版立绘.png" target="_blank" rel="noreferrer">武藏</a> · 碧蓝航线 BWIKI；角色版权归原权利方。音乐来源：SHIFT UP。</span>
      </div>
    </footer>
  </>;
}

export function Mascots({ note = "欢迎" }: { note?: string }) {
  const [active, setActive] = useState<"shinano" | "musashi" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function greet(character: "shinano" | "musashi") {
    if (timer.current) clearTimeout(timer.current);
    setActive(character);
    timer.current = setTimeout(() => setActive(null), 2100);
  }
  return <div className="mascot-group"><button className={`mascot mascot-shinano ${active === "shinano" ? "is-waving" : ""}`} type="button" aria-label="与信浓互动" onClick={() => greet("shinano")}><img src="/assets/shinano-chibi.png" alt="碧蓝航线信浓 Q 版"/><span>信浓</span></button><button className={`mascot mascot-musashi ${active === "musashi" ? "is-waving" : ""}`} type="button" aria-label="与武藏互动" onClick={() => greet("musashi")}><img src="/assets/musashi-chibi.png" alt="碧蓝航线武藏 Q 版"/><span>武藏</span></button>{active && <span className="mascot-bubble" role="status">{note} ✦</span>}</div>;
}
