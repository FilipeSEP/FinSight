import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useLocalStorage } from './useLocalStorage';
type Theme = 'light' | 'dark';
interface Ui { theme: Theme; toggleTheme(): void; toast(m: string): void; ctxCollapsed: boolean; toggleCtx(): void }
const Ctx = createContext<Ui>(null as unknown as Ui);
export const useUi = () => useContext(Ctx);
export function UiProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>('fs_theme', 'light');
  const [ctxCollapsed, setCtx] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toast = useCallback((m: string) => { setMsg(m); setTimeout(() => setMsg(null), 2800); }, []);
  return (
    <Ctx.Provider value={{ theme, toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark'), toast, ctxCollapsed, toggleCtx: () => setCtx((c) => !c) }}>
      {children}{msg && <div className="toast" role="status">{msg}</div>}
    </Ctx.Provider>
  );
}
