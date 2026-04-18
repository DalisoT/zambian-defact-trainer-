'use client';

import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';
import {
  getUserChallenges,
  createChallenge,
  submitChallengeScore,
  BuddyChallenge,
} from '@/lib/buddyChallenge';
import {
  Users,
  Swords,
  Trophy,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  ChevronRight,
  Crown,
  Zap,
} from 'lucide-react';

export default function BuddyChallengePage() {
  const { user, isLoading } = useProgress();
  const [sentChallenges, setSentChallenges] = useState<BuddyChallenge[]>([]);
  const [receivedChallenges, setReceivedChallenges] = useState<BuddyChallenge[]>([]);
  const [completedChallenges, setCompletedChallenges] = useState<BuddyChallenge[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [challengeeName, setChallengeeName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [challengeResult, setChallengeResult] = useState<string | null>(null);

  const loadChallenges = () => {
    if (user?.id) {
      const challenges = getUserChallenges(user.id);
      setSentChallenges(challenges.sent);
      setReceivedChallenges(challenges.received);
      setCompletedChallenges(challenges.completed);
    }
  };

  useEffect(() => {
    loadChallenges();
  }, [user]);

  const handleCreateChallenge = () => {
    if (!user || !challengeeName.trim()) return;

    createChallenge(
      user.id,
      user.name,
      `friend-${Date.now()}`, // Would be actual challenged user ID
      challengeeName.trim(),
      selectedCategory
    );

    setChallengeeName('');
    setShowCreate(false);
    loadChallenges();
    setChallengeResult('Challenge sent!');
    setTimeout(() => setChallengeResult(null), 3000);
  };

  const handleAcceptChallenge = (challengeId: string) => {
    submitChallengeScore(challengeId, user!.id, Math.floor(Math.random() * 100) + 50);
    loadChallenges();
  };

  const getChallengeStatus = (challenge: BuddyChallenge) => {
    if (challenge.status === 'completed') {
      if (challenge.winnerId === user?.id) return 'Won';
      if (challenge.winnerId === null) return 'Tie';
      return 'Lost';
    }
    if (challenge.status === 'declined') return 'Declined';
    if (challenge.status === 'expired') return 'Expired';
    return 'Pending';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Won':
        return 'text-[var(--color-success)]';
      case 'Lost':
        return 'text-[var(--color-error)]';
      case 'Pending':
        return 'text-[var(--color-warning)]';
      default:
        return 'text-[var(--color-text-muted)]';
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
          <Swords size={32} className="text-[var(--color-accent)]" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Buddy Challenges</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Challenge your fellow soldiers to a drill duel!
        </p>
      </div>

      {/* Result Toast */}
      {challengeResult && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-[var(--color-success)] text-white rounded-lg shadow-lg">
          {challengeResult}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--color-success)]">
            {completedChallenges.filter(c => c.winnerId === user?.id).length}
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">Wins</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--color-error)]">
            {completedChallenges.filter(c => c.winnerId !== user?.id && c.status === 'completed').length}
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">Losses</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--color-warning)]">
            {receivedChallenges.length + sentChallenges.length}
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">Active</p>
        </div>
      </div>

      {/* Create Challenge */}
      <div className="card overflow-hidden">
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="w-full p-4 flex items-center justify-between bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary)]/90 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Plus size={20} />
            <span className="font-semibold">Create New Challenge</span>
          </div>
          <ChevronRight size={20} className={`transition-transform ${showCreate ? 'rotate-90' : ''}`} />
        </button>

        {showCreate && (
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
                Friend's Name or Service Number
              </label>
              <input
                type="text"
                value={challengeeName}
                onChange={(e) => setChallengeeName(e.target.value)}
                placeholder="e.g., ZDF-002 or John"
                className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)]"
              >
                <option value="All">All Categories</option>
                <option value="Disobedience">Disobedience</option>
                <option value="Insubordination">Insubordination</option>
                <option value="Desertion">Desertion</option>
              </select>
            </div>

            <button
              onClick={handleCreateChallenge}
              disabled={!challengeeName.trim()}
              className="btn btn-accent w-full"
            >
              <Swords size={18} />
              Send Challenge
            </button>
          </div>
        )}
      </div>

      {/* Received Challenges */}
      {receivedChallenges.length > 0 && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-[rgba(139,148,158,0.1)]">
            <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
              <Users size={18} className="text-[var(--color-warning)]" />
              Challenges Received
            </h2>
          </div>
          <div className="divide-y divide-[rgba(139,148,158,0.1)]">
            {receivedChallenges.map((challenge) => (
              <div key={challenge.id} className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-surface)] flex items-center justify-center">
                    <Crown size={24} className="text-[var(--color-accent)]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[var(--color-text-primary)]">
                      {challenge.challengerName}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {challenge.drillCategory} • {new Date(challenge.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleAcceptChallenge(challenge.id)}
                    className="btn btn-accent"
                  >
                    Accept
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sent Challenges */}
      {sentChallenges.length > 0 && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-[rgba(139,148,158,0.1)]">
            <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
              <Clock size={18} className="text-[var(--color-text-muted)]" />
              Pending Challenges Sent
            </h2>
          </div>
          <div className="divide-y divide-[rgba(139,148,158,0.1)]">
            {sentChallenges.map((challenge) => (
              <div key={challenge.id} className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface)] flex items-center justify-center">
                  <Swords size={20} className="text-[var(--color-text-muted)]" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-[var(--color-text-primary)]">
                    vs {challenge.challengedName}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Awaiting response...
                  </p>
                </div>
                <span className="badge bg-[var(--color-warning)]/20 text-[var(--color-warning)]">
                  Pending
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Completed Challenges */}
      {completedChallenges.length > 0 && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-[rgba(139,148,158,0.1)]">
            <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
              <Trophy size={18} className="text-[var(--color-accent)]" />
              Battle History
            </h2>
          </div>
          <div className="divide-y divide-[rgba(139,148,158,0.1)]">
            {completedChallenges.slice(0, 10).map((challenge) => {
              const isWinner = challenge.winnerId === user?.id;
              const isLoser = challenge.status === 'completed' && challenge.winnerId !== user?.id && challenge.winnerId !== null;

              return (
                <div key={challenge.id} className="p-4 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isWinner
                      ? 'bg-[var(--color-success)]/20'
                      : isLoser
                      ? 'bg-[var(--color-error)]/20'
                      : 'bg-[var(--color-surface)]'
                  }`}>
                    {isWinner ? (
                      <Crown size={20} className="text-[var(--color-success)]" />
                    ) : isLoser ? (
                      <XCircle size={20} className="text-[var(--color-error)]" />
                    ) : (
                      <CheckCircle size={20} className="text-[var(--color-text-muted)]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[var(--color-text-primary)]">
                      vs {challenge.challengerId === user?.id ? challenge.challengedName : challenge.challengerName}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {challenge.challengerScore || '?'} - {challenge.challengedScore || '?'} • {new Date(challenge.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`font-bold ${getStatusColor(getChallengeStatus(challenge))}`}>
                    {getChallengeStatus(challenge)}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Empty State */}
      {sentChallenges.length === 0 && receivedChallenges.length === 0 && completedChallenges.length === 0 && (
        <div className="card p-8 text-center">
          <Swords size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
          <p className="text-[var(--color-text-secondary)]">
            No challenges yet. Create one above!
          </p>
        </div>
      )}
    </div>
  );
}
