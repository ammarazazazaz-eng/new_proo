import React from 'react';
import { PageRoute } from '../types/studymate';
import { useThemeAndI18n } from '../contexts/ThemeAndI18nContext';

export function AnimatedBackground({ variant = 'dashboard' }: { variant?: PageRoute | 'auth' }) {
  const { reducedMotion } = useThemeAndI18n();

  const orbColors =
    variant === 'ai'
      ? ['bg-[#725CFF]/15 dark:bg-[#725CFF]/20', 'bg-[#23C6B7]/15 dark:bg-[#23C6B7]/20']
      : variant === 'room'
      ? ['bg-[#23C6B7]/14 dark:bg-[#23C6B7]/18', 'bg-[#FFB86B]/14 dark:bg-[#FFB86B]/14']
      : variant === 'achievements' || variant === 'leaderboard'
      ? ['bg-[#FFB86B]/16 dark:bg-[#FFB86B]/15', 'bg-[#725CFF]/14 dark:bg-[#725CFF]/20']
      : ['bg-[#725CFF]/12 dark:bg-[#725CFF]/18', 'bg-[#23C6B7]/12 dark:bg-[#23C6B7]/15'];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Soft top-left radial orb */}
      <div
        className={`absolute -top-28 -start-24 w-[420px] h-[420px] rounded-full blur-3xl ${orbColors[0]} ${
          reducedMotion ? '' : 'animate-orb-drift'
        }`}
      />
      {/* Soft bottom-right radial orb */}
      <div
        className={`absolute -bottom-32 -end-24 w-[440px] h-[440px] rounded-full blur-3xl ${orbColors[1]} ${
          reducedMotion ? '' : 'animate-orb-drift'
        }`}
        style={{ animationDelay: '-7s' }}
      />
      {/* Subtle geometric grid overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] dark:opacity-[0.045]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="sm-dot-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.15" fill="currentColor" className="text-[#725CFF]" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sm-dot-grid)" />
      </svg>
    </div>
  );
}
