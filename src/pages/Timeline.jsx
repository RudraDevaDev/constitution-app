import { useState, useEffect } from 'react';
import Modal from '../components/Modal';

export default function Timeline() {
  const [timelineData, setTimelineData] = useState([]);
  const [activeDecade, setActiveDecade] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    fetch('/api/timeline')
      .then((res) => res.json())
      .then((data) => setTimelineData(data))
      .catch((err) => console.error('Error fetching timeline:', err));
  }, []);

  const filteredEvents = timelineData.filter((x) => {
    const matchesDecade =
      activeDecade === 'all' || Math.floor(x.year / 10) * 10 === Number(activeDecade);
    const text = `${x.year} ${x.title} ${x.tag} ${x.desc}`.toLowerCase();
    const matchesSearch = text.includes(searchQuery.toLowerCase().trim());
    return matchesDecade && matchesSearch;
  });

  const decades = ['all', '1950', '1960', '1970', '1980', '1990', '2000', '2010', '2020'];

  return (
    <>
      <section id="timeline" className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 · THE JOURNEY</p>
            <h2>A timeline of change</h2>
          </div>
          <p>
            Constitutional evolution is not a straight line. Amendments, elections, crises and landmark judgments have continually reshaped the balance of power.
          </p>
        </div>

        <div className="timeline-controls">
          <div className="decades" id="decadeFilters">
            {decades.map((decade) => (
              <button
                key={decade}
                className={`filter-btn ${activeDecade === decade ? 'active' : ''}`}
                onClick={() => setActiveDecade(decade)}
              >
                {decade === 'all' ? 'All' : `${decade}s`}
              </button>
            ))}
          </div>
          <div className="timeline-search">
            <input
              id="timelineSearch"
              type="search"
              placeholder="Search timeline..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="timeline-list">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((x) => (
              <article key={x.year + x.title} className="timeline-item">
                <div className="timeline-year">{x.year}</div>
                <div className="timeline-title">{x.title}</div>
                <div className="timeline-desc">{x.desc}</div>
                <span className="timeline-tag">{x.tag}</span>
                <br />
                <button
                  className="filter-btn"
                  style={{ marginTop: '12px' }}
                  onClick={() => setSelectedEvent(x)}
                >
                  Read context →
                </button>
              </article>
            ))
          ) : (
            <p style={{ paddingLeft: '50px', color: 'var(--muted)' }}>No events found.</p>
          )}
        </div>
      </section>

      <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
        {selectedEvent && (
          <>
            <p className="eyebrow">
              {selectedEvent.year} · {selectedEvent.tag}
            </p>
            <h2>{selectedEvent.title}</h2>
            <p>{selectedEvent.details}</p>
            <div className="impact-pill">{selectedEvent.impact.toUpperCase()}</div>
          </>
        )}
      </Modal>
    </>
  );
}