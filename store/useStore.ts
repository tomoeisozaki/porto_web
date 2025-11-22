import { create } from 'zustand';

interface State {
    theme: 'dark' | 'light';
    activeSection: string;
    projectFilter: string;
    isMenuOpen: boolean;
    toggleTheme: () => void;
    setSection: (section: string) => void;
    setFilter: (filter: string) => void;
    toggleMenu: () => void;
    closeMenu: () => void;
}

export const useStore = create<State>((set) => ({
    theme: 'dark',
    activeSection: 'hero',
    projectFilter: 'all',
    isMenuOpen: false,
    toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
    setSection: (section) => set({ activeSection: section }),
    setFilter: (filter) => set({ projectFilter: filter }),
    toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
    closeMenu: () => set({ isMenuOpen: false }),
}));
