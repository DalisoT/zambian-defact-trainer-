'use client';

import { useEffect } from 'react';
import { initSettings } from '@/lib/settings';

export default function SettingsInitializer({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initSettings();
  }, []);

  return <>{children}</>;
}
