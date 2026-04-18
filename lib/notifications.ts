// Push Notification System for Zambia Defence Act Learning System

export interface NotificationPayload {
  title: string;
  body: string;
  url?: string;
  icon?: string;
  badge?: string;
  tag?: string;
  actions?: { action: string; title: string; icon?: string }[];
}

class NotificationManager {
  private permission: NotificationPermission = 'default';
  private enabled: boolean = true;

  constructor() {
    if (typeof window !== 'undefined') {
      this.permission = Notification.permission;
    }
  }

  setEnabled(value: boolean): void {
    this.enabled = value;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  async requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      console.warn('Notifications not supported');
      return false;
    }

    if (this.permission === 'granted') {
      return true;
    }

    if (this.permission === 'denied') {
      console.warn('Notifications blocked by user');
      return false;
    }

    try {
      const result = await Notification.requestPermission();
      this.permission = result;
      return result === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }

  async show(payload: NotificationPayload): Promise<void> {
    // Check permission
    if (this.permission !== 'granted') {
      const granted = await this.requestPermission();
      if (!granted) return;
    }

    // Prepare options
    const options: NotificationOptions & { vibrate?: number[]; actions?: { action: string; title: string; icon?: string }[] } = {
      body: payload.body,
      icon: payload.icon || '/icons/icon-192.png',
      badge: payload.badge || '/icons/icon-72.png',
      tag: payload.tag || `notification-${Date.now()}`,
      data: { url: payload.url || '/' },
      vibrate: [100, 50, 100],
      requireInteraction: false,
      silent: false,
    };

    if (payload.actions && payload.actions.length > 0) {
      options.actions = payload.actions;
    }

    // Show notification
    const notification = new Notification(payload.title, options);

    // Handle click
    notification.onclick = () => {
      window.focus();
      if (payload.url) {
        window.location.href = payload.url;
      }
      notification.close();
    };

    // Auto close after 5 seconds
    setTimeout(() => {
      notification.close();
    }, 5000);
  }

  // Convenience methods
  async showStreakReminder(streak: number): Promise<void> {
    await this.show({
      title: '🔥 Keep Your Streak Going!',
      body: `Your ${streak}-day streak is at risk! Complete a scenario today to maintain it.`,
      url: '/scenarios',
      tag: 'streak-reminder',
    });
  }

  async showDailyChallenge(): Promise<void> {
    await this.show({
      title: '🎯 Daily Challenge Available!',
      body: 'A new scenario challenge is ready. Complete it for bonus XP!',
      url: '/scenarios',
      tag: 'daily-challenge',
    });
  }

  async showAchievementUnlocked(name: string): Promise<void> {
    await this.show({
      title: '🏆 Achievement Unlocked!',
      body: `Congratulations! You've earned: ${name}`,
      url: '/achievements',
      tag: 'achievement',
    });
  }

  async showNewContent(): Promise<void> {
    await this.show({
      title: '📚 New Content Available!',
      body: 'New scenarios and lessons have been added. Check them out!',
      url: '/courses',
      tag: 'new-content',
    });
  }

  async showRankUp(rankName: string): Promise<void> {
    await this.show({
      title: '⭐ Congratulations!',
      body: `You've been promoted to ${rankName}! Keep up the great work!`,
      url: '/progress',
      tag: 'rank-up',
    });
  }
}

export const notificationManager = new NotificationManager();

// In-app notification toast system
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info' | 'achievement';
  title: string;
  message?: string;
  duration?: number;
  icon?: string;
}

class ToastManager {
  private toasts: Toast[] = [];
  private listeners: ((toasts: Toast[]) => void)[] = [];

  getToasts(): Toast[] {
    return this.toasts;
  }

  subscribe(listener: (toasts: Toast[]) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify(): void {
    this.listeners.forEach(listener => listener([...this.toasts]));
  }

  add(toast: Omit<Toast, 'id'>): string {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newToast: Toast = { ...toast, id };

    this.toasts.push(newToast);
    this.notify();

    // Auto remove after duration
    const duration = toast.duration || 4000;
    setTimeout(() => this.remove(id), duration);

    return id;
  }

  remove(id: string): void {
    this.toasts = this.toasts.filter(t => t.id !== id);
    this.notify();
  }

  // Convenience methods
  success(title: string, message?: string): string {
    return this.add({ type: 'success', title, message });
  }

  error(title: string, message?: string): string {
    return this.add({ type: 'error', title, message, duration: 6000 });
  }

  warning(title: string, message?: string): string {
    return this.add({ type: 'warning', title, message });
  }

  info(title: string, message?: string): string {
    return this.add({ type: 'info', title, message });
  }

  achievement(title: string, message?: string, icon?: string): string {
    return this.add({ type: 'achievement', title, message, icon, duration: 5000 });
  }
}

export const toastManager = new ToastManager();
