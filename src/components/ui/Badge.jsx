export default function Badge({ children, variant = 'default', className = '' }) {
    const variants = {
        default: 'bg-blue-50 text-[#2563eb] border-blue-100',
        success: 'bg-emerald-50 text-[#10b981] border-emerald-100',
        warning: 'bg-amber-50 text-amber-600 border-amber-100',
        danger: 'bg-red-50 text-red-500 border-red-100',
        muted: 'bg-gray-50 text-[#7a90ab] border-gray-100',
        teal: 'bg-sky-50 text-[#0ea5e9] border-sky-100',
    }

    return (
        <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full border ${variants[variant]} ${className}`}
        >
            {children}
        </span>
    )
}
