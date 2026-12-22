import Link from "next/link";
import Flow from "@/components/Flow";
import Faq from "@/components/Faq";
import Play from "@/components/Play";

export default function LandingPage() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <span className="brand-row logo-text"><img src="/logo.svg" alt="" width={28} height={28} />Clarity</span>
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/sign-in" className="btn btn-ghost">Sign in</Link>
          <Link href="/sign-up" className="btn btn-primary">Create account</Link>
        </div>
      </nav>
      <main className="landing-main">
        <div className="landing-intro">
          <div>
            <h1 className="hero-h1">Ask your research documents, and check the source.</h1>
            <p className="hero-sub">
              Upload PRDs, research notes, briefs and competitive analyses. Clarity answers from
              them and cites where each answer came from.
            </p>
            <div className="hero-cta">
              <Link href="/sign-up" className="hero-btn-primary">Upload a document</Link>
              <Link href="/sign-in" className="hero-btn-secondary">Sign in</Link>
            </div>
          </div>
          <figure className="example">
            <p className="example-q">What are the key gaps in the onboarding PRD?</p>
            <p>
              The PRD <mark>is missing success metrics</mark><sup>1</sup> and lacks accessibility
              requirements. Section 2.1 describes goals but <mark>does not tie them to measurable KPIs</mark><sup>2</sup>.
            </p>
            <ol className="example-sources">
              <li>Onboarding PRD, section 2.1</li>
              <li>Research notes Q2, page 4</li>
            </ol>
            <figcaption className="example-note">Example answer on made-up documents.</figcaption>
          </figure>
        </div>
        <Flow />
        <Play>
        <dl className="landing-list">
          <div className="m-rise" style={{ "--d": "0ms" } as React.CSSProperties}><dt>Cited answers</dt><dd>Each answer lists the passages it used.</dd></div>
          <div className="m-rise" style={{ "--d": "120ms" } as React.CSSProperties}><dt>Contradictions</dt><dd>Find where two documents disagree.</dd></div>
          <div className="m-rise" style={{ "--d": "240ms" } as React.CSSProperties}><dt>Gap finder</dt><dd>See which sections a document is missing.</dd></div>
        </dl>
        </Play>
        <Faq />
        <footer className="landing-footer brand-row"><img src="/logo.svg" alt="" width={20} height={20} />Clarity</footer>
      </main>
    </div>
  );
}
