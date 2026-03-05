import { motion, AnimatePresence } from 'framer-motion'
import {
    X,
    Settings,
    FolderGit2,
    Award,
    Zap,
    LayoutDashboard,
    LogOut,
    Scissors,
} from 'lucide-react'
import useAdminStore from '../store/adminStore'
import GeneralTab from './tabs/GeneralTab'
import ProjectsTab from './tabs/ProjectsTab'
import CertsTab from './tabs/CertsTab'
import SkillsTab from './tabs/SkillsTab'
import SectionsTab from './tabs/SectionsTab'

const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'sections', label: 'Sections', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'certs', label: 'Certificates', icon: Award },
    { id: 'skills', label: 'Skills', icon: Zap },
]

const tabComponents = {
    general: GeneralTab,
    sections: SectionsTab,
    projects: ProjectsTab,
    certs: CertsTab,
    skills: SkillsTab,
}

export default function AdminPanel() {
    const isPanelOpen = useAdminStore((s) => s.isPanelOpen)
    const closePanel = useAdminStore((s) => s.closePanel)
    const activeTab = useAdminStore((s) => s.activeTab)
    const setActiveTab = useAdminStore((s) => s.setActiveTab)
    const logout = useAdminStore((s) => s.logout)
    const toggleRemoveMode = useAdminStore((s) => s.toggleRemoveMode)
    const isRemoveMode = useAdminStore((s) => s.isRemoveMode)

    const ActiveTabComponent = tabComponents[activeTab] || GeneralTab

    return (
        <AnimatePresence>
            {isPanelOpen && (
                <>
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 bottom-0 w-80 bg-white z-[70] shadow-2xl flex flex-col"
                    >
                        <div className="bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] px-5 py-4 flex items-center justify-between shrink-0">
                            <div>
                                <h3 className="text-lg font-bold text-white font-[var(--font-heading)]">
                                    Admin Panel
                                </h3>
                                <p className="text-xs text-blue-100">Manage your portfolio</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={toggleRemoveMode}
                                    className={`p-2 rounded-lg transition-colors cursor-pointer ${isRemoveMode
                                        ? 'bg-red-500 text-white'
                                        : 'text-blue-100 hover:text-white hover:bg-white/10'
                                        }`}
                                    title="Toggle Remove Mode"
                                >
                                    <Scissors className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={logout}
                                    className="p-2 text-blue-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                    title="Logout"
                                >
                                    <LogOut className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={closePanel}
                                    className="p-2 text-blue-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="flex border-b border-gray-100 px-2 pt-2 shrink-0 overflow-x-auto">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-t-lg transition-all cursor-pointer whitespace-nowrap ${activeTab === tab.id
                                        ? 'text-[#2563eb] bg-blue-50 border-b-2 border-[#2563eb]'
                                        : 'text-[#7a90ab] hover:text-[#3d5068] hover:bg-gray-50'
                                        }`}
                                >
                                    <tab.icon className="w-3.5 h-3.5" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <div className="flex-1 overflow-y-auto p-5">
                            <ActiveTabComponent />
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
