
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useApp } from '../context/AppContext';
import { loginAPI } from '../services/auth';

import AuthLayout from '../components/AuthLayout';
import '../styles/forms.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useApp();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await loginAPI({
        email,
        password,
      });

      login(result.accessToken, result.user);

      if (result.user.role === 'EMPLOYER') {
        navigate('/employer');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Login gagal.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Selamat datang kembali"
      description="Login ke akun CareerConnect kamu."
    >
      <form className="form-stack" onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password"
          />
        </label>

        <Link to="/forgot-password" className="right-link">
          Lupa password?
        </Link>

        {error && (
          <p role="alert" style={{ color: '#dc2626' }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn primary full"
          disabled={loading}
        >
          {loading ? 'Memproses...' : 'Login'}
        </button>
      </form>

      <p className="auth-switch">
        Belum punya akun? <Link to="/register">Daftar sekarang</Link>
      </p>
    </AuthLayout>
  );
}
