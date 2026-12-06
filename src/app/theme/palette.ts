import type { MantineColorsTuple } from '@mantine/core'

export const palette = {
  neutral: [
    '#fbfbfb',
    '#f5f5f5',
    '#f3f3f3',
    '#ebebeb',
    '#d4d4d4',
    '#c2c2c2',
    '#b7b7b7',
    '#969696',
    '#2e2e2e',
    '#0b0b0b'
  ],
  red: [
    '#fef2f2',
    '#ffe2e2',
    '#fecaca',
    '#fca5a5',
    '#f87171',
    '#ef4444',
    '#dc2626',
    '#b91c1c',
    '#991b1b',
    '#7f1d1d'
  ],
  orange: [
    '#fff7ed',
    '#ffedd5',
    '#fed7aa',
    '#fdba74',
    '#fb923c',
    '#f97316',
    '#f14e1d',
    '#c2410c',
    '#9a3412',
    '#7c2d12'
  ],
  yellow: [
    '#fefce8',
    '#fef9c3',
    '#fef08a',
    '#ffdd00',
    '#facc15',
    '#eab308',
    '#ca8a04',
    '#a16207',
    '#854d0e',
    '#713f12'
  ],
  violet: [
    '#f5f3ff',
    '#ede9fe',
    '#ddd6fe',
    '#c4b5fd',
    '#a78bfa',
    '#8b5cf6',
    '#7c3aed',
    '#6d28d9',
    '#5b21b6',
    '#4c1d95'
  ],
  purple: [
    '#faf5ff',
    '#f3e8ff',
    '#e9d5ff',
    '#d8b4fe',
    '#c084fc',
    '#a855f7',
    '#9333ea',
    '#7e22ce',
    '#6b21a8',
    '#581c87'
  ],
  pink: [
    '#fff4fb',
    '#ffe8f7',
    '#ffcdee',
    '#fda8e1',
    '#f26cc6',
    '#e843b2',
    '#e10098',
    '#b91584',
    '#a21775',
    '#81165e'
  ],
  green: [
    '#f0fdf4',
    '#dcfce7',
    '#bbf7d0',
    '#86efac',
    '#4ade80',
    '#22c55e',
    '#16a34a',
    '#15803d',
    '#166534',
    '#14532d'
  ],
  olive: [
    '#f5f7ec',
    '#e9efd1',
    '#d4e3a0',
    '#bfd863',
    '#a7c92a',
    '#79931a',
    '#576f00',
    '#3c4b06',
    '#2a3502',
    '#1a2102'
  ],
  blue: [
    '#eff6ff',
    '#dbeafe',
    '#bfdbfe',
    '#93c5fd',
    '#60a5fa',
    '#3b82f6',
    '#2563eb',
    '#1d4ed8',
    '#1e40af',
    '#1e3a8a'
  ],
  sky: [
    '#f0f9ff',
    '#e0f2fe',
    '#bae6fd',
    '#7dd3fc',
    '#38bdf8',
    '#0ea5e9',
    '#0284c7',
    '#0369a1',
    '#075985',
    '#0c4a6e'
  ]
} satisfies Record<string, MantineColorsTuple>
