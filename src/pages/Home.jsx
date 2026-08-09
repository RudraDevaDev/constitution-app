import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [amendmentCount, setAmendmentCount] = useState(106);
  const yearsCount = new Date().getFullYear() - 1950;

  useEffect(() => {
    fetch('/api/amendments')
      .then((res) => res.json())
      .then((data) => setAmendmentCount(data.length))
      .catch((err) => console.error('Error fetching amendments:', err));
  }, []);

  return (
    <>
      <section id="home" className="hero section">
        <div className="hero-copy">
          <p className="eyebrow">THE REPUBLIC · A LIVING DOCUMENT</p>
          <h1>
            How India’s<br />
            <em>Constitution</em><br />
            has evolved.
          </h1>
          <p className="hero-text">
            Explore more than seven decades of constitutional change — and see how authority has moved between citizens, States, the Union and the judiciary.
          </p>
          <div className="hero-actions">
            <Link to="/timeline" className="btn btn-primary">
              Explore the timeline <span>→</span>
            </Link>
            <Link to="/power" className="btn btn-ghost">
              View power shifts
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="constitution-card">
            <div className="card-top">WE, THE PEOPLE OF INDIA</div>
            <div className="card-symbol">☼</div>
            <div className="card-title">
              CONSTITUTION<br />
              <span>OF INDIA</span>
            </div>
            <div className="card-date">26 NOVEMBER 1949 · 26 JANUARY 1950</div>
            <div className="card-lines"></div>
          </div>
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
        </div>
      </section>

      <section className="stats-strip">
        <div>
          <strong>{amendmentCount}</strong>
          <span>Constitutional amendments</span>
        </div>
        <div>
          <strong>1950</strong>
          <span>Constitution came into force</span>
        </div>
        <div>
          <strong>25</strong>
          <span>Parts in the Constitution*</span>
        </div>
        <div>
          <strong>{yearsCount}</strong>
          <span>Years of the Republic</span>
        </div>
      </section>

      <section className="section cta-section">
        <div className="cta-box">
          <div>
            <p className="eyebrow">A LIVING CONSTITUTION</p>
            <h2>Read the story behind the text.</h2>
            <p>
              From the First Amendment to the 106th Amendment, constitutional change reflects India's changing institutions, society and political life.
            </p>
          </div>
          <Link to="/timeline" className="btn btn-primary">
            Start exploring →
          </Link>
        </div>
      </section>
    </>
  );
}