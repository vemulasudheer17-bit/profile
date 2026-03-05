import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import usePortfolioStore from '../../store/portfolioStore'
import useAdminStore from '../../store/adminStore'

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
}

export default function Education() {
    const education = usePortfolioStore((s) => s.education)
    const isRemoveMode = useAdminStore((s) => s.isRemoveMode)
    const removeElement = usePortfolioStore((s) => s.removeElement)

    const visibleEducation = education.filter((e) => e.visible !== false)

    return (
        <section id="education" className="py-20 lg:py-28">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#2563eb] text-sm font-medium rounded-full border border-blue-100 mb-4">
                        <GraduationCap className="w-4 h-4" />
                        Academic Journey
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                        Education
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    className="relative"
                >
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#2563eb] via-[#0ea5e9] to-[#10b981]" />

                    {visibleEducation.map((entry, index) => (
                        <motion.div
                            key={entry.id}
                            variants={itemVariants}
                            className={`relative flex items-start mb-12 last:mb-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                }`}
                        >
                            <div className="absolute left-6 md:left-1/2 w-4 h-4 -translate-x-1/2 z-10">
                                <motion.div
                                    className="w-4 h-4 rounded-full bg-[#2563eb] border-4 border-white shadow-lg shadow-blue-500/30"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15, type: 'spring' }}
                                />
                            </div>

                            <div
                                className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                                    }`}
                            >
                                <motion.div
                                    className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 relative group"
                                    whileHover={{ y: -4 }}
                                >
                                    {isRemoveMode && (
                                        <button
                                            onClick={() => removeElement('education', entry.id)}
                                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-red-600 z-10"
                                        >
                                            ✕
                                        </button>
                                    )}

                                    <span className="inline-block px-3 py-1 bg-blue-50 text-[#2563eb] text-xs font-semibold rounded-full mb-3">
                                        {entry.year}
                                    </span>
                                    <h3 className="text-lg font-bold text-[#0f1f3d] font-[var(--font-heading)] mb-1">
                                        {entry.degree}
                                    </h3>
                                    <p className="text-sm text-[#7a90ab] mb-3">{entry.school}</p>
                                    <p className="text-sm text-[#3d5068] leading-relaxed mb-3">
                                        {entry.description}
                                    </p>
                                    <span className="inline-block px-3 py-1 bg-emerald-50 text-[#10b981] text-xs font-semibold rounded-full border border-emerald-100">
                                        {entry.grade}
                                    </span>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
