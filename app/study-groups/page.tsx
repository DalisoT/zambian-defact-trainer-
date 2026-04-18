'use client';

import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';
import {
  Users,
  Plus,
  Crown,
  Target,
  Trophy,
  ChevronRight,
  CheckCircle,
  Lock,
} from 'lucide-react';

interface StudyGroup {
  id: string;
  name: string;
  description: string;
  members: string[];
  leaderId: string;
  goals: string[];
  createdAt: string;
  progress: number;
}

const MOCK_GROUPS: StudyGroup[] = [
  {
    id: '1',
    name: 'Alpha Company Learners',
    description: 'Study group for Alpha Company soldiers',
    members: ['Major Gen Chanda', 'Colonel Mwila', 'Sgt Major Chanda'],
    leaderId: '1',
    goals: ['Complete Defence Act', 'Master disobedience scenarios'],
    createdAt: '2026-04-01',
    progress: 65,
  },
  {
    id: '2',
    name: 'Officer Training Circle',
    description: 'For officers preparing for promotion',
    members: ['Captain Chanda', 'Lt Mwila', '2Lt Phiri'],
    leaderId: '4',
    goals: ['Leadership scenarios', 'Military customs'],
    createdAt: '2026-04-10',
    progress: 40,
  },
];

export default function StudyGroupsPage() {
  const { user, isLoading } = useProgress();
  const [groups, setGroups] = useState<StudyGroup[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<StudyGroup | null>(null);

  useEffect(() => {
    // In production, load from server
    setGroups(MOCK_GROUPS);
  }, []);

  const handleCreateGroup = () => {
    if (!newGroupName.trim() || !user) return;

    const newGroup: StudyGroup = {
      id: `group-${Date.now()}`,
      name: newGroupName.trim(),
      description: 'New study group',
      members: [user.name],
      leaderId: user.id,
      goals: [],
      createdAt: new Date().toISOString(),
      progress: 0,
    };

    setGroups([newGroup, ...groups]);
    setNewGroupName('');
    setShowCreate(false);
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
        <div className="w-16 h-16 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center mx-auto mb-3">
          <Users size={32} className="text-[var(--color-primary)]" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Study Groups</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Learn together, compete as a team
        </p>
      </div>

      {/* Your Groups */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-[rgba(139,148,158,0.1)] flex items-center justify-between">
          <h2 className="font-semibold text-[var(--color-text-primary)]">Your Groups</h2>
          <button
            onClick={() => setShowCreate(!showCreate)}
            className="btn btn-accent py-2 px-4 flex items-center gap-2"
          >
            <Plus size={16} />
            Create
          </button>
        </div>

        {/* Create New Group */}
        {showCreate && (
          <div className="p-4 bg-[var(--color-surface-elevated)] border-b border-[rgba(139,148,158,0.1)]">
            <div className="space-y-3">
              <input
                type="text"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                placeholder="Enter group name"
                className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)]"
              />
              <button
                onClick={handleCreateGroup}
                disabled={!newGroupName.trim()}
                className="btn btn-primary w-full"
              >
                Create Study Group
              </button>
            </div>
          </div>
        )}

        {/* Groups List */}
        {groups.length === 0 ? (
          <div className="p-8 text-center">
            <Users size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
            <p className="text-[var(--color-text-secondary)]">
              No study groups yet. Create one to get started!
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[rgba(139,148,158,0.1)]">
            {groups.map((group) => {
              const isLeader = group.leaderId === user?.id;
              const isMember = group.members.includes(user?.name || '');

              return (
                <div
                  key={group.id}
                  className="p-4 hover:bg-[var(--color-surface-hover)] transition-colors cursor-pointer"
                  onClick={() => setSelectedGroup(group)}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center">
                      {isLeader ? (
                        <Crown size={24} className="text-[var(--color-accent)]" />
                      ) : (
                        <Users size={24} className="text-[var(--color-primary)]" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-[var(--color-text-primary)]">
                          {group.name}
                        </h3>
                        {isLeader && (
                          <span className="badge bg-[var(--color-accent)]/20 text-[var(--color-accent)] text-xs">
                            Leader
                          </span>
                        )}
                        {isMember && !isLeader && (
                          <span className="badge bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs">
                            Member
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[var(--color-text-muted)] mt-1">
                        {group.members.length} members
                      </p>
                      <div className="mt-2">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex-1 progress-bar h-2">
                            <div
                              className="progress-bar-fill"
                              style={{ width: `${group.progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-[var(--color-text-muted)]">
                            {group.progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-[var(--color-text-muted)]" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Group Goals */}
      <section className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
          <Target size={18} className="text-[var(--color-accent)]" />
          Group Challenges
        </h2>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-[var(--color-surface)]">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle size={16} className="text-[var(--color-success)]" />
              <span className="text-sm font-medium text-[var(--color-text-primary)]">
                Complete 50 scenarios together
              </span>
            </div>
            <p className="text-xs text-[var(--color-text-muted)]">
              23/50 completed by all members
            </p>
          </div>
          <div className="p-3 rounded-lg bg-[var(--color-surface)]">
            <div className="flex items-center gap-2 mb-1">
              <Lock size={16} className="text-[var(--color-text-muted)]" />
              <span className="text-sm font-medium text-[var(--color-text-muted)]">
                Achieve 90% average accuracy
              </span>
            </div>
            <p className="text-xs text-[var(--color-text-muted)]">
              Current: 76% - 14% more needed
            </p>
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
          <Trophy size={18} className="text-[var(--color-warning)]" />
          Group Rankings
        </h2>
        <div className="space-y-2">
          {groups
            .sort((a, b) => b.progress - a.progress)
            .map((group, index) => (
              <div
                key={group.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-surface)]"
              >
                <span className="w-6 text-center font-bold text-[var(--color-text-muted)]">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-[var(--color-text-primary)]">
                    {group.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {group.members.length} members
                  </p>
                </div>
                <span className="text-lg font-bold text-[var(--color-accent)]">
                  {group.progress}%
                </span>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
