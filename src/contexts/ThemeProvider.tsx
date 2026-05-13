import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { ThemeContext } from './themeContext'
import {
  readStoredThemeMode,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from './themeTypes'

function systemPrefersDark(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function applyDarkClass(isDark: boolean) {
  document.documentElement.classList.toggle('dark', isDark)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(() =>
    readStoredThemeMode()
  )

  const resolved = useMemo<'light' | 'dark'>(() => {
    if (mode === 'system') {
      return systemPrefersDark() ? 'dark' : 'light'
    }
    return mode
  }, [mode])

  useEffect(() => {
    applyDarkClass(resolved === 'dark')
  }, [resolved])

  useEffect(() => {
    if (mode !== 'system') return

    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      applyDarkClass(mq.matches)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [mode])

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
    const isDark =
      next === 'dark' || (next === 'system' && systemPrefersDark())
    applyDarkClass(isDark)
  }, [])

  const cycleMode = useCallback(() => {
    const order: ThemeMode[] = ['system', 'light', 'dark']
    const i = order.indexOf(mode)
    setMode(order[(i + 1) % order.length])
  }, [mode, setMode])

  const value = useMemo(
    () => ({ mode, resolved, setMode, cycleMode }),
    [mode, resolved, setMode, cycleMode]
  )

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  )
}
