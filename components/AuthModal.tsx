'use client';

import { useState } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { X, Cloud, CloudOff, Loader2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { login, register, user } = useProgress();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [serviceNumber, setServiceNumber] = useState('');
  const [nrcNumber, setNrcNumber] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        const result = await login(serviceNumber, nrcNumber);
        if (!result.success) {
          setError(result.error || 'Login failed');
        } else {
          onClose();
        }
      } else {
        const result = await register(serviceNumber, nrcNumber, name);
        if (!result.success) {
          setError(result.error || 'Registration failed');
        } else {
          onClose();
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md card p-6 animate-fade-in-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <CloudOff size={20} className="text-[var(--color-warning)]" />
            Military Authentication
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
              mode === 'login'
                ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
              mode === 'register'
                ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm text-[var(--color-text-secondary)] mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg py-2.5 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)]"
                placeholder="Your full name"
              />
            </div>
          )}

          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-1">
              Service Number
            </label>
            <input
              type="password"
              value={serviceNumber}
              onChange={(e) => setServiceNumber(e.target.value)}
              required
              autoComplete="off"
              className="w-full bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg py-2.5 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)]"
              placeholder="e.g. ZDF-001"
            />
          </div>

          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-1">
              NRC Number
            </label>
            <input
              type="password"
              value={nrcNumber}
              onChange={(e) => setNrcNumber(e.target.value)}
              required
              autoComplete="off"
              className="w-full bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg py-2.5 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)]"
              placeholder="e.g. 1234567890123"
            />
          </div>

          {error && (
            <p className="text-sm text-[var(--color-error)]">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full gap-2"
          >
            {loading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : null}
            {mode === 'login' ? 'Authenticate' : 'Register'}
          </button>
        </form>

        <p className="mt-4 text-xs text-center text-[var(--color-text-muted)]">
          Use your military service number and NRC for authentication.
        </p>
      </div>
    </div>
  );
}