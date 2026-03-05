import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowRight, MapPin, Briefcase, Code, Sparkles } from 'lucide-react'
import usePortfolioStore from '../../store/portfolioStore'
import Button from '../ui/Button'

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
}

function TypewriterText({ texts, speed = 100, pause = 2000 }) {
    const [currentTextIndex, setCurrentTextIndex] = useState(0)
    const [currentChar, setCurrentChar] = useState(0)
    const [isDeleting, setIsDeleting] = useState(false)
    const [displayedText, setDisplayedText] = useState('')

    useEffect(() => {
        const currentFullText = texts[currentTextIndex]

        const timeout = setTimeout(
            () => {
                if (!isDeleting) {
                    setDisplayedText(currentFullText.substring(0, currentChar + 1))
                    setCurrentChar((prev) => prev + 1)

                    if (currentChar + 1 === currentFullText.length) {
                        setTimeout(() => setIsDeleting(true), pause)
                    }
                } else {
                    setDisplayedText(currentFullText.substring(0, currentChar - 1))
                    setCurrentChar((prev) => prev - 1)

                    if (currentChar - 1 === 0) {
                        setIsDeleting(false)
                        setCurrentTextIndex((prev) => (prev + 1) % texts.length)
                    }
                }
            },
            isDeleting ? speed / 2 : speed
        )

        return () => clearTimeout(timeout)
    }, [currentChar, isDeleting, currentTextIndex, texts, speed, pause])

    return (
        <span>
            {displayedText}
            <span className="animate-pulse text-[#2563eb]">|</span>
        </span>
    )
}

function FloatingCard({ children, className = '', delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay, type: 'spring', stiffness: 80, damping: 15 }}
            className={`bg-white/90 backdrop-blur-md rounded-2xl border border-gray-100 shadow-xl shadow-blue-500/5 p-5 ${className}`}
        >
            {children}
        </motion.div>
    )
}

export default function Hero() {
    const owner = usePortfolioStore((s) => s.owner)
    const roles = usePortfolioStore((s) => s.roles)

    return (
        <section
            id="hero"
            className="min-h-screen flex items-center relative overflow-hidden pt-20"
        >
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-sky-400/10 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-400/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div variants={itemVariants} className="mb-6">
                            <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-[#10b981] text-sm font-medium rounded-full border border-emerald-100">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10b981]" />
                                </span>
                                Available for opportunities
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0f1f3d] font-[var(--font-heading)] leading-tight mb-2"
                        >
                            Hi, I'm{' '}
                            <span className="relative">
                                <span className="bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] bg-clip-text text-transparent">
                                    {owner.name}
                                </span>
                                <motion.span
                                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] rounded-full"
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ delay: 0.8, duration: 0.6 }}
                                />
                            </span>
                        </motion.h1>

                        <motion.div
                            variants={itemVariants}
                            className="text-xl sm:text-2xl text-[#3d5068] font-medium mb-4 h-9"
                        >
                            <TypewriterText texts={roles} />
                        </motion.div>

                        <motion.p
                            variants={itemVariants}
                            className="text-[#7a90ab] text-lg leading-relaxed max-w-lg mb-8"
                        >
                            {owner.subtitle}
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={() =>
                                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                                }
                                icon={<ArrowRight className="w-5 h-5" />}
                            >
                                View My Work
                            </Button>
                            <Button
                                variant="secondary"
                                size="lg"
                                onClick={() =>
                                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                                }
                                icon={<Download className="w-5 h-5" />}
                            >
                                Get In Touch
                            </Button>
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            className="flex items-center gap-8"
                        >
                            {[
                                { value: owner.stats.projects, label: 'Projects' },
                                { value: owner.stats.certificates, label: 'Certificates' },
                                { value: `${owner.stats.years}+`, label: 'Years Exp' },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <div className="text-2xl font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs text-[#7a90ab] font-medium uppercase tracking-wider">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    <div className="hidden lg:flex flex-col gap-5 relative">
                        <FloatingCard delay={0.4} className="ml-auto max-w-xs">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                    <Code className="w-4 h-4 text-[#2563eb]" />
                                </div>
                                <span className="text-sm font-semibold text-[#0f1f3d]">Tech Stack</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {['React', 'Next.js', 'JavaScript', 'Tailwind', 'Node.js', 'Python'].map(
                                    (tech) => (
                                        <span
                                            key={tech}
                                            className="px-2.5 py-1 text-xs font-medium bg-blue-50 text-[#2563eb] rounded-lg"
                                        >
                                            {tech}
                                        </span>
                                    )
                                )}
                            </div>
                        </FloatingCard>

                        <FloatingCard delay={0.6} className="max-w-sm">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                                    <Sparkles className="w-4 h-4 text-purple-500" />
                                </div>
                                <span className="text-sm font-semibold text-[#0f1f3d]">Latest Snippet</span>
                            </div>
                            <div className="bg-[#0f1f3d] rounded-xl p-4 font-mono text-sm">
                                <div className="text-blue-300">
                                    <span className="text-purple-400">const</span>{' '}
                                    <span className="text-sky-300">developer</span>{' '}
                                    <span className="text-gray-400">=</span> {'{'}
                                </div>
                                <div className="text-gray-300 ml-4">
                                    <span className="text-sky-300">name</span>:{' '}
                                    <span className="text-[#10b981]">'Sudheer'</span>,
                                </div>
                                <div className="text-gray-300 ml-4">
                                    <span className="text-sky-300">focus</span>:{' '}
                                    <span className="text-[#10b981]">'React'</span>,
                                </div>
                                <div className="text-gray-300 ml-4">
                                    <span className="text-sky-300">passion</span>:{' '}
                                    <span className="text-[#10b981]">'∞'</span>
                                </div>
                                <div className="text-blue-300">{'}'}</div>
                            </div>
                        </FloatingCard>

                        <FloatingCard delay={0.8} className="ml-auto max-w-xs">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] flex items-center justify-center text-white font-bold text-sm">
                                    VS
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-[#0f1f3d]">{owner.name}</p>
                                    <div className="flex items-center gap-1 text-xs text-[#7a90ab]">
                                        <MapPin className="w-3 h-3" />
                                        {owner.location}
                                    </div>
                                </div>
                                <div className="ml-auto">
                                    <Briefcase className="w-5 h-5 text-[#2563eb]" />
                                </div>
                            </div>
                        </FloatingCard>

                        <motion.div
                            className="absolute -top-8 -left-8 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"
                            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 4, repeat: Infinity }}
                        />
                        <motion.div
                            className="absolute -bottom-8 -right-8 w-32 h-32 bg-sky-500/10 rounded-full blur-xl"
                            animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
                            transition={{ duration: 5, repeat: Infinity }}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
