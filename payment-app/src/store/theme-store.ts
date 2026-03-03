import {create} from 'zustand';
import {persist} from 'zustand/middleware';
export type ThemeType = "dark" | "light" | "system";

export interface ThemeStore {
    theme: ThemeType;
    setTheme: (theme: ThemeType) => void;
}
const useThemeStore = create<ThemeStore>()(
    persist(
        (set) => ({
            theme: 'system' as ThemeType,

            setTheme: (newTheme: ThemeType) => {
                set({ theme: newTheme });
                localStorage.setItem('theme', newTheme);
                const root = document.documentElement;

                if (newTheme === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    root.classList.toggle('dark', prefersDark);
                } else {
                    root.classList.toggle('dark', newTheme === 'dark');
                }
            },
        }),
        {
            name: 'theme-storage',
        }
    )
);

export default useThemeStore;