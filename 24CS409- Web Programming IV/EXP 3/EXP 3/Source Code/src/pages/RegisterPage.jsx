import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { validateRegister } from '../utils/validators';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const found = validateRegister(form);
    setErrors(found);
    setError('');
    if (Object.keys(found).length) return;
    try {
      await register(form);
      navigate('/');
    } catch (err) { setError(err.message); }
  };

  return (
    <form className="card narrow" onSubmit={submit} noValidate>
      <h1>Create account</h1>
      {error && <div className="banner danger">{error}</div>}
      <Field label="Name" value={form.name} onChange={set('name')} error={errors.name} />
      <Field label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} />
      <Field label="Password" type="password" value={form.password} onChange={set('password')} error={errors.password} />
      <button type="submit">Register</button>
    </form>
  );
}
