import { useState, useEffect } from 'react';

const labels = {
  citizens: 'Citizens',
  states: 'States',
  centre: 'Union',
  judiciary: 'Judiciary',
  local: 'Local government',
};

export default function PowerShift() {
  const [powerData, setPowerData] = useState(null);
  const [selectedYear, setSelectedYear] = useState(2026);

  useEffect(() => {
    fetch('/api/power')
      .then((res) => res.json())
      .then((data) => setPowerData(data))
      .catch((err) => console.error('Error loading power data:', err));
  }, []);

  const currentValues = powerData ? powerData[selectedYear] : null;

  return (
    <section id="power" className="section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">03 · POWER SHIFT</p>
          <h2>Who gained influence?</h2>
        </div>
        <p>
          This is an educational visualization, not a legal measurement. The scores are illustrative and designed to make broad constitutional trends easier to explore.
        </p>
      </div>

      <div className="power-layout">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <span className="mini-label">ILLUSTRATIVE INDEX</span>
              <h3>Balance of constitutional power</h3>
            </div>
            <select
              id="chartYear"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
            >
              {[1950, 1976, 1978, 1993, 2002, 2016, 2026].map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          
          <div className="power-bars">
            {currentValues && Object.entries(currentValues).map(([key, val]) => (
              <div className="power-row" key={key}>
                <span>{labels[key]}</span>
                <div className="bar-track">
                  <div className={`bar-fill ${key}`} style={{ width: `${val}%` }}></div>
                </div>
                <strong>{val}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="legend-card">
          <span className="mini-label">HOW TO READ THIS</span>
          <h3>Power is distributed, not simply increased.</h3>
          <p>
            An amendment can strengthen one institution while simultaneously changing the room available to another. Use the timeline and amendment cards to see the events behind each shift.
          </p>
          <div className="power-legend">
            <span><i className="dot citizens"></i>Citizens</span>
            <span><i className="dot states"></i>States</span>
            <span><i className="dot centre"></i>Union</span>
            <span><i className="dot judiciary"></i>Judiciary</span>
            <span><i className="dot local"></i>Local</span>
          </div>
        </div>
      </div>
    </section>
  );
}