import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Shield, MessageCircle } from 'lucide-react'
import { smoothScrollTo } from '../../utils/helpers'
import useAdminStore from '../../store/adminStore'
import useChatStore from '../../store/chatStore'

const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Education', id: 'education' },
    { label: 'Certificates', id: 'certificates' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')

    const isLoggedIn = useAdminStore((s) => s.isLoggedIn)
    const openLoginModal = useAdminStore((s) => s.openLoginModal)
    const openPanel = useAdminStore((s) => s.openPanel)
    const toggleChat = useChatStore((s) => s.toggleChat)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30)

            const sections = navLinks.map((link) => ({
                id: link.id,
                el: document.getElementById(link.id),
            }))

            let current = ''
            for (const section of sections) {
                if (section.el) {
                    const rect = section.el.getBoundingClientRect()
                    if (rect.top <= 150) {
                        current = section.id
                    }
                }
            }
            setActiveSection(current)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleNavClick = (id) => {
        smoothScrollTo(id)
        setMobileOpen(false)
    }

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                        ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-gray-100/50'
                        : 'bg-transparent'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 lg:h-20">
                        <motion.button
                            onClick={() => smoothScrollTo('hero')}
                            className="flex items-center gap-2 cursor-pointer"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] flex items-center justify-center text-white font-bold text-sm font-[var(--font-heading)]">
                                VS
                            </div>
                            <span className="text-lg font-bold text-[#0f1f3d] font-[var(--font-heading)] hidden sm:block">
                                Sudheer
                            </span>
                        </motion.button>

                        <div className="hidden lg:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <button
                                    key={link.id}
                                    onClick={() => handleNavClick(link.id)}
                                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer ${activeSection === link.id
                                            ? 'text-[#2563eb] bg-blue-50'
                                            : 'text-[#3d5068] hover:text-[#2563eb] hover:bg-gray-50'
                                        }`}
                                >
                                    {link.label}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            <motion.button
                                onClick={toggleChat}
                                className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25 cursor-pointer"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <MessageCircle className="w-4 h-4" />
                                <span className="hidden sm:inline">AI Chat</span>
                            </motion.button>

                            <motion.button
                                onClick={isLoggedIn ? openPanel : openLoginModal}
                                className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl border border-gray-200 text-[#3d5068] hover:border-[#2563eb] hover:text-[#2563eb] transition-all cursor-pointer"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Shield className="w-4 h-4" />
                                <span className="hidden sm:inline">Admin</span>
                            </motion.button>

                            <button
                                onClick={() => setMobileOpen(true)}
                                className="lg:hidden p-2 text-[#3d5068] hover:text-[#2563eb] transition-colors cursor-pointer"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-72 bg-white z-50 lg:hidden shadow-2xl"
                        >
                            <div className="flex items-center justify-between p-5 border-b border-gray-100">
                                <span className="text-lg font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                                    Menu
                                </span>
                                <button
                                    onClick={() => setMobileOpen(false)}
                                    className="p-2 text-[#3d5068] hover:text-red-500 transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="p-4 flex flex-col gap-1">
                                {navLinks.map((link, index) => (
                                    <motion.button
                                        key={link.id}
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        onClick={() => handleNavClick(link.id)}
                                        className={`w-full text-left px-4 py-3 text-base font-medium rounded-xl transition-all cursor-pointer ${activeSection === link.id
                                                ? 'text-[#2563eb] bg-blue-50'
                                                : 'text-[#3d5068] hover:text-[#2563eb] hover:bg-gray-50'
                                            }`}
                                    >
                                        {link.label}
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
