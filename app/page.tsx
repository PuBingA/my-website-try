import { ArrowDown, ArrowUpRight, Code2, Sparkles } from "lucide-react";
import { Mascots, PageLink } from "./site-chrome";
import { masterProjects, undergradProjects } from "./projects-data";

const awards = [
  ["2026", "奖学金", "早稻田大学自费留学生部分学费减免奖学金", "奖金58万日元"],
  ["2025", "创新竞赛", "第二届“SSE Cup 海聚英才”上海创新大赛", "二等奖"],
  ["2025", "校内竞赛", "第十九届“挑战杯”同济大学校内赛", "一等奖"],
  ["2023", "奖学金", "同济大学优秀学生奖学金", "二等奖学金"],
  ["2022", "校内竞赛", "同济大学新生结构竞赛", "三等奖"],
];

function SectionTitle({ num, eyebrow, title, accent, desc }: { num: string; eyebrow: string; title: string; accent: string; desc?: string }) {
  return <div className="section-title"><div><span className="eyebrow"><span className="eyebrow-dot"/> {num} / {eyebrow}</span><h2>{title}<em>{accent}</em></h2></div>{desc && <p>{desc}</p>}</div>;
}

export default function Home() {
  return <main id="main">
    <section className="hero home-hero" id="top">
      <div className="hero-sheen"/>
      <div className="hero-light hero-light-one"/>
      <div className="hero-light hero-light-two"/>
      <div className="hero-spark hero-spark-one">✦</div>
      <div className="hero-spark hero-spark-two">✧</div>
      <div className="container hero-layout">
        <div className="hero-copy">
          <span className="hero-kicker"><Sparkles size={15}/> CHEN FUBIN</span>
          <h1>你好，我是<br/><span>CHEN FUBIN.</span></h1>
          <div className="hero-deco" aria-hidden="true"><span/><span/><span/></div>
          <div className="hero-buttons">
            <a className="primary-button" href="#about">查看简历 <ArrowUpRight size={18}/></a>
            <PageLink className="secondary-button" href="/projects">项目展示 <ArrowUpRight size={18}/></PageLink>
          </div>
        </div>
        <div className="hero-feature">
          <div className="feature-top"><span>PERSONAL FILE</span><span>№ 001</span></div>
          <div className="feature-main">
            <div className="feature-japanese" lang="ja">満ちてゆく</div>
            <div className="feature-japanese-rule" aria-hidden="true"><span>✦</span></div>
          </div>
          <div className="feature-foot"><span>CHEN FUBIN</span><span className="feature-flower">✳</span></div>
          <Mascots note="欢迎"/>
        </div>
      </div>
      <a href="#about" className="hero-scroll" aria-label="向下浏览"><ArrowDown size={17}/> SCROLL TO EXPLORE</a>
    </section>

    <section className="section-pad" id="about">
      <div className="container">
        <SectionTitle num="01" eyebrow="ABOUT & EDUCATION" title="教育" accent="经历"/>
        <div className="about-grid">
          <div className="about-card card">
            <span className="card-kicker">PROFILE</span>
            <h3>个人简介</h3>
            <p>2022 年 9 月至 2026 年 7 月本科就读于同济大学软件工程专业。</p>
            <p style={{ marginTop: 10 }}>通过同济大学计算机科学与技术学院 4+2 合作项目，以优秀学生推荐赴早稻田大学攻读硕士学位（2026 年 9 月至今）。</p>
            <div className="about-mark"><Code2 size={24}/><span>TONGJI → WASEDA · 4+2 PROGRAM</span></div>
          </div>
          <div className="education-stack">
            <article className="education-card card waseda-card">
              <div className="edu-copy"><span className="card-kicker">2026.09 — 至今 / MASTER</span><h3>早稻田大学</h3><p>Waseda University · 硕士阶段</p></div>
              <div className="edu-crest waseda"><img src="/assets/waseda-crest.svg" alt="早稻田大学校徽"/></div>
            </article>
            <article className="education-card card tongji-card">
              <div className="edu-copy"><span className="card-kicker">2022.09 — 2026.07 / BACHELOR</span><h3>同济大学</h3><p>Tongji University · 软件工程 · 工学学士</p></div>
              <div className="edu-crest tongji"><img src="/assets/tongji-crest.svg" alt="同济大学校徽"/></div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section className="section-pad tinted-section" id="awards">
      <div className="container">
        <SectionTitle num="02" eyebrow="MILESTONES" title="竞赛与" accent="荣誉"/>
        <div className="award-list">
          {awards.map(([year, type, title, result], i) => (
            <div className="award-item" key={title}>
              <span className="award-index">0{i+1}</span>
              <span className="award-year">{year}</span>
              <div><span className="mini-label">{type}</span><h3>{title}</h3></div>
              <strong>{result}</strong>
              <ArrowUpRight size={18}/>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-pad" id="master-projects">
      <div className="container">
        <div className="section-title">
          <div><span className="eyebrow"><span className="eyebrow-dot"/> 03 / MASTER&apos;S PROJECTS</span><h2>硕士<em>项目</em></h2></div>
          <PageLink className="secondary-button" href="/projects">进入项目展示页 <ArrowUpRight size={16}/></PageLink>
        </div>
        <div className="project-grid">
          {masterProjects.map((p, idx) => (
            <PageLink className={`project-card card project-link home-master-card ${idx % 2 === 1 ? "alt-pink" : ""}`} key={p.id} href={`/projects?id=${encodeURIComponent(p.id)}`}>
              <div className="project-visual"><span className="project-id">MASTER / {p.no}</span><span className="project-glyph">{p.icon}</span><span className="project-visual-caption">查看项目详情 <ArrowUpRight size={16}/></span></div>
              <div className="project-info"><span className="card-kicker">{p.period} · {p.role}</span><h3>{p.title}</h3><p>{p.subtitle}</p><div className="tag-list">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div>
            </PageLink>
          ))}
        </div>
      </div>
    </section>

    <section className="section-pad tinted-section" id="projects">
      <div className="container">
        <SectionTitle num="04" eyebrow="UNDERGRADUATE PROJECTS" title="本科" accent="项目"/>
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

    <section className="section-pad soft-section" id="skills">
      <div className="container">
        <SectionTitle num="05" eyebrow="SKILLS" title="技" accent="能"/>
        <div className="skills-grid skills-grid-4">
          <article className="skill-card card">
            <span className="skill-symbol">&lt;/&gt;</span>
            <span className="card-kicker">PROGRAMMING</span>
            <h3>编程能力</h3>
            <p>C/C++、Java、Python、HTML、CSS、JavaScript；Vue、Spring Boot、MySQL；Windows 与 Linux 虚拟机环境。</p>
            <p className="skill-subline"><strong>Vibe Coding：</strong>熟练使用 GPT、Gemini、DeepSeek 等 AI 工具高效解决研发与工程问题。</p>
          </article>
          <article className="skill-card card">
            <span className="skill-symbol">✎</span>
            <span className="card-kicker">DOCUMENTATION</span>
            <h3>文书能力</h3>
            <p>熟练使用 Microsoft Office、WPS 等办公软件，擅长制作排版精美、逻辑清晰的文档与演讲 Slide。</p>
          </article>
          <article className="skill-card card">
            <span className="skill-symbol">あ</span>
            <span className="card-kicker">LANGUAGES</span>
            <h3>语言能力</h3>
            <ul className="skill-bullets">
              <li><strong>中文：</strong>母语</li>
              <li><strong>英语：</strong>CET-4、CET-6 合格，高分 TOEIC 905</li>
              <li><strong>日语：</strong>JLPT N2 高分 156</li>
            </ul>
          </article>
          <article className="skill-card card">
            <span className="skill-symbol">✦</span>
            <span className="card-kicker">INTERESTS</span>
            <h3>兴趣</h3>
            <ul className="skill-bullets">
              <li><strong>电子竞技：</strong>Overwatch、League of Legends 中高分玩家</li>
              <li><strong>单机游戏：</strong>Baldur&apos;s Gate 3、黑神话：悟空、Cyberpunk 2077、Witcher 3 等高时长玩家</li>
              <li><strong>影音鉴赏：</strong>动漫与音乐鉴赏爱好者</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section className="closing-section"><div className="container closing-inner"><span className="eyebrow">LET&apos;S CONNECT</span><h2>联系我</h2><p>欢迎交流项目与合作机会。</p><a className="primary-button" href="mailto:shunrong233@gmail.com">给我写邮件 <ArrowUpRight size={18}/></a></div></section>
  </main>;
}
