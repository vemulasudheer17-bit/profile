export const smoothScrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}

export const generateId = (prefix = 'id') => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

export const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export const truncateText = (text, maxLength = 120) => {
    if (!text || text.length <= maxLength) return text
    return text.substring(0, maxLength).trim() + '...'
}

export const getContributionColor = (level) => {
    const colors = [
        'bg-gray-100',
        'bg-emerald-200',
        'bg-emerald-300',
        'bg-emerald-400',
        'bg-emerald-600',
    ]
    return colors[level] || colors[0]
}

export const generateContributionData = () => {
    const weeks = 13
    const days = 7
    const data = []
    for (let w = 0; w < weeks; w++) {
        const week = []
        for (let d = 0; d < days; d++) {
            week.push(Math.floor(Math.random() * 5))
        }
        data.push(week)
    }
    return data
}

export const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const clampPercentage = (value) => {
    const num = parseInt(value, 10)
    if (isNaN(num)) return 0
    return Math.min(100, Math.max(0, num))
}
