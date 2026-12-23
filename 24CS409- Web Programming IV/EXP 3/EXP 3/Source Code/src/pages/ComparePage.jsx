import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { subscribeToRates } from '../services/socket';

export const rupees = (n) => `₹${Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

export default function ComparePage() {
  const [purity, setPurity] = useState('22K');
  const [grams, setGrams] = useState('10');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    try {
      const { data } = await api.get('/compare', { params: { purity, grams } });
      setResult(data);
      setError('');
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  }, [purity, grams]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => subscribeToRates((u) => {
    setNotice(`Live update: ${u.store} ${u.purity} is now ${rupees(u.pricePerGram)} per gram`);
    load();
  }), [load]);

  return (
    <section>
      <h1>Compare gold prices</h1>
      <p className="muted">Demo stores and rates. Totals are estimates including making charges and 3% GST.</p>
      {notice && <div className="banner">{notice}</div>}
      <div className="card row">
        <label className="field"><span>Purity</span>
          <select value={purity} onChange={(e) => setPurity(e.target.value)}>
            <option>24K</option><option>22K</option><option>18K</option>
          </select>
        </label>
        <label className="field"><span>Weight (grams)</span>
          <input type="number" min="0.1" step="0.1" value={grams} onChange={(e) => setGrams(e.target.value)} />
        </label>
      </div>
      {error && <div className="banner danger">{error}</div>}
      {result && (
        <div className="card">
          {result.data.length === 0 ? <p>No rates yet.</p> : (
            <>
              <h3>Best price: {result.data[0].store} at {rupees(result.data[0].total)} (saves {rupees(result.savings)})</h3>
              <table>
                <thead><tr><th>Store</th><th>City</th><th>Rate/g</th><th>Making</th><th>Making charge</th><th>GST</th><th>Total</th></tr></thead>
                <tbody>
                  {result.data.map((r, i) => (
                    <tr key={r.store} className={i === 0 ? 'best' : ''}>
                      <td>{r.store}</td><td>{r.city}</td><td>{rupees(r.pricePerGram)}</td><td>{r.makingChargePercent}%</td>
                      <td>{rupees(r.makingCharge)}</td><td>{rupees(r.gst)}</td><td><b>{rupees(r.total)}</b></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      )}
    </section>
  );
}
