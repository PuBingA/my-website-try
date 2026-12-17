"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, FileText, Film, Sparkles, X } from "lucide-react";
import { masterProjects, undergradProjects, type MasterProject } from "../projects-data";

type FigureItem = { url: string; caption: string };

function getVideoEmbed(url?: string) {
  const trimmed = (url || "").trim();
  if (!trimmed) return null;
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed) || trimmed.startsWith("/demos/")) {
    return { type: "video" as const, src: trimmed };
  }
  const bv = trimmed.match(/BV[0-9A-Za-z]{10}/);
  if (bv) return { type: "iframe" as const, src: `https://player.bilibili.com/player.html?bvid=${bv[0]}&high_quality=1&danmaku=0` };
  const yt = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
  if (yt) return { type: "iframe" as const, src: `https://www.youtube.com/embed/${yt[1]}` };
  return { type: "iframe" as const, src: trimmed };
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(<code key={key++}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[")) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        parts.push(<a key={key++} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>);
      } else {
        parts.push(token);
      }
    }
    last = regex.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function parseDocStructure(markdown: string) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const headings: { id: string; title: string }[] = [];
  const figures: FigureItem[] = [];
  let hIdx = 0;
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith("## ")) {
      hIdx += 1;
      headings.push({ id: `sec-ch-${hIdx}`, title: line.slice(3).trim() });
    }
    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      figures.push({ caption: imgMatch[1].trim(), url: imgMatch[2].trim() });
    }
  }
  return { headings, figures };
}

function EditorialMarkdown({
  content,
  figures,
  onOpenFigure,
}: {
  content: string;
  figures: FigureItem[];
  onOpenFigure: (index: number) => void;
}) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;
  let hIdx = 0;
  let figIdx = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }

    // Inline editorial figure: ![caption](url)
    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const caption = imgMatch[1].trim();
      const url = imgMatch[2].trim();
      const currentFig = figIdx++;
      blocks.push(
        <figure
          key={key++}
          className="md-figure"
          onClick={() => onOpenFigure(currentFig < figures.length ? currentFig : 0)}
        >
          <div className="md-figure-frame">
            <img src={url} alt={caption || `项目截图 ${currentFig + 1}`} loading="lazy" />
            <span className="gallery-zoom-hint">点击放大查看 ↗</span>
          </div>
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      );
      i++; continue;
    }

    // Code block
    if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(<pre key={key++} className="md-code"><code>{codeLines.join("\n")}</code></pre>);
      continue;
    }

    // Headings
    if (line.startsWith("### ")) {
      blocks.push(<h4 key={key++} className="md-h3">{renderInlineMarkdown(line.slice(4))}</h4>);
      i++; continue;
    }
    if (line.startsWith("## ")) {
      hIdx += 1;
      blocks.push(
        <h3 key={key++} id={`sec-ch-${hIdx}`} className="md-h2 md-chapter-anchor">
          {renderInlineMarkdown(line.slice(3))}
        </h3>
      );
      i++; continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        qLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(<blockquote key={key++} className="md-quote">{renderInlineMarkdown(qLines.join(" "))}</blockquote>);
      continue;
    }

    // Table
    if (line.startsWith("|") && line.endsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const rawRow = lines[i].trim().slice(1, -1).split("|").map(c => c.trim());
        rows.push(rawRow);
        i++;
      }
      if (rows.length >= 2) {
        const header = rows[0];
        const body = rows.slice(1).filter(r => !r.every(c => /^[-:\s]+$/.test(c)));
        blocks.push(
          <div key={key++} className="md-table-wrap">
            <table className="md-table">
              <thead><tr>{header.map((h, hi) => <th key={hi}>{renderInlineMarkdown(h)}</th>)}</tr></thead>
              <tbody>
                {body.map((r, ri) => (
                  <tr key={ri}>{r.map((c, ci) => <td key={ci}>{renderInlineMarkdown(c)}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }
    }

    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++} className="md-list">
          {items.map((it, idx) => <li key={idx}><span className="md-bullet" aria-hidden="true">✦</span><span>{renderInlineMarkdown(it)}</span></li>)}
        </ul>
      );
      continue;
    }

    // Paragraph
    const pLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("> ") &&
      !lines[i].trim().startsWith("|") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/) &&
      !/^[-*]\s+/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    blocks.push(<p key={key++} className="md-p">{renderInlineMarkdown(pLines.join(" "))}</p>);
  }

  return <div className="md-prose">{blocks}</div>;
}

