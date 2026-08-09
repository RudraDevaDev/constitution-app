import { useState, useEffect } from 'react';
import Modal from '../components/Modal';

const ratificationLabel = {
  simple: 'Simple majority',
  special: 'Special majority',
  'special+states': 'Special majority + States',
};

const labels = {
  citizens: 'Citizens',
  states: 'States',
  centre: 'Union',
  judiciary: 'Judiciary',
  local: 'Local government',
};

function ordinal(n) {
  if (n % 100 >= 11 && n % 100 <= 13) return 'th';
  return { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th';
}

export default function Amendments() {
  const [amendments, setAmendments] = useState([]);
  const [powerData, setPowerData] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [impactFilter, setImpactFilter] = useState('all');
  const [selectedAmendment, setSelectedAmendment] = useState(null);

  useEffect(() => {
    // Fetch amendments and power data from our serverless Node.js backend
    Promise.all([
      fetch('/api/amendments').then((r) => r.json()),
      fetch('/api/power').then((r) => r.json()),
    ]).then(([amendmentsRes, powerRes]) => {
      setAmendments(amendmentsRes);
      setPowerData(powerRes);
    }).catch((err) => console.error('Error loading data:', err));
  }, []);

  const filteredAmendments = amendments.filter((x) => {
    const text = `${x.n} ${x.y} ${x.title} ${x.pill} ${x.desc} ${x.pm}`.toLowerCase();
    const matchesQuery = text.includes(searchQuery.toLowerCase().trim());
    const matchesImpact = impactFilter === 'all' || x.impact === impactFilter;
    return matchesQuery && matchesImpact;
  });

  const selectedPower = selectedAmendment
    ? powerData[selectedAmendment.y] || powerData[2026]
    : null;

  return (
    <>
      <section id="amendments" className="section section-alt">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 · AMENDMENT EXPLORER</p>
            <h2>Change, one amendment at a time.</h2>
          </div>
          <p>
            Search and filter all 106 constitutional amendments — with the Prime Minister in office, the ratification route taken, and their broad institutional effect.
          </p>
        </div>

        <div className="amendment-toolbar">
          <input
            id="amendmentSearch"
            className="large-input"
            type="search"
            placeholder="Search by amendment, year or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            id="impactFilter"
            className="select-input"
            value={impactFilter}
            onChange={(e) => setImpactFilter(e.target.value)}
          >
            <option value="all">All impacts</option>
            <option value="citizens">Citizen rights</option>
            <option value="states">State power</option>
            <option value="centre">Union power</option>
            <option value="judiciary">Judiciary</option>
            <option value="local">Local government</option>
            <option value="parliament">Parliamentary process</option>
          </select>
        </div>

        <div className="amendment-grid">
          {filteredAmendments.length > 0 ? (
            filteredAmendments.map((x) => (
              <article
                key={x.n}
                className="amendment-card"
                onClick={() => setSelectedAmendment(x)}
              >
                <div className="amendment-number">
                  {x.n}
                  <span className="amendment-year">th · {x.y}</span>
                </div>
                <h3>{x.title}</h3>
                <span className="impact-pill">{x.pill}</span>
                <p>{x.desc}</p>
                <span className="timeline-tag">
                  {ratificationLabel[x.ratification]}
                </span>
                <span className="eyebrow" style={{ display: 'block', marginTop: '10px' }}>
                  Explore →
                </span>
              </article>
            ))
          ) : (
            <p style={{ color: 'var(--muted)' }}>No amendments found.</p>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      <Modal
        isOpen={!!selectedAmendment}
        onClose={() => setSelectedAmendment(null)}
      >
        {selectedAmendment && selectedPower && (
          <>
            <p className="eyebrow">CONSTITUTIONAL AMENDMENT · {selectedAmendment.y}</p>
            <h2>
              {selectedAmendment.n}
              {ordinal(selectedAmendment.n)} Amendment
            </h2>
            <h3>{selectedAmendment.title}</h3>
            <p>{selectedAmendment.details}</p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', margin: '16px 0' }}>
              <span className="impact-pill">Prime Minister: {selectedAmendment.pm}</span>
              <span className="impact-pill">
                {ratificationLabel[selectedAmendment.ratification]}
              </span>
            </div>
            <div className="modal-impact">
              {Object.keys(labels).map((k) => (
                <div key={k}>
                  <strong>{selectedPower[k]}</strong>
                  {labels[k]}
                </div>
              ))}
            </div>
            <p style={{ marginTop: '20px', fontSize: '12px' }}>
              Illustrative power-index values only. They are not legal or empirical measurements.
            </p>
          </>
        )}
      </Modal>
    </>
  );
}