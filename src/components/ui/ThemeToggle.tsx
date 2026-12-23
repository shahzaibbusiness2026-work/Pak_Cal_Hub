'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useThemeMode } from './ThemeRegistry';

export default function ThemeToggle() {
  const { mode, toggleTheme } = useThemeMode();
  return (
    <button type="button" onClick={toggleTheme} className="icon-btn" aria-label={mode === 'dark' ? 'Use light theme' : 'Use dark theme'}>
      {mode === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
