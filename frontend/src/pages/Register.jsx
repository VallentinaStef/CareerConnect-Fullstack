
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useApp } from '../context/AppContext';
import { registerAPI, loginAPI } from '../services/auth';

import AuthLayout from '../components/AuthLayout';
import '../styles/forms.css';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('JOB_SEEKER');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useApp();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await registerAPI({
        name,
        email,
        password,
        role,
      });

      // Setelah register berhasil, login otomatis
      const result = await loginAPI({
        email,
        password,
      });

      login(result.accessToken, result.user);

      navigate(
        result.user.role === 'EMPLOYER'
          ? '/employer'
          : '/dashboard'
      );
    } catch (err) {
      setError(err.message || 'Registrasi gagal.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Buat akun CareerConnect"
      description="Mulai langkah baru untuk kariermu."
    >
      <form className="form-stack" onSubmit={handleSubmit}>
        <label>
          Nama lengkap / perusahaan
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama kamu"
          />
        </label>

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
            minLength="6"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 6 karakter"
          />
        </label>

        <label>
          Daftar sebagai
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="JOB_SEEKER">Job Seeker</option>
            <option value="EMPLOYER">Employer / Perusahaan</option>
          </select>
        </label>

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
          {loading ? 'Mendaftarkan...' : 'Daftar'}
        </button>
      </form>

      <p className="auth-switch">
        Sudah punya akun? <Link to="/login">Login</Link>
      </p>
    </AuthLayout>
  );
}
