import { motion } from 'framer-motion'
import useScrollAnimation from '../../hooks/useScrollAnimation'

export default function ProgressBar({ label, percentage, delay = 0 }) {
    const { ref, isInView } = useScrollAnimation(0.3)

    return (
        <div ref={ref} className="mb-5">
            <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#0f1f3d]">{label}</span>
                <span className="text-sm font-semibold text-[#2563eb]">{percentage}%</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#0ea5e9]"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
                    transition={{ duration: 1.2, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
            </div>
        </div>
    )
}
