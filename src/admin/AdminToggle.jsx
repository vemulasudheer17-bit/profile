import { LayoutDashboard } from 'lucide-react'
import useAdminStore from '../store/adminStore'

export default function AdminToggle() {
    const isLoggedIn = useAdminStore((s) => s.isLoggedIn)
    const togglePanel = useAdminStore((s) => s.togglePanel)

    if (!isLoggedIn) return null

    return (
        <button
            onClick={togglePanel}
            title="Open Admin Panel"
            aria-label="Open Admin Panel"
            className="fixed right-0 top-1/2 transform -translate-y-1/2 z-[80] flex items-center justify-center w-10 h-28 bg-[#2563eb] text-white rounded-l-full shadow-lg hover:bg-[#1d4ed8]"
        >
            <LayoutDashboard className="w-5 h-5" />
        </button>
    )
}