export function ProjectsClient() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ items: FigureItem[]; index: number } | null>(null);

  // Sync URL query param (?id=...) cleanly for static export
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");
      setSelectedId(id && masterProjects.some(p => p.id === id) ? id : null);
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  function selectProject(id: string | null) {
    setSelectedId(id);
    const nextUrl = id ? `/projects?id=${encodeURIComponent(id)}` : "/projects";
    window.history.pushState({}, "", nextUrl);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox(lb => lb ? { ...lb, index: (lb.index + 1) % lb.items.length } : null);
      if (e.key === "ArrowLeft") setLightbox(lb => lb ? { ...lb, index: (lb.index - 1 + lb.items.length) % lb.items.length } : null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const activeIndex = masterProjects.findIndex(p => p.id === selectedId);
  const active: MasterProject | null = activeIndex >= 0 ? masterProjects[activeIndex] : null;
  const docMeta = useMemo(() => (active ? parseDocStructure(active.docMarkdown) : { headings: [], figures: [] }), [active]);

  if (active) {
    const video = getVideoEmbed(active.videoUrl);
    const prevProject = activeIndex > 0 ? masterProjects[activeIndex - 1] : null;
    const nextProject = activeIndex < masterProjects.length - 1 ? masterProjects[activeIndex + 1] : null;

    return (
      <main id="main" className="section-pad">
        <div className="container">
          <div className="detail-topbar">
            <button type="button" className="secondary-button btn-sm" onClick={() => selectProject(null)}>
              <ArrowLeft size={16} /> 返回项目展示
            </button>
          </div>

          <div className="project-detail-shell">
            {/* Dynamic Sticky Left TOC */}
            <aside className="detail-toc-col" aria-label="项目目录">
              <div className="detail-toc card">
                <span className="toc-kicker">CONTENTS</span>
                <nav className="toc-links">
                  <a href="#sec-overview"><span>00</span>项目总览</a>
                  {video && <a href="#sec-demo"><span>▶</span>演示 Demo</a>}
                  {docMeta.headings.map((h, i) => (
                    <a key={h.id} href={`#${h.id}`}>
                      <span>0{i + 1}</span>
                      {h.title.replace(/^\d+\.\s*/, "")}
                    </a>
                  ))}
                </nav>
                {(active.githubUrl || active.demoUrl || active.docUrl) && (
                  <div className="toc-actions">
                    {active.githubUrl && <a className="toc-ext-btn" href={active.githubUrl} target="_blank" rel="noopener noreferrer">GitHub 源码 <ArrowUpRight size={14}/></a>}
                    {active.demoUrl && <a className="toc-ext-btn" href={active.demoUrl} target="_blank" rel="noopener noreferrer">在线体验 <ArrowUpRight size={14}/></a>}
                    {active.docUrl && <a className="toc-ext-btn" href={active.docUrl} target="_blank" rel="noopener noreferrer">技术文档 <ArrowUpRight size={14}/></a>}
                  </div>
                )}
              </div>
            </aside>

            {/* Right Editorial Case Study Column */}
            <div className="detail-main-col">
              <article className="card detail-hero-card">
                <div className="detail-hero-top">
                  <span className="eyebrow"><span className="eyebrow-dot" />MASTER&apos;S PROJECT / {active.no} · {active.period}</span>
                  <span className="detail-role-pill">{active.role}</span>
                </div>
                <h1>{active.title}</h1>
                <p className="detail-summary">{active.subtitle}</p>
                <div className="tag-list">{active.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </article>

              {/* 00 Overview + 3-Column KPI Strip */}
              <section id="sec-overview" className="card detail-section">
                <div className="detail-sec-head">
                  <span className="card-kicker"><Sparkles size={13}/> OVERVIEW</span>
                  <h2>项目总览</h2>
                </div>
                <p className="detail-overview-text">{active.summary}</p>
                {active.highlights.length > 0 && (
                  <div className="highlight-grid">
                    {active.highlights.map((h, idx) => (
                      <div key={idx} className={`highlight-card kpi-card ${idx % 2 === 1 ? "is-pink" : ""}`}>
                        <span className="kpi-metric">{h.metric}</span>
                        <h3 className="kpi-label">{h.label}</h3>
                        <p className="kpi-detail">{h.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Optional 16:9 Cinema Demo Theater (Only shown when videoUrl is provided) */}
              {video && (
                <section id="sec-demo" className="card detail-section">
                  <div className="detail-sec-head">
                    <span className="card-kicker"><Film size={13}/> VIDEO DEMO</span>
                    <h2>演示 Demo</h2>
                  </div>
                  <div className="demo-theater">
                    <div className="demo-theater-bar">
                      <div className="theater-dots"><span/><span/><span/></div>
                      <span className="theater-title">DEMO PLAYER</span>
                      <span className="theater-badge">16:9 HD</span>
                    </div>
                    <div className="demo-stage">
                      {video.type === "video" ? (
                        <video src={video.src} controls playsInline preload="metadata" className="demo-video-el" />
                      ) : (
                        <iframe src={video.src} title={active.title} allowFullScreen className="demo-iframe-el" />
                      )}
                    </div>
                    {active.videoCaption && <div className="demo-caption">{active.videoCaption}</div>}
                  </div>
                </section>
              )}

              {/* Interleaved Business Design & Screenshots */}
              <section className="card detail-section">
                <div className="detail-sec-head">
                  <span className="card-kicker"><FileText size={13}/> DESIGN &amp; ARCHITECTURE</span>
                  <h2>业务设计与核心实现</h2>
                </div>
                <EditorialMarkdown
                  content={active.docMarkdown}
                  figures={docMeta.figures}
                  onOpenFigure={(idx) => setLightbox({ items: docMeta.figures, index: idx })}
                />
              </section>

              {/* Prev / Next Project Switcher */}
              <nav className="project-pager" aria-label="切换项目">
                {prevProject ? (
                  <button type="button" className="pager-card card" onClick={() => selectProject(prevProject.id)}>
                    <span className="pager-dir"><ArrowLeft size={14}/> 上一个项目</span>
                    <strong>{prevProject.title}</strong>
                  </button>
                ) : <div />}
                {nextProject ? (
                  <button type="button" className="pager-card card pager-next" onClick={() => selectProject(nextProject.id)}>
                    <span className="pager-dir">下一个项目 <ArrowRight size={14}/></span>
                    <strong>{nextProject.title}</strong>
                  </button>
                ) : <div />}
              </nav>
            </div>
          </div>
        </div>

        {/* Lightbox */}
        {lightbox && lightbox.items.length > 0 && (
          <div className="lightbox-overlay" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
            <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="lightbox-close" aria-label="关闭预览" onClick={() => setLightbox(null)}><X size={20}/></button>
              <img src={lightbox.items[lightbox.index].url} alt={lightbox.items[lightbox.index].caption || ""} />
              <div className="lightbox-bar">
                <span>{lightbox.items[lightbox.index].caption || `图 ${lightbox.index + 1} / ${lightbox.items.length}`}</span>
                {lightbox.items.length > 1 && (
                  <div className="lightbox-nav">
                    <button type="button" onClick={() => setLightbox({ ...lightbox, index: (lightbox.index - 1 + lightbox.items.length) % lightbox.items.length })}><ChevronLeft size={16}/></button>
                    <button type="button" onClick={() => setLightbox({ ...lightbox, index: (lightbox.index + 1) % lightbox.items.length })}><ChevronRight size={16}/></button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    );
  }

  return (
    <main id="main">
      <section className="subhero projects-hero">
        <div className="container subhero-inner">
          <div>
            <span className="hero-kicker"><Sparkles size={15}/> 02 / PROJECT SHOWCASE</span>
            <h1>项目<em>展示</em></h1>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-title">
            <div><span className="eyebrow"><span className="eyebrow-dot"/> 01 / MASTER&apos;S PROJECTS</span><h2>硕士<em>项目</em></h2></div>
          </div>
          <div className="project-grid">
            {masterProjects.map((p, idx) => (
              <button
                type="button"
                key={p.id}
                className={`project-card card project-link home-master-card ${idx % 2 === 1 ? "alt-pink" : ""}`}
                onClick={() => selectProject(p.id)}
              >
                <div className="project-visual">
                  <span className="project-id">MASTER / {p.no}</span>
                  <span className="project-glyph">{p.icon}</span>
                  <span className="project-visual-caption">查看项目详情 <ArrowUpRight size={16}/></span>
                </div>
                <div className="project-info">
                  <span className="card-kicker">{p.period} · {p.role}</span>
                  <h3>{p.title}</h3>
                  <p>{p.subtitle}</p>
                  <div className="tag-list">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad tinted-section">
        <div className="container">
          <div className="section-title">
            <div><span className="eyebrow"><span className="eyebrow-dot"/> 02 / UNDERGRADUATE PROJECTS</span><h2>本科<em>项目</em></h2></div>
          </div>
          <div className="project-grid">
            {undergradProjects.map((p, idx) => (
              <a className={`project-card card project-link ${idx % 2 === 1 ? "alt-pink" : ""}`} key={p.no} href={p.url} target="_blank" rel="noopener noreferrer">
                <div className="project-visual"><span className="project-id">PROJECT / {p.no}</span><span className="project-glyph">{p.icon}</span><span className="project-visual-caption">GITHUB <ArrowUpRight size={16}/></span></div>
                <div className="project-info"><span className="card-kicker">{p.year} · {p.role}</span><h3>{p.title}</h3><p>{p.text}</p><div className="tag-list">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
