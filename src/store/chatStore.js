import { create } from 'zustand'

const useChatStore = create((set) => ({
    messages: [],
    isOpen: false,
    isLoading: false,

    openChat: () => set({ isOpen: true }),
    closeChat: () => set({ isOpen: false }),
    toggleChat: () => set((s) => ({ isOpen: !s.isOpen })),

    addMessage: (message) =>
        set((s) => ({
            messages: [...s.messages, { ...message, id: Date.now(), timestamp: new Date().toISOString() }],
        })),

    setLoading: (loading) => set({ isLoading: loading }),

    clearChat: () => set({ messages: [] }),
}))

export default useChatStore
