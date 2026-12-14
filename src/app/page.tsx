import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Layers3,
  Sparkles,
  Zap,
} from "lucide-react";

const highlights = [
  "A clean, responsive starting point",
  "Built with Next.js and Tailwind CSS",
  "Ready for your next big idea",
];

const features = [
  {
    icon: Layers3,
    number: "01",
    title: "Start with structure",
    description:
      "A thoughtful layout gives your ideas room to grow, from the first sketch to a polished product.",
  },
  {
    icon: Zap,
    number: "02",
    title: "Move at your pace",
    description:
      "Reusable utility classes and simple components make it easy to iterate without slowing down.",
  },
  {
    icon: Code2,
    number: "03",
    title: "Make it your own",
    description:
      "Bring in your content, connect your tools, and shape the experience around what you are building.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a aria-label="Frontend home" className="brand" href="#home">
            <span className="brand-mark">
              <Code2 aria-hidden="true" size={19} strokeWidth={2.5} />
            </span>
            <span>frontend<span className="brand-dot">.</span></span>
          </a>

          <nav aria-label="Main navigation" className="desktop-nav">
            <a href="#features">Why this starter</a>
            <a href="#about">The stack</a>
          </nav>

          <a className="nav-cta" href="#get-started">
            Get started <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero container" id="home">
          <div className="hero-copy">
            <a className="announcement" href="#features">
              <span className="announcement-dot" />
              Your next project starts here
              <ArrowRight aria-hidden="true" size={14} />
            </a>

            <h1 id="hero-title">
              Good ideas
              <br />
              deserve a <span>great start.</span>
            </h1>
            <p className="hero-description">
              A fresh, flexible frontend foundation for turning what you have
              imagined into something real.
            </p>

            <div className="hero-actions" id="get-started">
              <a className="button button-primary" href="#features">
                Explore the starter <ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="button button-secondary" href="#about">
                See what&apos;s inside
              </a>
            </div>

            <div className="hero-proof">
              <div aria-hidden="true" className="avatar-stack">
                <span>J</span>
                <span>M</span>
                <span>A</span>
              </div>
              <p>
                Made for makers
                <span>Ready when you are</span>
              </p>
            </div>
          </div>

          <div aria-label="Project dashboard preview" className="preview-wrap">
            <div className="preview-glow" />
            <div className="preview-card">
              <div className="preview-topbar">
                <div className="window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span>your-next-project</span>
                <span className="live-pill"><span /> Live</span>
              </div>
              <div className="preview-content">
                <div className="preview-heading">
                  <div>
                    <span className="eyebrow">OVERVIEW</span>
                    <h2>Project dashboard</h2>
                  </div>
                  <button aria-label="More dashboard options" className="icon-button" type="button">
                    <span>•••</span>
                  </button>
                </div>
                <div className="metric-card">
                  <div className="metric-top">
                    <span>Project momentum</span>
                    <span className="metric-change"><ArrowUpRight size={13} /> 24.8%</span>
                  </div>
                  <div className="metric-value">Looking good<span>.</span></div>
                  <div aria-hidden="true" className="chart">
                    <div className="chart-grid" />
                    <svg preserveAspectRatio="none" viewBox="0 0 500 112">
                      <defs>
                        <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#b7f36b" stopOpacity=".22" />
                          <stop offset="100%" stopColor="#b7f36b" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M0 89 C35 80 37 96 76 72 S122 81 157 57 S203 69 239 48 S286 62 322 34 S367 52 402 27 S458 35 500 10 V112 H0Z" fill="url(#chartFill)" />
                      <path d="M0 89 C35 80 37 96 76 72 S122 81 157 57 S203 69 239 48 S286 62 322 34 S367 52 402 27 S458 35 500 10" fill="none" stroke="#b7f36b" strokeLinecap="round" strokeWidth="3" />
                      <circle cx="500" cy="10" r="5" fill="#b7f36b" />
                    </svg>
                  </div>
                  <div className="chart-labels"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>
                </div>
                <div className="preview-bottom">
                  <div className="mini-stat">
                    <span className="mini-icon"><BarChart3 size={15} /></span>
                    <span>Momentum <strong>On track</strong></span>
                  </div>
                  <div className="mini-stat">
                    <span className="mini-icon mini-icon-purple"><Sparkles size={15} /></span>
                    <span>Next milestone <strong>Launch day</strong></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="floating-note">
              <span className="check-icon"><Check size={15} strokeWidth={3} /></span>
              <span>All systems go<strong>Ship something great</strong></span>
            </div>
          </div>

          <a aria-label="Scroll to features" className="scroll-cue" href="#features">
            <ArrowDown aria-hidden="true" size={16} />
          </a>
        </section>

        <section aria-label="Project benefits" className="benefit-strip">
          <div className="container benefit-inner">
            {highlights.map((highlight) => (
              <div className="benefit" key={highlight}>
                <span><Check aria-hidden="true" size={14} strokeWidth={3} /></span>
                {highlight}
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="features-title" className="features-section container" id="features">
          <div className="section-heading">
            <span className="eyebrow">A BETTER WAY TO BEGIN</span>
            <h2 id="features-title">Everything you need.<br /><span>Nothing in your way.</span></h2>
            <p>A considered foundation to help you focus on the part that matters: making something people love.</p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, number, title, description }) => (
              <article className="feature-card" key={number}>
                <div className="feature-card-top">
                  <span className="feature-icon"><Icon aria-hidden="true" size={19} /></span>
                  <span className="feature-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <a aria-label={`Learn more: ${title}`} className="feature-link" href="#about">
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="stack-title" className="stack-section" id="about">
          <div className="container stack-inner">
            <div>
              <span className="eyebrow">THE RIGHT TOOLS, BUILT IN</span>
              <h2 id="stack-title">A modern stack for<br />the work ahead.</h2>
            </div>
            <div className="stack-list">
              <div><span className="stack-symbol next-symbol">N</span><span><strong>Next.js</strong><small>App Router · React framework</small></span><Check aria-hidden="true" size={17} /></div>
              <div><span className="stack-symbol tailwind-symbol">✳</span><span><strong>Tailwind CSS</strong><small>Utility-first styling</small></span><Check aria-hidden="true" size={17} /></div>
              <div><span className="stack-symbol lucide-symbol"><Sparkles size={17} /></span><span><strong>Lucide icons</strong><small>Clean, consistent iconography</small></span><Check aria-hidden="true" size={17} /></div>
            </div>
          </div>
        </section>

        <section aria-labelledby="closing-title" className="closing-section container">
          <div className="closing-card">
            <div className="closing-sparkle"><Sparkles aria-hidden="true" size={20} /></div>
            <span className="eyebrow">YOUR MOVE</span>
            <h2 id="closing-title">So, what will you make?</h2>
            <p>The canvas is ready. Bring your big idea and make yourself at home.</p>
            <a className="button button-dark" href="#home">
              Start building <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a aria-label="Frontend home" className="brand footer-brand" href="#home">
            <span className="brand-mark"><Code2 aria-hidden="true" size={18} strokeWidth={2.5} /></span>
            <span>frontend<span className="brand-dot">.</span></span>
          </a>
          <p>Made for what comes next.</p>
          <span className="copyright">© 2026 Frontend starter</span>
        </div>
      </footer>
    </>
  );
}
