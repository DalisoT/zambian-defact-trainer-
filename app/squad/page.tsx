'use client';

import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';
import {
  Users,
  ChevronLeft,
  Search,
  TrendingUp,
  Award,
  Target,
  Crown,
  Shield,
  UserPlus,
  Clock,
  MessageSquare,
  BookOpen,
  Star,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingDown,
  History,
} from 'lucide-react';
import Link from 'next/link';
import {
  SquadMember,
  SquadEvent,
  generateDefaultSquad,
  saveSquad,
  loadSquad,
  saveSquadEvents,
  loadSquadEvents,
  getMemberEvents,
  updateMemberAfterScenario,
  conductCounseling,
  calculateLeadershipScore,
  getPersonalityDescription,
} from '@/lib/squad';
import { TRAINING_LEVELS, getLevelFromXP, getRankDisplayName } from '@/lib/trainingLevels';
import { audioManager } from '@/lib/audio';

export default function SquadPage() {
  const { user } = useProgress();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMember, setSelectedMember] = useState<SquadMember | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'events' | 'counseling'>('overview');
  const [squadMembers, setSquadMembers] = useState<SquadMember[]>([]);
  const [squadEvents, setSquadEvents] = useState<SquadEvent[]>([]);
  const [showEventLog, setShowEventLog] = useState(false);
  const [counselingTopic, setCounselingTopic] = useState('');
  const [counselingNotes, setCounselingNotes] = useState('');
  const [counselingEffectiveness, setCounselingEffectiveness] = useState<'high' | 'medium' | 'low'>('medium');

  // Get user's verified rank
  const userRankInfo = user?.verifiedRank
    ? getRankDisplayName(user.verifiedRank, user.trainingRole === 'officer')
    : null;
  const userRankKey = user?.verifiedRank || 'pte';

  // Initialize squad
  useEffect(() => {
    if (!user) return;

    let members = loadSquad();
    if (!members) {
      members = generateDefaultSquad(user.trainingRole, userRankKey);
      saveSquad(members);
    }
    setSquadMembers(members);

    const events = loadSquadEvents();
    setSquadEvents(events);
  }, [user, userRankKey]);

  const filteredMembers = squadMembers.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const leadershipScore = calculateLeadershipScore(squadMembers);

  const getPerformanceColor = (performance: number) => {
    if (performance >= 80) return 'text-[var(--color-success)]';
    if (performance >= 60) return 'text-[var(--color-accent)]';
    if (performance >= 40) return 'text-[var(--color-warning)]';
    return 'text-[var(--color-error)]';
  };

  const getPerformanceBg = (performance: number) => {
    if (performance >= 80) return 'bg-[var(--color-success)]';
    if (performance >= 60) return 'bg-[var(--color-accent)]';
    if (performance >= 40) return 'bg-[var(--color-warning)]';
    return 'bg-[var(--color-error)]';
  };

  const getTrustBadgeColor = (level: SquadMember['trustLevel']) => {
    switch (level) {
      case 'exemplary':
        return 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]';
      case 'trusted':
        return 'bg-[var(--color-success)]/20 text-[var(--color-success)]';
      case 'reliable':
        return 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]';
      case 'developing':
        return 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]';
      case 'unreliable':
        return 'bg-[var(--color-error)]/20 text-[var(--color-error)]';
    }
  };

  const getRankIcon = (rank: string) => {
    if (['asm', 'wo1', 'wo2', 'ltgen', 'mg', 'brig'].includes(rank)) return <Crown size={16} className="text-yellow-400" />;
    if (['ssgt', 'sgt', 'cpl', 'lcpl', 'cpt', 'maj', 'lt'].includes(rank)) return <Shield size={16} className="text-blue-400" />;
    return <Shield size={16} className="text-gray-400" />;
  };

  const getPersonalityIcon = (personality: SquadMember['personality']) => {
    switch (personality) {
      case 'eager': return <Star size={14} className="text-yellow-400" />;
      case 'cautious': return <Shield size={14} className="text-blue-400" />;
      case 'rebellious': return <AlertTriangle size={14} className="text-orange-400" />;
      case 'steady': return <CheckCircle size={14} className="text-green-400" />;
    }
  };

  const getEventIcon = (type: SquadEvent['type']) => {
    switch (type) {
      case 'scenario_completed': return <CheckCircle size={14} className="text-[var(--color-success)]" />;
      case 'scenario_failed': return <XCircle size={14} className="text-[var(--color-error)]" />;
      case 'counseling': return <MessageSquare size={14} className="text-[var(--color-accent)]" />;
      case 'promotion': return <TrendingUp size={14} className="text-yellow-400" />;
      case 'discipline': return <AlertTriangle size={14} className="text-orange-400" />;
      case 'achievement': return <Award size={14} className="text-purple-400" />;
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  // Only show for NCOs and Officers based on verified rank
  const ncoAndOfficerRanks = ['ssgt', 'sgt', 'cpl', 'lcpl', 'wo1', 'wo2', 'asm', '2lt', 'lt', 'cpt', 'maj', 'ltc', 'col', 'brig', 'mg', 'ltgen', 'gen'];
  const canAccessSquad = user?.trainingRole === 'officer' || ncoAndOfficerRanks.includes(userRankKey);

  const handleCounseling = () => {
    if (!selectedMember || !counselingTopic.trim()) return;

    const result = conductCounseling(selectedMember, counselingTopic, counselingEffectiveness);

    const updatedMembers = squadMembers.map(m =>
      m.id === selectedMember.id ? result.member : m
    );
    setSquadMembers(updatedMembers);
    saveSquad(updatedMembers);

    const events = [...squadEvents, result.event];
    setSquadEvents(events);
    saveSquadEvents(events);

    audioManager.play('achievement');
    setCounselingTopic('');
    setCounselingNotes('');
    setSelectedMember(result.member);
  };

  if (!canAccessSquad) {
    return (
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <div className="card p-8 text-center">
          <Shield size={48} className="mx-auto mb-4 text-[var(--color-text-text-muted)]" />
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
            Squad Management
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-4">
            This feature is available to NCOs and Officers only.
          </p>
          <p className="text-sm text-[var(--color-text-muted)]">
            Your current rank: {userRankInfo?.name || 'Soldier'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <Link
        href="/"
        className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
      >
        <ChevronLeft size={20} />
        <span>Back to Home</span>
      </Link>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Users size={24} className="text-[var(--color-accent)]" />
            Squad Management
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Track and mentor your squad&apos;s progress
          </p>
        </div>
        <button
          onClick={() => setShowEventLog(true)}
          className="btn btn-secondary gap-2"
        >
          <History size={18} />
          Activity
        </button>
      </div>

      {/* Leadership Score */}
      <div className="card p-5 border-l-4 border-[var(--color-accent)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-[var(--color-text-secondary)]">Leadership Score</p>
            <p className="text-3xl font-bold text-[var(--color-text-primary)]">{leadershipScore}%</p>
          </div>
          <div className="w-16 h-16 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center">
            <Award size={32} className="text-[var(--color-accent)]" />
          </div>
        </div>
        <div className="mt-3 h-2 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden">
          <div
            className={`h-full ${getPerformanceBg(leadershipScore)} transition-all`}
            style={{ width: `${leadershipScore}%` }}
          />
        </div>
      </div>

      {/* Squad Overview */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--color-text-primary)]">{squadMembers.length}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">Total Members</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--color-success)]">
            {squadMembers.filter(m => m.performance >= 60).length}
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">On Track</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--color-warning)]">
            {squadMembers.filter(m => m.performance < 60).length}
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">Need Attention</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
        <input
          type="text"
          placeholder="Search squad members..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)]"
        />
      </div>

      {/* Squad Members List */}
      <div className="space-y-3">
        {filteredMembers.map(member => (
          <div
            key={member.id}
            onClick={() => setSelectedMember(member)}
            className="card p-4 cursor-pointer hover:border-[var(--color-accent)] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center">
                {getRankIcon(member.rank)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-[var(--color-text-primary)]">{member.name}</p>
                  {getPersonalityIcon(member.personality)}
                  <span className={`badge text-xs ${getTrustBadgeColor(member.trustLevel)}`}>
                    {member.trustLevel}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {member.rankAbbr} • {member.completedScenarios} scenarios • {formatTimeAgo(member.lastActive)}
                </p>
              </div>

              <div className="text-right">
                <p className={`text-lg font-bold ${getPerformanceColor(member.performance)}`}>
                  {member.performance}%
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {member.xp} XP
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="card p-8 text-center">
          <Users size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
          <p className="text-[var(--color-text-secondary)]">No squad members found</p>
        </div>
      )}

      {/* Selected Member Detail Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-[var(--color-background)] rounded-t-2xl sm:rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-[var(--color-background)] border-b border-[rgba(139,148,158,0.2)] p-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Member Details</h2>
              <button
                onClick={() => setSelectedMember(null)}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Tabs */}
              <div className="flex border-b border-[rgba(139,148,158,0.2)]">
                {(['overview', 'counseling'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 text-sm font-medium transition-colors ${
                      activeTab === tab
                        ? 'text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]'
                        : 'text-[var(--color-text-secondary)]'
                    }`}
                  >
                    {tab === 'overview' ? 'Overview' : 'Counseling'}
                  </button>
                ))}
              </div>

              {activeTab === 'overview' && (
                <>
                  {/* Member Header */}
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center">
                      {getRankIcon(selectedMember.rank)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
                        {selectedMember.name}
                      </h3>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        {selectedMember.rankAbbr} • {selectedMember.personality}
                      </p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="card p-3 text-center">
                      <Target size={20} className="mx-auto mb-1 text-[var(--color-accent)]" />
                      <p className="text-xl font-bold text-[var(--color-text-primary)]">
                        {selectedMember.completedScenarios}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">Scenarios</p>
                    </div>
                    <div className="card p-3 text-center">
                      <TrendingUp size={20} className="mx-auto mb-1 text-[var(--color-success)]" />
                      <p className="text-xl font-bold text-[var(--color-text-primary)]">
                        {selectedMember.xp}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">Total XP</p>
                    </div>
                  </div>

                  {/* Performance */}
                  <div className="card p-4">
                    <h4 className="font-medium text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
                      <Award size={16} className="text-[var(--color-accent)]" />
                      Performance Rating
                    </h4>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-3 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getPerformanceBg(selectedMember.performance)} transition-all`}
                          style={{ width: `${selectedMember.performance}%` }}
                        />
                      </div>
                      <span className={`font-bold ${getPerformanceColor(selectedMember.performance)}`}>
                        {selectedMember.performance}%
                      </span>
                    </div>
                  </div>

                  {/* Trust Level */}
                  <div className="card p-4">
                    <h4 className="font-medium text-[var(--color-text-primary)] mb-2">
                      Trust Level: <span className={`${getTrustBadgeColor(selectedMember.trustLevel)} px-2 py-0.5 rounded text-sm`}>{selectedMember.trustLevel}</span>
                    </h4>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {getPersonalityDescription(selectedMember.personality)}
                    </p>
                  </div>

                  {/* Strengths & Weaknesses */}
                  <div className="card p-4">
                    <h4 className="font-medium text-[var(--color-text-primary)] mb-3">Assessment</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-[var(--color-success)] font-medium mb-1">Strengths</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedMember.strengths.map((s, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 bg-[var(--color-success)]/10 text-[var(--color-success)] rounded">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-[var(--color-warning)] font-medium mb-1">Areas for Improvement</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedMember.weaknesses.map((w, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 bg-[var(--color-warning)]/10 text-[var(--color-warning)] rounded">
                              {w}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="card p-4">
                    <h4 className="font-medium text-[var(--color-text-primary)] mb-3">Recent Activity</h4>
                    <div className="space-y-2">
                      {getMemberEvents(selectedMember.id).slice(0, 5).map(event => (
                        <div key={event.id} className="flex items-start gap-2 text-sm">
                          {getEventIcon(event.type)}
                          <div className="flex-1">
                            <p className="text-[var(--color-text-secondary)]">{event.outcome}</p>
                            <p className="text-xs text-[var(--color-text-muted)]">{formatTimeAgo(event.timestamp)}</p>
                          </div>
                          {event.trustChange !== 0 && (
                            <span className={event.trustChange > 0 ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]'}>
                              {event.trustChange > 0 ? '+' : ''}{event.trustChange}
                            </span>
                          )}
                        </div>
                      ))}
                      {getMemberEvents(selectedMember.id).length === 0 && (
                        <p className="text-sm text-[var(--color-text-muted)]">No recent activity</p>
                      )}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'counseling' && (
                <div className="space-y-4">
                  <div className="card p-4 bg-[var(--color-surface-elevated)]">
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      Conduct a counseling session with {selectedMember.name.split(' ')[0]} to improve their performance and trust.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                      Topic
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Time management, Following orders..."
                      value={counselingTopic}
                      onChange={(e) => setCounselingTopic(e.target.value)}
                      className="w-full px-4 py-2 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                      Effectiveness
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['high', 'medium', 'low'] as const).map(eff => (
                        <button
                          key={eff}
                          onClick={() => setCounselingEffectiveness(eff)}
                          className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                            counselingEffectiveness === eff
                              ? eff === 'high' ? 'bg-[var(--color-success)] text-white'
                                : eff === 'medium' ? 'bg-[var(--color-accent)] text-white'
                                : 'bg-[var(--color-warning)] text-white'
                              : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
                          }`}
                        >
                          {eff.charAt(0).toUpperCase() + eff.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                      Notes (optional)
                    </label>
                    <textarea
                      placeholder="Add notes about this counseling session..."
                      value={counselingNotes}
                      onChange={(e) => setCounselingNotes(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)] resize-none"
                    />
                  </div>

                  <button
                    onClick={handleCounseling}
                    disabled={!counselingTopic.trim()}
                    className="btn btn-accent w-full gap-2"
                  >
                    <MessageSquare size={18} />
                    Conduct Counseling
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Event Log Modal */}
      {showEventLog && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-[var(--color-background)] rounded-t-2xl sm:rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-[var(--color-background)] border-b border-[rgba(139,148,158,0.2)] p-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Squad Activity Log</h2>
              <button
                onClick={() => setShowEventLog(false)}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              >
                ✕
              </button>
            </div>

            <div className="p-4">
              {squadEvents.length === 0 ? (
                <div className="text-center py-8">
                  <History size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
                  <p className="text-[var(--color-text-secondary)]">No activity yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {squadEvents
                    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                    .map(event => {
                      const member = squadMembers.find(m => m.id === event.memberId);
                      return (
                        <div key={event.id} className="card p-3">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center flex-shrink-0">
                              {getEventIcon(event.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-[var(--color-text-primary)]">
                                <span className="font-medium">{member?.name}</span>: {event.outcome}
                              </p>
                              <p className="text-xs text-[var(--color-text-muted)]">
                                {formatTimeAgo(event.timestamp)}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                              {event.trustChange !== 0 && (
                                <span className={`text-xs font-medium ${event.trustChange > 0 ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]'}`}>
                                  {event.trustChange > 0 ? '+' : ''}{event.trustChange} Trust
                                </span>
                              )}
                              {event.performanceChange !== 0 && (
                                <span className={`text-xs font-medium ${event.performanceChange > 0 ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]'}`}>
                                  {event.performanceChange > 0 ? '+' : ''}{event.performanceChange}% Perf
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}