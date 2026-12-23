import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { validateLogin } from '../utils/validators';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const found = validateLogin(form);
    setErrors(found);
    setError('');
    if (Object.keys(found).length) return;
    try {
      const user = await login(form);
      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (err) { setError(err.message); }
  };

  return (
    <form className="card narrow" onSubmit={submit} noValidate>
      <h1>Login</h1>
      {error && <div className="banner danger">{error}</div>}
      <Field label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} />
      <Field label="Password" type="password" value={form.password} onChange={set('password')} error={errors.password} />
      <button type="submit">Sign in</button>
    </form>
  );
}
