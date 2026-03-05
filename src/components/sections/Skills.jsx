import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import usePortfolioStore from '../../store/portfolioStore'
import ProgressBar from '../ui/ProgressBar'

export default function Skills() {
    const skills = usePortfolioStore((s) => s.skills)
    const visibleSkills = skills.filter((s) => s.visible)

    return (
        <section id="skills" className="py-20 lg:py-28 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#2563eb] text-sm font-medium rounded-full border border-blue-100 mb-4">
                        <Zap className="w-4 h-4" />
                        Technical Expertise
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                        Skills & Proficiency
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="bg-[#f7f9fc] rounded-2xl border border-gray-100 p-6 sm:p-8"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                        {visibleSkills.map((skill, index) => (
                            <ProgressBar
                                key={skill.id}
                                label={skill.name}
                                percentage={skill.percentage}
                                delay={index * 0.08}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
