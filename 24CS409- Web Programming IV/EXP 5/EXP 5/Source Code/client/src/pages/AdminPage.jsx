import { useEffect, useState } from 'react';
import Field from '../components/Field';
import api from '../services/api';
import { validateRate } from '../utils/validators';

const emptyRate = { store: '', purity: '22K', pricePerGram: '', makingChargePercent: '' };

export default function AdminPage() {
  const [stores, setStores] = useState([]);
  const [rate, setRate] = useState(emptyRate);
  const [store, setStore] = useState({ name: '', city: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const set = (key) => (e) => setRate({ ...rate, [key]: e.target.value });

  const load = () => api.get('/stores').then((res) => setStores(res.data.data)).catch((err) => setMessage({ error: true, text: err.message }));
  useEffect(() => { load(); }, []);

  const run = async (action, text) => {
    try {
      await action();
      setMessage({ text });
      load();
    } catch (err) { setMessage({ error: true, text: err.message }); }
  };

  const saveRate = (e) => {
    e.preventDefault();
    const found = validateRate(rate);
    setErrors(found);
    if (!Object.keys(found).length) run(() => api.put('/rates', rate), 'Rate saved.');
  };

  const addStore = (e) => {
    e.preventDefault();
    run(async () => { await api.post('/stores', store); setStore({ name: '', city: '' }); }, 'Store added.');
  };

  return (
    <section>
      <h1>Admin</h1>
      {message && <div className={`banner ${message.error ? 'danger' : ''}`}>{message.text}</div>}
      <form className="card" onSubmit={saveRate} noValidate>
        <h3>Update rate</h3>
        <label className="field"><span>Store</span>
          <select value={rate.store} onChange={set('store')}>
            <option value="">Select</option>
            {stores.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
          </select>
          {errors.store && <small className="error">{errors.store}</small>}
        </label>
        <label className="field"><span>Purity</span>
          <select value={rate.purity} onChange={set('purity')}><option>24K</option><option>22K</option><option>18K</option></select>
        </label>
        <Field label="Price per gram" type="number" value={rate.pricePerGram} onChange={set('pricePerGram')} error={errors.pricePerGram} />
        <Field label="Making charge %" type="number" value={rate.makingChargePercent} onChange={set('makingChargePercent')} error={errors.makingChargePercent} />
        <button type="submit">Save rate</button>
      </form>
      <form className="card" onSubmit={addStore}>
        <h3>Add store</h3>
        <Field label="Name" value={store.name} onChange={(e) => setStore({ ...store, name: e.target.value })} />
        <Field label="City" value={store.city} onChange={(e) => setStore({ ...store, city: e.target.value })} />
        <button type="submit">Add store</button>
      </form>
      <div className="card">
        <h3>Stores in the database</h3>
        <table>
          <thead><tr><th>Name</th><th>City</th><th /></tr></thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s._id}><td>{s.name}</td><td>{s.city}</td>
                <td><button type="button" onClick={() => window.confirm(`Delete ${s.name}?`) && run(() => api.delete(`/stores/${s._id}`), 'Store deleted.')}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
