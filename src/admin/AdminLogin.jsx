import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, X, Eye, EyeOff } from 'lucide-react'
import useAdminStore from '../store/adminStore'
import { showToast } from '../components/ui/Toast'
import Button from '../components/ui/Button'

export default function AdminLogin() {
    const isOpen = useAdminStore((s) => s.isLoginModalOpen)
    const closeModal = useAdminStore((s) => s.closeLoginModal)
    const login = useAdminStore((s) => s.login)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        if (username === 'admin' && password === 'admin@2025') {
            login()
            showToast('Welcome back, Admin!', 'success')
            setUsername('')
            setPassword('')
        } else {
            setError('Invalid credentials. Try admin / admin@2025')
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80]"
                        onClick={closeModal}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white rounded-2xl shadow-2xl z-[90] overflow-hidden"
                    >
                        <div className="bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] px-6 py-5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                                    <Shield className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white font-[var(--font-heading)]">
                                        Admin Login
                                    </h3>
                                    <p className="text-xs text-blue-100">Enter your credentials</p>
                                </div>
                            </div>
                            <button
                                onClick={closeModal}
                                className="p-2 text-blue-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="px-4 py-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600"
                                >
                                    {error}
                                </motion.div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-[#0f1f3d] mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter username"
                                    className="w-full px-4 py-3 bg-[#f7f9fc] border border-gray-200 rounded-xl text-sm text-[#0f1f3d] placeholder:text-[#7a90ab] outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/10 transition-all"
                                    autoFocus
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#0f1f3d] mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter password"
                                        className="w-full px-4 py-3 bg-[#f7f9fc] border border-gray-200 rounded-xl text-sm text-[#0f1f3d] placeholder:text-[#7a90ab] outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/10 transition-all pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a90ab] hover:text-[#3d5068] transition-colors cursor-pointer"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            <Button type="submit" variant="primary" size="lg" className="w-full">
                                Sign In
                            </Button>
                        </form>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
