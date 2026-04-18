'use client';

import { useState } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { Shield, User, X, AlertCircle, Loader2, UserPlus, LogIn } from 'lucide-react';

interface MilitaryLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthMode = 'login' | 'register';

export default function MilitaryLoginModal({ isOpen, onClose }: MilitaryLoginModalProps) {
  const { login, register } = useProgress();
  const [mode, setMode] = useState<AuthMode>('login');
  const [serviceNumber, setServiceNumber] = useState('');
  const [nrcNumber, setNrcNumber] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!serviceNumber.trim()) {
      setError('Service number is required');
      return;
    }

    if (!nrcNumber.trim()) {
      setError('NRC number is required');
      return;
    }

    if (mode === 'register' && !name.trim()) {
      setError('Full name is required for registration');
      return;
    }

    setIsLoading(true);

    try {
      let result;

      if (mode === 'register') {
        result = await register(serviceNumber, nrcNumber, name);
      } else {
        result = await login(serviceNumber, nrcNumber);
      }

      if (result.success) {
        onClose();
      } else {
        setError(result.error || (mode === 'register' ? 'Registration failed' : 'Login failed'));
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setError(null);
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-[var(--color-background)] rounded-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-[var(--color-primary)] p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
            <Shield size={32} className="text-white" />
          </div>
          <h2 className="text-xl font-bold text-white">
            {mode === 'login' ? 'Military Personnel Login' : 'Register New Personnel'}
          </h2>
          <p className="text-white/80 text-sm mt-1">ZDF Academy Training System</p>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/80 hover:text-white"
        >
          <X size={24} />
        </button>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-[var(--color-error)]/10 border border-[var(--color-error)]/30 rounded-lg text-[var(--color-error)]">
              <AlertCircle size={18} />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {mode === 'register' && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[var(--color-text-primary)]">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder=""
                className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)]"
                autoFocus
              />
              <p className="text-xs text-[var(--color-text-muted)]">
                This name will be displayed on your profile
              </p>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-medium text-[var(--color-text-primary)]">
              Service Number
            </label>
            <input
              type="password"
              value={serviceNumber}
              onChange={(e) => setServiceNumber(e.target.value.toUpperCase())}
              placeholder=""
              className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] uppercase"
              autoFocus={mode === 'login'}
              autoComplete="off"
            />
            <p className="text-xs text-[var(--color-text-muted)]">
              Enter your military service number
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-[var(--color-text-primary)]">
              NRC Number
            </label>
            <input
              type="password"
              value={nrcNumber}
              onChange={(e) => setNrcNumber(e.target.value.toUpperCase())}
              placeholder=""
              className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] uppercase"
              autoComplete="off"
            />
            <p className="text-xs text-[var(--color-text-muted)]">
              Enter your National Registration Card number
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn btn-accent py-4 text-lg flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                {mode === 'register' ? 'Registering...' : 'Verifying...'}
              </>
            ) : (
              <>
                {mode === 'register' ? <UserPlus size={20} /> : <Shield size={20} />}
                {mode === 'register' ? 'Register' : 'Verify & Login'}
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="h-px bg-[rgba(139,148,158,0.2)] flex-1" />
            <span className="text-xs text-[var(--color-text-muted)] px-2">OR</span>
            <div className="h-px bg-[rgba(139,148,158,0.2)] flex-1" />
          </div>

          <button
            type="button"
            onClick={switchMode}
            className="w-full btn btn-secondary py-3 flex items-center justify-center gap-2"
          >
            {mode === 'login' ? (
              <>
                <UserPlus size={18} />
                Register New Account
              </>
            ) : (
              <>
                <LogIn size={18} />
                Login Existing Account
              </>
            )}
          </button>

          {mode === 'login' && (
            <div className="text-center text-xs text-[var(--color-text-muted)]">
              <p>Demo credentials: ZDF-001 / NRC-001</p>
            </div>
          )}
        </form>

        {/* Footer info */}
        <div className="px-6 py-4 bg-[var(--color-surface)] border-t border-[rgba(139,148,158,0.1)]">
          <p className="text-xs text-[var(--color-text-muted)] text-center">
            Contact your unit administrator if you have forgotten your credentials.
          </p>
        </div>
      </div>
    </div>
  );
}
