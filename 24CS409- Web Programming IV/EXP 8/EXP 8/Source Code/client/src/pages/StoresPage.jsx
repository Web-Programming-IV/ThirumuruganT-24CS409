import { useEffect, useState } from 'react';
import api from '../services/api';

export default function StoresPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [order, setOrder] = useState('asc');
  const [result, setResult] = useState({ data: [], total: 0, totalPages: 1 });
  const [error, setError] = useState('');

  useEffect(() => {
    let current = true;
    api.get('/analytics/stores', { params: { search, page, order } })
      .then((res) => current && setResult(res.data))
      .catch((err) => current && setError(err.message));
    return () => { current = false; };
  }, [search, page, order]);

  return (
    <section>
      <h1>Stores</h1>
      {error && <div className="banner danger">{error}</div>}
      <div className="card row">
        <input placeholder="Search by name or city" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <button type="button" onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')}>Sort {order === 'asc' ? 'A-Z' : 'Z-A'}</button>
      </div>
      <div className="card">
        <table>
          <thead><tr><th>Store</th><th>City</th></tr></thead>
          <tbody>{result.data.map((s) => <tr key={s._id}><td>{s.name}</td><td>{s.city}</td></tr>)}</tbody>
        </table>
        <div className="row">
          <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {result.totalPages} ({result.total} stores)</span>
          <button type="button" disabled={page >= result.totalPages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      </div>
    </section>
  );
}
