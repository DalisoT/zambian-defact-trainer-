'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { notificationManager, Toast } from '@/lib/notifications';
import {
  Bell,
  ChevronLeft,
  Trash2,
  Check,
  CheckCircle,
  AlertCircle,
  Info,
  Award,
  Zap,
  Calendar,
  Volume2,
  VolumeX,
  Settings,
} from 'lucide-react';
import Link from 'next/link';

interface NotificationItem {
  id: string;
  type: 'achievement' | 'streak' | 'daily' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export default function NotificationsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(false);

  useEffect(() => {
    // Load notifications from localStorage
    const stored = localStorage.getItem('app-notifications');
    if (stored) {
      try {
        setNotifications(JSON.parse(stored));
      } catch {
        setNotifications([]);
      }
    }

    // Load sound preference
    const soundPref = localStorage.getItem('sound-enabled');
    if (soundPref !== null) {
      setSoundEnabled(soundPref === 'true');
    }

    // Check push notification permission
    if ('Notification' in window) {
      setPushEnabled(Notification.permission === 'granted');
    }
  }, []);

  const saveNotifications = (items: NotificationItem[]) => {
    setNotifications(items);
    localStorage.setItem('app-notifications', JSON.stringify(items));
  };

  const markAsRead = (id: string) => {
    const updated = notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    );
    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    saveNotifications(updated);
  };

  const deleteNotification = (id: string) => {
    const updated = notifications.filter(n => n.id !== id);
    saveNotifications(updated);
  };

  const clearAll = () => {
    saveNotifications([]);
  };

  const toggleSound = () => {
    const newValue = !soundEnabled;
    setSoundEnabled(newValue);
    localStorage.setItem('sound-enabled', String(newValue));
    notificationManager.setEnabled(newValue);
  };

  const requestPushPermission = async () => {
    const granted = await notificationManager.requestPermission();
    setPushEnabled(granted);
  };

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'achievement':
        return <Award size={20} className="text-yellow-400" />;
      case 'streak':
        return <Zap size={20} className="text-orange-400" />;
      case 'daily':
        return <Calendar size={20} className="text-blue-400" />;
      default:
        return <Info size={20} className="text-gray-400" />;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            <ChevronLeft size={24} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-sm text-[var(--color-accent)]">{unreadCount} unread</p>
            )}
          </div>
        </div>

        {notifications.length > 0 && (
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="btn btn-secondary text-sm gap-1"
              >
                <Check size={14} />
                Mark all read
              </button>
            )}
            <button
              onClick={clearAll}
              className="btn btn-secondary text-sm gap-1 text-[var(--color-error)]"
            >
              <Trash2 size={14} />
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Notification Settings */}
      <div className="card p-4 space-y-4">
        <h2 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
          <Settings size={18} className="text-[var(--color-accent)]" />
          Notification Settings
        </h2>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {soundEnabled ? (
              <Volume2 size={20} className="text-[var(--color-success)]" />
            ) : (
              <VolumeX size={20} className="text-[var(--color-text-muted)]" />
            )}
            <div>
              <p className="text-[var(--color-text-primary)]">Sound Effects</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Play sounds for achievements and events</p>
            </div>
          </div>
          <button
            onClick={toggleSound}
            className={`w-12 h-6 rounded-full relative transition-colors ${
              soundEnabled ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-surface-elevated)]'
            }`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
              soundEnabled ? 'right-1' : 'left-1'
            }`} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell size={20} className={pushEnabled ? 'text-[var(--color-success)]' : 'text-[var(--color-text-muted)]'} />
            <div>
              <p className="text-[var(--color-text-primary)]">Push Notifications</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Receive reminders and alerts</p>
            </div>
          </div>
          {pushEnabled ? (
            <span className="badge bg-[var(--color-success)]/20 text-[var(--color-success)]">
              <CheckCircle size={12} className="mr-1" />
              Enabled
            </span>
          ) : (
            <button
              onClick={requestPushPermission}
              className="btn btn-secondary text-sm"
            >
              Enable
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <div className="card p-8 text-center">
          <Bell size={64} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
            No Notifications
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            You&apos;ll receive notifications about achievements, streaks, and more.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map(notification => (
            <div
              key={notification.id}
              className={`card p-4 transition-colors ${
                notification.read
                  ? 'opacity-60'
                  : 'border-l-4 border-[var(--color-accent)]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center flex-shrink-0">
                  {getIcon(notification.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-[var(--color-text-primary)]">
                        {notification.title}
                      </p>
                      <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">
                        {notification.message}
                      </p>
                    </div>
                    <span className="text-xs text-[var(--color-text-muted)] whitespace-nowrap">
                      {formatTime(notification.timestamp)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-xs text-[var(--color-accent)] hover:underline"
                      >
                        Mark as read
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="text-xs text-[var(--color-error)] hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Test Notifications */}
      <div className="card p-4">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-3">
          Test Notifications
        </h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              notificationManager.showAchievementUnlocked('Lawful Thinker');
              const newNotif: NotificationItem = {
                id: `notif-${Date.now()}`,
                type: 'achievement',
                title: 'Achievement Unlocked!',
                message: 'You earned the Lawful Thinker badge!',
                timestamp: new Date().toISOString(),
                read: false,
              };
              saveNotifications([newNotif, ...notifications]);
            }}
            className="btn btn-secondary text-sm gap-1"
          >
            <Award size={14} />
            Test Achievement
          </button>

          <button
            onClick={() => {
              notificationManager.showStreakReminder(5);
              const newNotif: NotificationItem = {
                id: `notif-${Date.now()}`,
                type: 'streak',
                title: 'Streak Reminder',
                message: 'Your 5-day streak is at risk! Complete a scenario.',
                timestamp: new Date().toISOString(),
                read: false,
              };
              saveNotifications([newNotif, ...notifications]);
            }}
            className="btn btn-secondary text-sm gap-1"
          >
            <Zap size={14} />
            Test Streak
          </button>

          <button
            onClick={() => {
              notificationManager.showDailyChallenge();
              const newNotif: NotificationItem = {
                id: `notif-${Date.now()}`,
                type: 'daily',
                title: 'Daily Challenge',
                message: 'A new scenario challenge is available!',
                timestamp: new Date().toISOString(),
                read: false,
              };
              saveNotifications([newNotif, ...notifications]);
            }}
            className="btn btn-secondary text-sm gap-1"
          >
            <Calendar size={14} />
            Test Daily
          </button>
        </div>
      </div>
    </div>
  );
}
