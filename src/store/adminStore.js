import { create } from 'zustand'

const useAdminStore = create((set) => ({
    isLoggedIn: false,
    isLoginModalOpen: false,
    isPanelOpen: false,
    activeTab: 'general',
    isRemoveMode: false,
    apiKey: '',

    openLoginModal: () => set({ isLoginModalOpen: true }),
    closeLoginModal: () => set({ isLoginModalOpen: false }),

    login: () => set({ isLoggedIn: true, isLoginModalOpen: false, isPanelOpen: true }),
    logout: () => set({ isLoggedIn: false, isPanelOpen: false, isRemoveMode: false }),

    togglePanel: () => set((s) => ({ isPanelOpen: !s.isPanelOpen })),
    openPanel: () => set({ isPanelOpen: true }),
    closePanel: () => set({ isPanelOpen: false }),

    setActiveTab: (tab) => set({ activeTab: tab }),

    toggleRemoveMode: () => set((s) => ({ isRemoveMode: !s.isRemoveMode })),
    disableRemoveMode: () => set({ isRemoveMode: false }),

    setApiKey: (key) => set({ apiKey: key }),
}))

export default useAdminStore
