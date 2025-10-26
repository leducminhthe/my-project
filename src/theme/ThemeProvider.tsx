import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ConfigProvider, App as AntApp, theme as antdTheme, ThemeConfig } from 'antd'

type ThemeCtx = { isDark: boolean; toggle: () => void }
const Ctx = createContext<ThemeCtx | null>(null)
const LS_KEY = 'app_theme'

const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [mode, setMode] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(LS_KEY) as 'light' | 'dark' | null
    return saved ?? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  })

  useEffect(() => {
    localStorage.setItem(LS_KEY, mode)
    document.documentElement.setAttribute('data-theme', mode)
  }, [mode])

  const isDark = mode === 'dark'
  const toggle = () => setMode(m => (m === 'dark' ? 'light' : 'dark'))

  const cfg: ThemeConfig = useMemo(() => ({
    algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: { colorBgLayout: isDark ? '#0f1113' : '#f5f5f5' },
  }), [isDark])

  return (
    <Ctx.Provider value={{ isDark, toggle }}>
      <ConfigProvider theme={cfg}>
        {/* ✅ Bọc App để message, modal, notification nhận context theme */}
        <AntApp>{children}</AntApp>
      </ConfigProvider>
    </Ctx.Provider>
  )
}
export default ThemeProvider
export const useTheme = () => {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
