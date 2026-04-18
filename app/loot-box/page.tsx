'use client';

import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';
import {
  LOOT_BOXES,
  openLootBox,
  canOpenFreeBox,
  getUserLootState,
  getLootHistory,
  RARITY_CONFIG,
  LootItem,
  LootHistory,
} from '@/lib/lootBoxes';
import {
  Gift,
  Shield,
  Zap,
  Trophy,
  Star,
  X,
  CheckCircle,
  Clock,
  History,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';

export default function LootBoxPage() {
  const { user, addXP, isLoading } = useProgress();
  const [selectedBox, setSelectedBox] = useState<string | null>(null);
  const [openingResult, setOpeningResult] = useState<{ success: boolean; item?: LootItem } | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [history, setHistory] = useState<LootHistory[]>([]);
  const [freeBoxAvailable, setFreeBoxAvailable] = useState(true);

  useEffect(() => {
    setHistory(getLootHistory());
    setFreeBoxAvailable(canOpenFreeBox());
  }, []);

  const handleOpenBox = (boxId: string) => {
    if (boxId === 'bronze' && !freeBoxAvailable) {
      return;
    }

    const result = openLootBox(boxId);

    if (result.success && result.item) {
      // Apply XP reward if item is XP type
      if (result.item.type === 'xp' && typeof result.item.value === 'number') {
        addXP(result.item.value);
      }

      // Apply streak shield if awarded
      if (result.item.type === 'streak_shield') {
        // Would update user state to activate shield
      }

      setOpeningResult({ success: true, item: result.item });
      setShowResult(true);
      setHistory(getLootHistory());

      // Update free box availability
      if (boxId === 'bronze') {
        setFreeBoxAvailable(false);
      }
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return 'from-[#F59E0B] to-[#D97706]';
      case 'epic':
        return 'from-[#8B5CF6] to-[#7C3AED]';
      case 'rare':
        return 'from-[#3B82F6] to-[#2563EB]';
      default:
        return 'from-[#8B949E] to-[#6B7280]';
    }
  };

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return 'shadow-[0_0_30px_rgba(245,158,11,0.5)]';
      case 'epic':
        return 'shadow-[0_0_20px_rgba(139,92,246,0.5)]';
      case 'rare':
        return 'shadow-[0_0_15px_rgba(59,130,246,0.5)]';
      default:
        return '';
    }
  };

  const getItemIcon = (item: LootItem) => {
    switch (item.type) {
      case 'xp':
        return <Zap size={32} className="text-[var(--color-accent)]" />;
      case 'achievement':
        return <Trophy size={32} className="text-[var(--color-primary)]" />;
      case 'badge':
        return <Star size={32} className="text-[var(--color-accent)]" />;
      case 'streak_shield':
        return <Shield size={32} className="text-[var(--color-success)]" />;
      case 'title':
        return <Star size={32} className="text-[var(--color-warning)]" />;
      default:
        return <Gift size={32} />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center mx-auto mb-3">
          <Gift size={32} className="text-[var(--color-accent)]" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Loot Boxes</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Open reward boxes and win exclusive prizes!
        </p>
      </div>

      {/* Your XP */}
      <div className="card p-4 text-center">
        <p className="text-sm text-[var(--color-text-muted)]">Your XP Balance</p>
        <p className="text-3xl font-bold text-[var(--color-accent)]">{user?.xpTotal || 0} XP</p>
      </div>

      {/* Free Box Status */}
      {!freeBoxAvailable && (
        <div className="card p-4 bg-[var(--color-surface)] flex items-center gap-3">
          <Clock size={20} className="text-[var(--color-text-muted)]" />
          <div className="flex-1">
            <p className="text-sm text-[var(--color-text-primary)]">Free box available tomorrow</p>
            <p className="text-xs text-[var(--color-text-muted)]">Check back in 24 hours</p>
          </div>
        </div>
      )}

      {/* Loot Boxes */}
      <div className="grid grid-cols-1 gap-4">
        {Object.values(LOOT_BOXES).map((box) => (
          <div
            key={box.id}
            className={`card overflow-hidden transition-all ${
              selectedBox === box.id ? 'ring-2 ring-[var(--color-accent)]' : ''
            }`}
          >
            <div
              className={`p-6 text-center bg-gradient-to-b ${getRarityColor(box.id)} to-black/50`}
            >
              <div className={`text-6xl mb-2 ${getRarityGlow(box.id)}`}>
                {box.icon}
              </div>
              <h3 className="text-xl font-bold text-white">{box.name}</h3>
              <p className="text-sm text-white/80">{box.description}</p>
            </div>

            <div className="p-4 space-y-4">
              {/* Cost */}
              <div className="text-center">
                {box.cost === 0 ? (
                  <span className="badge bg-[var(--color-success)] text-white">
                    FREE (Once Daily)
                  </span>
                ) : (
                  <span className="text-lg font-bold text-[var(--color-accent)]">
                    {box.cost} XP to Open
                  </span>
                )}
              </div>

              {/* Open Button */}
              <button
                onClick={() => handleOpenBox(box.id)}
                disabled={box.id === 'bronze' && !freeBoxAvailable}
                className={`btn w-full ${
                  box.id === 'bronze' && !freeBoxAvailable
                    ? 'bg-[var(--color-surface)] text-[var(--color-text-muted)] cursor-not-allowed'
                    : 'btn-accent'
                }`}
              >
                {box.id === 'bronze' && !freeBoxAvailable ? (
                  'Come Back Tomorrow'
                ) : (
                  <>
                    <Gift size={18} />
                    Open {box.name}
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* History */}
      {history.length > 0 && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-[rgba(139,148,158,0.1)]">
            <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
              <History size={18} className="text-[var(--color-text-muted)]" />
              Recent Rewards
            </h2>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {history.slice(0, 10).map((entry) => (
              <div
                key={entry.id}
                className="p-3 flex items-center gap-3 border-b border-[rgba(139,148,158,0.05)] last:border-0"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${getRarityColor(entry.item.rarity)}`}>
                  {getItemIcon(entry.item)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {entry.item.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {new Date(entry.openedAt).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded capitalize ${
                    entry.item.rarity === 'legendary'
                      ? 'bg-[#F59E0B]/20 text-[#F59E0B]'
                      : entry.item.rarity === 'epic'
                      ? 'bg-[#8B5CF6]/20 text-[#8B5CF6]'
                      : entry.item.rarity === 'rare'
                      ? 'bg-[#3B82F6]/20 text-[#3B82F6]'
                      : 'bg-[#8B949E]/20 text-[#8B949E]'
                  }`}
                >
                  {entry.item.rarity}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Result Modal */}
      {showResult && openingResult?.item && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className={`card overflow-hidden max-w-sm w-full bg-gradient-to-b ${getRarityColor(openingResult.item.rarity)}`}>
            <div className="p-8 text-center">
              <div className={`text-8xl mb-4 animate-bounce ${getRarityGlow(openingResult.item.rarity)}`}>
                {getItemIcon(openingResult.item)}
              </div>
              <p className="text-xs uppercase tracking-wider text-white/60 mb-2">
                You Received
              </p>
              <h2 className="text-2xl font-bold text-white mb-2">
                {openingResult.item.name}
              </h2>
              <p className="text-white/80 text-sm">
                {openingResult.item.description}
              </p>
              {openingResult.item.type === 'xp' && typeof openingResult.item.value === 'number' && (
                <p className="text-3xl font-bold text-white mt-4">
                  +{openingResult.item.value} XP
                </p>
              )}
            </div>
            <button
              onClick={() => setShowResult(false)}
              className="w-full p-4 bg-black/30 hover:bg-black/40 text-white font-semibold transition-colors"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
