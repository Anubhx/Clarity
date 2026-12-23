import Play from "./Play";

const SOURCES = [
  { y: 8, name: "Onboarding PRD", line: "Goals: faster first session" },
  { y: 118, name: "Research notes Q2", line: "6 of 8 people stalled at import" },
  { y: 228, name: "Competitor teardown", line: "Rivals offer a sample project" },
];
const at = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Flow() {
  return (
    <section aria-labelledby="flow-title" className="flow">
      <h2 id="flow-title" className="faq-title">Three documents, one answer you can check</h2>
      <Play>
        <div className="flow-scroll">
          <svg viewBox="0 0 960 320" role="img" aria-label="Lines run from three documents into one answer with three numbered citations">
            {SOURCES.map((s, i) => (
              <g key={s.name}>
                <g className="m-rise" style={at(i * 200)}>
                  <rect x="1" y={s.y} width="300" height="84" rx="8" fill="var(--color-white)" stroke="var(--color-border-strong)" />
                  <text x="20" y={s.y + 30} fontSize="17" fontWeight="600" fill="var(--color-ink)">{s.name}</text>
                  <rect className="m-grow" style={at(900 + i * 300)} x="16" y={s.y + 44} width="256" height="26" fill="var(--color-amber-light)" />
                  <text x="20" y={s.y + 62} fontSize="15" fill="var(--color-ink)">{s.line}</text>
                </g>
                <path className="m-draw" style={at(1500 + i * 300)} pathLength={1} d={`M301 ${s.y + 42}C430 ${s.y + 42} 430 ${110 + i * 50} 560 ${110 + i * 50}`} fill="none" stroke="var(--color-blue)" strokeWidth="2" />
                <g className="m-pop" style={at(2300 + i * 300)}>
                  <circle cx="560" cy={110 + i * 50} r="13" fill="var(--color-blue)" />
                  <text x="560" y={115 + i * 50} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--color-on-blue)">{i + 1}</text>
                </g>
              </g>
            ))}
            <g className="m-rise" style={at(2400)}>
              <rect x="586" y="60" width="372" height="200" rx="8" fill="var(--color-white)" stroke="var(--color-border-strong)" />
              <text x="608" y="115" fontSize="16" fill="var(--color-ink)">The goal is a faster first session.</text>
              <text x="608" y="165" fontSize="16" fill="var(--color-ink)">People stall when importing data.</text>
              <text x="608" y="215" fontSize="16" fill="var(--color-ink)">A sample project would skip that.</text>
            </g>
          </svg>
        </div>
        <p className="example-note">Made-up documents, to show how citations work.</p>
      </Play>
    </section>
  );
}
