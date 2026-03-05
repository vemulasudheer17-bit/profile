import { motion } from 'framer-motion'

export default function Card({
    children,
    className = '',
    hover = true,
    glowOnHover = false,
    onClick,
    padding = 'p-6',
}) {
    return (
        <motion.div
            onClick={onClick}
            className={`bg-white rounded-2xl border border-gray-100 ${padding} ${hover
                    ? 'hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300'
                    : ''
                } ${glowOnHover
                    ? 'hover:border-[#2563eb]/30'
                    : ''
                } ${onClick ? 'cursor-pointer' : ''} ${className}`}
            whileHover={hover ? { y: -4, scale: 1.01 } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            {children}
        </motion.div>
    )
}
