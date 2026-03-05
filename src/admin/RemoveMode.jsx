import { motion } from 'framer-motion'
import { X, Undo2, AlertTriangle } from 'lucide-react'
import useAdminStore from '../store/adminStore'
import usePortfolioStore from '../store/portfolioStore'

export default function RemoveMode() {
    const isRemoveMode = useAdminStore((s) => s.isRemoveMode)
    const disableRemoveMode = useAdminStore((s) => s.disableRemoveMode)
    const removedElements = usePortfolioStore((s) => s.removedElements)
    const undoLastRemove = usePortfolioStore((s) => s.undoLastRemove)

    if (!isRemoveMode) return null

    return (
        <motion.div
            initial={{ y: -60 }}
            animate={{ y: 0 }}
            exit={{ y: -60 }}
            className="fixed top-0 left-0 right-0 z-[55] bg-red-500 text-white py-3 px-4 shadow-lg shadow-red-500/30"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="text-sm font-semibold">
                        Remove Mode Active — Hover over elements and click ✕ to remove
                    </span>
                    <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs font-bold">
                        {removedElements.length} removed
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    {removedElements.length > 0 && (
                        <button
                            onClick={undoLastRemove}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors cursor-pointer"
                        >
                            <Undo2 className="w-4 h-4" />
                            Undo
                        </button>
                    )}
                    <button
                        onClick={disableRemoveMode}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-red-500 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                        Exit
                    </button>
                </div>
            </div>
        </motion.div>
    )
}
