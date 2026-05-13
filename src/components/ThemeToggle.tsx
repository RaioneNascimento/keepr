import type { ThemeMode } from '@/contexts/themeTypes'
import { useTheme } from '@/contexts/useTheme'

const MODE_LABEL: Record<ThemeMode, string> = {
  system: 'Sistema',
  light: 'Claro',
  dark: 'Escuro',
}

export function ThemeToggle() {
  const { mode, cycleMode } = useTheme()

  return (
    <button
      type="button"
      onClick={cycleMode}
      className="fixed bottom-5 right-5 z-10 rounded-full border border-surface bg-surface-card px-4 py-2 text-sm font-medium text-surface-body shadow-card transition-opacity hover:opacity-90"
      title="Alternar tema (sistema, claro, escuro)"
    >
      Tema: {MODE_LABEL[mode]}
    </button>
  )
}
