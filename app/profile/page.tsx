'use client';

import { useState, useEffect } from 'react';
import { useProgress, TRAINING_LEVELS } from '@/context/ProgressContext';
import MilitaryLoginModal from '@/components/MilitaryLoginModal';
import TrustMeter from '@/components/TrustMeter';
import { getSettings, saveSettings, applyFontSize, applyTheme } from '@/lib/settings';
import {
  Settings,
  User,
  Shield,
  RotateCcw,
  Moon,
  Sun,
  Type,
  Check,
  Cloud,
  CloudOff,
  Loader2,
  RefreshCw,
  LogOut,
  LogIn,
  Award,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const {
    user,
    displayInfo,
    currentLevelData,
    nextLevelData,
    progressToNextLevel,
    xpToNextLevel,
    isLoading,
    isSyncing,
    logout,
    resetProgress,
    syncNow,
  } = useProgress();

  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Load settings on mount
  useEffect(() => {
    const settings = getSettings();
    setFontSize(settings.fontSize);
    setTheme(settings.theme);
    setReducedMotion(settings.reducedMotion);
    setSoundEnabled(settings.soundEnabled ?? true);
  }, []);

  const handleFontSizeChange = (newSize: number) => {
    setFontSize(newSize);
    saveSettings({ fontSize: newSize });
    applyFontSize(newSize);
  };

  const handleThemeChange = (newTheme: 'dark' | 'light') => {
    setTheme(newTheme);
    saveSettings({ theme: newTheme });
    applyTheme(newTheme);
  };

  const handleReducedMotionChange = (enabled: boolean) => {
    setReducedMotion(enabled);
    saveSettings({ reducedMotion: enabled });
  };

  const handleSoundChange = (enabled: boolean) => {
    setSoundEnabled(enabled);
    saveSettings({ soundEnabled: enabled });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not logged in
  if (!user?.isVerified) {
    return (
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <div className="card p-8 text-center">
          <Shield size={64} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
            Military Personnel Login Required
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-6">
            Please log in with your service number and NRC to access your profile.
          </p>
          <button
            onClick={() => setShowAuthModal(true)}
            className="btn btn-accent py-3 px-6"
          >
            <LogIn size={18} className="mr-2" />
            Login
          </button>
        </div>
        <MilitaryLoginModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      </div>
    );
  }

  const handleSync = async () => {
    await syncNow();
  };

  const handleResetProgress = () => {
    resetProgress();
    setShowResetConfirm(false);
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Profile</h1>

      {/* Profile Card */}
      <section className="card p-5">
        <div className="flex items-center gap-4 mb-6">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
            style={{ backgroundColor: `${currentLevelData?.color}20` }}
          >
            {currentLevelData?.icon}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
              {user?.name}
            </h2>
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
              <Shield size={14} />
              <span>{displayInfo?.verifiedRank}</span>
              <span>•</span>
              <span>{user?.unit}</span>
            </div>
          </div>
          <button
            onClick={logout}
            className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-error)]"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>

        {/* Verified Badge */}
        <div className="flex items-center gap-2 p-3 bg-[var(--color-success)]/10 rounded-lg mb-4">
          <Check size={18} className="text-[var(--color-success)]" />
          <span className="text-sm text-[var(--color-success)]">
            Verified {user?.trainingRole === 'officer' ? 'Officer' : 'Enlisted'} Personnel
          </span>
        </div>

        {/* Service Details */}
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-[rgba(139,148,158,0.1)]">
            <span className="text-[var(--color-text-secondary)]">Service Number</span>
            <span className="text-[var(--color-text-primary)] font-mono">{user?.serviceNumber}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[rgba(139,148,158,0.1)]">
            <span className="text-[var(--color-text-secondary)]">NRC Number</span>
            <span className="text-[var(--color-text-primary)] font-mono">{user?.nrcNumber}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-[var(--color-text-secondary)]">Training Role</span>
            <span className="text-[var(--color-text-primary)]">
              {user?.trainingRole === 'officer' ? 'Officer Enabler' : 'Enlisted Specialist'}
            </span>
          </div>
        </div>
      </section>

      {/* Training Level Card */}
      <section className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
            <Award size={18} className="text-[var(--color-accent)]" />
            Training Level
          </h2>
          <Link href="/achievements" className="text-sm text-[var(--color-accent)]">
            View All <ChevronRight size={14} className="inline" />
          </Link>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
            style={{ backgroundColor: `${currentLevelData?.color}20` }}
          >
            {currentLevelData?.icon}
          </div>
          <div className="flex-1">
            <p className="text-xl font-bold text-[var(--color-text-primary)]">
              {currentLevelData?.name}
            </p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {currentLevelData?.description}
            </p>
          </div>
        </div>

        {/* Progress to next level */}
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--color-text-secondary)]">Progress to {nextLevelData?.name || 'Max'}</span>
            <span className="text-[var(--color-accent)]">{progressToNextLevel}%</span>
          </div>
          <div className="h-3 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${progressToNextLevel}%`,
                backgroundColor: currentLevelData?.color,
              }}
            />
          </div>
          {nextLevelData && (
            <p className="text-xs text-[var(--color-text-muted)] text-right">
              {xpToNextLevel} XP needed
            </p>
          )}
        </div>

        {/* XP Display */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-[var(--color-surface-elevated)] rounded-lg">
            <p className="text-2xl font-bold text-[var(--color-accent)]">{user?.xpTotal || 0}</p>
            <p className="text-xs text-[var(--color-text-muted)]">Total XP</p>
          </div>
          <div className="text-center p-3 bg-[var(--color-surface-elevated)] rounded-lg">
            <p className="text-2xl font-bold text-[var(--color-warning)]">{user?.xpStreak || 0}</p>
            <p className="text-xs text-[var(--color-text-muted)]">Day Streak</p>
          </div>
        </div>

        {/* Training Levels Timeline */}
        <div className="mt-6">
          <p className="text-sm font-medium text-[var(--color-text-primary)] mb-3">Training Path</p>
          <div className="flex items-center justify-between">
            {TRAINING_LEVELS.map((level, index) => {
              const isCurrentLevel = level.id === currentLevelData?.id;
              const isCompleted = (user?.xpTotal || 0) >= level.xpRequired;

              return (
                <div key={level.id} className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                      isCurrentLevel
                        ? 'ring-2 ring-offset-2 ring-offset-[var(--color-background)]'
                        : ''
                    }`}
                    style={{
                      backgroundColor: isCompleted ? level.color : 'var(--color-surface-elevated)',
                      color: isCompleted ? 'white' : 'var(--color-text-muted)',
                    }}
                  >
                    {isCompleted ? level.icon : index + 1}
                  </div>
                  <span className="text-xs mt-1 text-center" style={{
                    color: isCurrentLevel ? level.color : isCompleted ? 'var(--color-text-secondary)' : 'var(--color-text-muted)',
                    fontWeight: isCurrentLevel ? 600 : 400,
                  }}>
                    {level.abbr}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Meter */}
      <TrustMeter />

      {/* Accessibility Settings */}
      <section className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
          <Type size={18} className="text-[var(--color-accent)]" />
          Accessibility
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[var(--color-text-primary)]">Font Size</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Adjust text size</p>
            </div>
            <select
              value={fontSize}
              onChange={(e) => handleFontSizeChange(Number(e.target.value))}
              className="bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded px-3 py-2 text-[var(--color-text-primary)]"
            >
              <option value="75">75%</option>
              <option value="100">100%</option>
              <option value="125">125%</option>
              <option value="150">150%</option>
            </select>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="text-[var(--color-text-primary)]">Theme</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Dark mode (recommended)</p>
            </div>
            <div className="flex items-center gap-2">
              <Sun size={18} className={theme === 'light' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'} />
              <button
                onClick={() => handleThemeChange(theme === 'dark' ? 'light' : 'dark')}
                className="w-12 h-6 bg-[var(--color-primary)] rounded-full relative"
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${theme === 'dark' ? 'right-1' : 'left-1'}`} />
              </button>
              <Moon size={18} className={theme === 'dark' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'} />
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="text-[var(--color-text-primary)]">Reduced Motion</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Minimize animations</p>
            </div>
            <button
              onClick={() => handleReducedMotionChange(!reducedMotion)}
              className={`w-12 h-6 rounded-full relative transition-colors ${reducedMotion ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-surface-elevated)]'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${reducedMotion ? 'right-1' : 'left-1'}`} />
            </button>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="text-[var(--color-text-primary)]">Sound Effects</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Achievement & feedback sounds</p>
            </div>
            <button
              onClick={() => handleSoundChange(!soundEnabled)}
              className={`w-12 h-6 rounded-full relative transition-colors ${soundEnabled ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-surface-elevated)]'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${soundEnabled ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Reset Progress */}
      <section className="card p-5 border-[var(--color-error)]">
        <h2 className="font-semibold text-[var(--color-error)] mb-2">Danger Zone</h2>
        <p className="text-sm text-[var(--color-text-secondary)] mb-4">
          Reset all training progress. This action cannot be undone. Your verified military details will be preserved.
        </p>

        {showResetConfirm ? (
          <div className="flex gap-3">
            <button
              onClick={handleResetProgress}
              className="btn bg-[var(--color-error)] text-white"
            >
              Confirm Reset
            </button>
            <button
              onClick={() => setShowResetConfirm(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="btn bg-[var(--color-error)] text-white"
          >
            Reset Progress
          </button>
        )}
      </section>

      {/* App Info */}
      <section className="text-center py-4">
        <p className="text-xs text-[var(--color-text-muted)]">
          ZDF Academy v4.0
        </p>
        <p className="text-xs text-[var(--color-text-muted)]">
          Military Legal Training System
        </p>
      </section>
    </div>
  );
}
