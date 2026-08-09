import { useState, useEffect } from 'react';
import Modal from '../components/Modal';

// Static Data from your original data.js
const amendmentRoutes = [
  { key: 'simple', title: 'Simple majority', subtitle: 'Outside Article 368', desc: 'A small set of changes...', example: 'The States Reorganisation Act, 1956...' },
  { key: 'special', title: 'Special majority', subtitle: 'Article 368(2)', desc: 'Most constitutional amendments need...', example: 'The 42nd Amendment (1976)...' },
  { key: 'special+states', title: 'Special majority + State ratification', subtitle: 'Proviso to Article 368(2)', desc: 'Amendments touching federal matters...', example: 'The 24th, 42nd, 73rd, 74th and 101st...' }
];

const amendmentDoctrines = [
  { year: 1951, case: 'Shankari Prasad v. Union of India', holding: 'The Supreme Court held that a constitutional amendment is not "law"...', significance: 'Established, for over a decade, that Parliament\'s amending power...' },
  { year: 1967, case: 'I.C. Golaknath v. State of Punjab', holding: 'The Court reversed course, ruling that a constitutional amendment is "law"...', significance: 'Parliament responded with the 24th Amendment (1971)...' },
  { year: 1973, case: 'Kesavananda Bharati v. State of Kerala', holding: 'A thirteen-judge bench ruled, by a narrow majority...', significance: 'Created the Basic Structure Doctrine...' },
  { year: 1980, case: 'Minerva Mills v. Union of India', holding: 'The Court struck down parts of the 42nd Amendment...', significance: 'Confirmed that limited amending power and judicial review are themselves part of the basic structure...' },
  { year: 1992, case: 'Kihoto Hollohon v. Zachilhu', holding: 'The Court upheld the anti-defection law (Tenth Schedule)...', significance: 'Clarified that only the specific provisions requiring ratification need it...' },
  { year: 2015, case: 'Supreme Court Advocates-on-Record Assn. v. Union of India', holding: 'The Court struck down the 99th Amendment\'s National Judicial Appointments Commission...', significance: 'Reaffirmed judicial independence as part of the basic structure...' }
];

function ordinal(n) {
  if (n % 100 >= 11 && n % 100 <= 13) return 'th';
  return { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th';
}

export default function Process() {
  const [amendments, setAmendments] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [selectedDoctrine, setSelectedDoctrine] = useState(null);

  useEffect(() => {
    fetch('/api/amendments')
      .then((res) => res.json())
      .then((data) => setAmendments(data));
  }, []);

  const counts = { simple: 0, special: 0, 'special+states': 0 };
  amendments.forEach((a) => counts[a.ratification]++);

  return (
    <>
      <section id="process" className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">05 · HOW AMENDMENTS HAPPEN</p>
            <h2>Three routes, one Article 368.</h2>
          </div>
          <p>Amending the Constitution isn't one uniform process...</p>
        </div>

        <section className="stats-strip" style={{ marginBottom: '60px', border: '1px solid var(--line)' }}>
          <div><strong>{counts.simple}</strong><span>Simple majority</span></div>
          <div><strong>{counts.special}</strong><span>Special majority only</span></div>
          <div><strong>{counts['special+states']}</strong><span>+ Ratified by States</span></div>
          <div><strong>{amendments.length}</strong><span>Total amendments</span></div>
        </section>

        <div className="amendment-grid" style={{ marginBottom: '90px' }}>
          {amendmentRoutes.map((r) => {
            const count = amendments.filter((a) => a.ratification === r.key).length;
            return (
              <article key={r.key} className="amendment-card" onClick={() => setSelectedRoute({ ...r, count })}>
                <span className="impact-pill">{r.subtitle}</span>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <span className="timeline-tag">{count} amendments this way</span>
                <span className="eyebrow" style={{ display: 'block', marginTop: '10px' }}>See examples →</span>
              </article>
            );
          })}
        </div>

        <div className="section-heading" style={{ marginBottom: '35px' }}>
          <div>
            <p className="eyebrow">THE BASIC STRUCTURE DOCTRINE</p>
            <h2>When the courts drew a line.</h2>
          </div>
          <p>Parliament's amending power is broad, but not absolute...</p>
        </div>

        <div className="timeline-list">
          {amendmentDoctrines.map((d, i) => (
            <article key={i} className="timeline-item">
              <div className="timeline-year">{d.year}</div>
              <div className="timeline-title">{d.case}</div>
              <div className="timeline-desc">{d.holding}</div>
              <span className="timeline-tag">Judiciary</span>
              <br />
              <button className="filter-btn" style={{ marginTop: '12px' }} onClick={() => setSelectedDoctrine(d)}>
                Why it mattered →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Route Modal */}
      <Modal isOpen={!!selectedRoute} onClose={() => setSelectedRoute(null)}>
        {selectedRoute && (
          <>
            <p className="eyebrow">{selectedRoute.subtitle}</p>
            <h2>{selectedRoute.title}</h2>
            <p>{selectedRoute.desc}</p>
            <p style={{ fontSize: '13px', marginTop: '14px' }}><strong>For example:</strong> {selectedRoute.example}</p>
            <p style={{ marginTop: '22px', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)' }}>
              {selectedRoute.count} amendments took this route
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
              {amendments.filter((a) => a.ratification === selectedRoute.key).map((a) => (
                <span key={a.n} className="timeline-tag">{a.n}{ordinal(a.n)} · {a.y}</span>
              ))}
            </div>
          </>
        )}
      </Modal>

      {/* Doctrine Modal */}
      <Modal isOpen={!!selectedDoctrine} onClose={() => setSelectedDoctrine(null)}>
        {selectedDoctrine && (
          <>
            <p className="eyebrow">{selectedDoctrine.year} · SUPREME COURT</p>
            <h2>{selectedDoctrine.case}</h2>
            <p><strong>Holding:</strong> {selectedDoctrine.holding}</p>
            <p style={{ marginTop: '14px' }}><strong>Significance:</strong> {selectedDoctrine.significance}</p>
          </>
        )}
      </Modal>
    </>
  );
}