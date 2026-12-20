import { useState } from 'react';
import { Alert, Button, CircularProgress, TextField } from '@mui/material';
import { ArrowForwardRounded, AutoAwesome } from '@mui/icons-material';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api, errorMessage } from '../services/api';

export default function Login() {
  const { user, signIn } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  if (user) return <Navigate to="/feed" replace />;
  const submit = async (event) => { event.preventDefault(); setLoading(true); setError(''); try { const { data } = await api.post('/auth/login', form); signIn(data); navigate(location.state?.from || '/feed', { replace: true }); } catch (requestError) { setError(errorMessage(requestError)); } finally { setLoading(false); } };
  return <main className="auth-page"><section className="auth-welcome"><div className="welcome-content"><span className="welcome-kicker"><AutoAwesome /> A place for the everyday</span><h1>Good things<br />happen when<br /><em>we gather.</em></h1><p>Share what’s on your mind, celebrate the little things, and catch up with your people.</p><div className="welcome-orbit orbit-one" /><div className="welcome-orbit orbit-two" /></div><span className="welcome-foot">A community, one moment at a time.</span></section><section className="auth-side"><div className="auth-card"><div className="auth-mobile-brand"><AutoAwesome /> gather<span>.</span></div><span className="auth-overline">WELCOME BACK</span><h2>Nice to see you.</h2><p className="auth-subtitle">Pick up where your community left off.</p>{error && <Alert severity="error" className="auth-alert">{error}</Alert>}<form onSubmit={submit} className="auth-form"><TextField label="Email address" type="email" autoComplete="email" required fullWidth value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /><TextField label="Password" type="password" autoComplete="current-password" required fullWidth value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /><Button type="submit" variant="contained" size="large" disableElevation disabled={loading} endIcon={loading ? <CircularProgress size={18} color="inherit" /> : <ArrowForwardRounded />} fullWidth>Sign in</Button></form><div className="auth-switch">New around here? <Link to="/signup">Create an account</Link></div><div className="auth-legal">By signing in, you’re joining a friendly space. Be kind, be you.</div></div></section></main>;
}
