import useAdminStore from '../store/adminStore'

export default function useAdminMode() {
    const isLoggedIn = useAdminStore((s) => s.isLoggedIn)
    const isRemoveMode = useAdminStore((s) => s.isRemoveMode)
    const isPanelOpen = useAdminStore((s) => s.isPanelOpen)
    const toggleRemoveMode = useAdminStore((s) => s.toggleRemoveMode)
    const togglePanel = useAdminStore((s) => s.togglePanel)

    return {
        isLoggedIn,
        isRemoveMode,
        isPanelOpen,
        toggleRemoveMode,
        togglePanel,
    }
}
