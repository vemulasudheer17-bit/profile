import { motion } from 'framer-motion'

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    onClick,
    href,
    type = 'button',
    disabled = false,
    className = '',
    icon,
}) {
    const baseClasses =
        'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 cursor-pointer select-none'

    const variants = {
        primary:
            'bg-[#2563eb] text-white hover:bg-[#1d4ed8] shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40',
        secondary:
            'bg-white text-[#0f1f3d] border border-gray-200 hover:border-[#2563eb] hover:text-[#2563eb] shadow-sm',
        ghost: 'text-[#3d5068] hover:text-[#2563eb] hover:bg-blue-50',
        danger: 'bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/25',
        success: 'bg-[#10b981] text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/25',
    }

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-5 py-2.5 text-sm',
        lg: 'px-7 py-3.5 text-base',
    }

    const combinedClasses = `${baseClasses} ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''
        } ${className}`

    const motionProps = {
        whileHover: disabled ? {} : { y: -2 },
        whileTap: disabled ? {} : { scale: 0.97 },
        transition: { type: 'spring', stiffness: 400, damping: 17 },
    }

    if (href) {
        return (
            <motion.a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={combinedClasses}
                {...motionProps}
            >
                {icon && <span>{icon}</span>}
                {children}
            </motion.a>
        )
    }

    return (
        <motion.button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={combinedClasses}
            {...motionProps}
        >
            {icon && <span>{icon}</span>}
            {children}
        </motion.button>
    )
}
