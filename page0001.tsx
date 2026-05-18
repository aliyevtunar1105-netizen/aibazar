'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { Navbar } from '@/components/Navbar';
import { GoogleIcon } from '@/components/GoogleIcon';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? 'Qeydiyyat zamanı xəta baş verdi');
        setLoading(false);
        return;
      }

      setSuccess('Hesab yaradıldı. Daxil olunur...');

      // auto-login
      const login = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      setLoading(false);

      if (login?.ok) {
        router.push('/dashboard');
        router.refresh();
      } else {
        router.push('/login');
      }
    } catch (err) {
      setLoading(false);
      setError('Şəbəkə xətası — yenidən cəhd et');
    }
  };

  return (
    <>
      <Navbar />
      <div className="auth-shell">
        <div className="auth-card glass">
          <h1>
            Hesab <span className="gradient-text-2">yarat.</span>
          </h1>
          <p className="auth-sub">30 saniyədə qeydiyyatdan keç. Heç bir kart tələb olunmur.</p>

          <button
            className="btn-google"
            onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
            type="button"
          >
            <GoogleIcon />
            Google ilə qeydiyyat
          </button>

          <div className="auth-divider">VƏ YA</div>

          <form className="auth-form" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="name">Ad Soyad</label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Adınız"
              />
            </div>
            <div className="field">
              <label htmlFor="email">E-poçt</label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="siz@misal.az"
              />
            </div>
            <div className="field">
              <label htmlFor="password">Şifrə (ən azı 6 simvol)</label>
              <input
                id="password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {error && <div className="auth-error">{error}</div>}
            {success && <div className="auth-success">{success}</div>}

            <button type="submit" className="btn-primary full" disabled={loading}>
              {loading ? 'Yaradılır...' : 'Qeydiyyatdan keç →'}
            </button>
          </form>

          <p className="auth-foot">
            Artıq hesabın var? <Link href="/login">Daxil ol</Link>
          </p>
        </div>
      </div>
    </>
  );
}
