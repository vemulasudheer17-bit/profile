import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, X, AlertTriangle, Info } from 'lucide-react'

const toastState = { listeners: new Set(), show: null }

export function showToast(message, type = 'success', duration = 4000) {
    toastState.listeners.forEach((fn) => fn({ message, type, duration }))
}

export default function Toast() {
    const [toasts, setToasts] = useState([])

    useEffect(() => {
        const listener = ({ message, type, duration }) => {
            const id = Date.now()
            setToasts((prev) => [...prev, { id, message, type }])
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id))
            }, duration)
        }

        toastState.listeners.add(listener)
        return () => toastState.listeners.delete(listener)
    }, [])

    const icons = {
        success: <CheckCircle className="w-5 h-5 text-[#10b981]" />,
        error: <AlertTriangle className="w-5 h-5 text-red-500" />,
        info: <Info className="w-5 h-5 text-[#2563eb]" />,
    }

    const borderColors = {
        success: 'border-l-[#10b981]',
        error: 'border-l-red-500',
        info: 'border-l-[#2563eb]',
    }

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
            <AnimatePresence>
                {toasts.map((toast) => (
                    <motion.div
                        key={toast.id}
                        initial={{ opacity: 0, y: 20, x: 20 }}
                        animate={{ opacity: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, x: 40, scale: 0.95 }}
                        className={`flex items-center gap-3 bg-white rounded-xl shadow-2xl shadow-black/10 border border-gray-100 border-l-4 ${borderColors[toast.type]} px-5 py-4 min-w-[300px] max-w-[420px]`}
                    >
                        {icons[toast.type]}
                        <p className="text-sm text-[#0f1f3d] font-medium flex-1">{toast.message}</p>
                        <button
                            onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    )
}
