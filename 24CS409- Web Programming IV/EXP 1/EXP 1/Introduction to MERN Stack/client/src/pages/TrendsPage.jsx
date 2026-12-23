import { useEffect, useState } from 'react';
import api from '../services/api';
import { rupees } from './ComparePage';

export default function TrendsPage() {
  const [summary, setSummary] = useState([]);
  const [trend, setTrend] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/analytics/summary'), api.get('/analytics/trend', { params: { purity: '22K' } })])
      .then(([s, t]) => { setSummary(s.data.data); setTrend(t.data.data); })
      .catch((err) => setError(err.message));
  }, []);

  const max = Math.max(...trend.map((t) => t.avg), 1);
  const min = Math.min(...trend.map((t) => t.avg), max);
  const width = (v) => 30 + ((v - min) / (max - min || 1)) * 70;

  return (
    <section>
      <h1>Price trends</h1>
      {error && <div className="banner danger">{error}</div>}
      <div className="card">
        <table>
          <thead><tr><th>Purity</th><th>Stores</th><th>Lowest/g</th><th>Highest/g</th><th>Average/g</th></tr></thead>
          <tbody>{summary.map((s) => <tr key={s.purity}><td>{s.purity}</td><td>{s.stores}</td><td>{rupees(s.min)}</td><td>{rupees(s.max)}</td><td>{rupees(s.avg)}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="card">
        <h3>22K average of recorded rates by day</h3>
        <p className="muted">Bar lengths are scaled between the lowest and highest day.</p>
        {trend.map((t) => (
          <div className="row" key={t.date}>
            <span className="date">{t.date}</span>
            <div className="track"><div className="bar" style={{ width: `${width(t.avg)}%` }} /></div>
            <span>{rupees(t.avg)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
