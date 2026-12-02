import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) return <Navigate to={from} replace />;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (login(email, password)) navigate(from, { replace: true });
    else setError('Incorrect email or password.');
  };

  return (
    <div className="login">
      <form className="form card" onSubmit={submit}>
        <h1>Staffroom</h1>
        <p className="muted">Demo login: admin@company.com / admin123</p>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button className="btn">Sign in</button>
      </form>
    </div>
  );
}
