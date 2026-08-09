import { useState, useEffect } from 'react';

const labels = {
  citizens: 'Citizens',
  states: 'States',
  centre: 'Union',
  judiciary: 'Judiciary',
  local: 'Local government',
};

const years = [1950, 1976, 1978, 1993, 2002, 2016, 2026];

export default function Compare() {
  const [powerData, setPowerData] = useState(null);
  const [fromYear, setFromYear] = useState(1950);
  const [toYear, setToYear] = useState(2026);

  useEffect(() => {
    fetch('/api/power')
      .then((res) => res.json())
      .then((data) => setPowerData(data))
      .catch((err) => console.error('Error fetching power data:', err));
  }, []);

  const A = powerData ? powerData[fromYear] : null;
  const B = powerData ? powerData[toYear] : null;

  return (
    <section id="compare" className="section section-dark">
      <div className="section-heading">
        <div>
          <p className="eyebrow">04 · THEN & NOW</p>
          <h2>Compare two moments.</h2>
        </div>
        <p>Choose two years to see an illustrative snapshot of how the constitutional balance has changed.</p>
      </div>

      <div className="compare-controls">
        <label>
          FROM{' '}
          <select value={fromYear} onChange={(e) => setFromYear(Number(e.target.value))}>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
        <span className="compare-arrow">→</span>
        <label>
          TO{' '}
          <select value={toYear} onChange={(e) => setToYear(Number(e.target.value))}>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
      </div>

      <div className="comparison">
        {A && B && Object.keys(labels).map((k) => {
          const d = B[k] - A[k];
          const cls = d > 0 ? 'up' : d < 0 ? 'down' : 'same';
          const sign = d > 0 ? '+' : '';
          return (
            <div className="compare-card" key={k}>
              <span>{labels[k]}</span>
              <strong>{B[k]}</strong>
              <div className={`delta ${cls}`}>
                {sign}{d} vs {fromYear}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}