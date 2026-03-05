import { motion } from 'framer-motion'
import { Star, GitFork } from 'lucide-react'
import usePortfolioStore from '../../store/portfolioStore'
const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function About() {
    const projects = usePortfolioStore((s) => s.projects)
    const skills = usePortfolioStore((s) => s.skills)
    const pinnedRepos = projects.filter((p) => p.visible).slice(0, 4)

    const languageColors = {
        React: '#61dafb',
        JavaScript: '#f7df1e',
        'Next.js': '#000000',
        Python: '#3776ab',
        Firebase: '#ffca28',
        Stripe: '#635bff',
        PostgreSQL: '#4169e1',
        Vercel: '#000000',
        'Claude API': '#d97706',
        'REST API': '#10b981',
        'OpenWeather API': '#ef4444',
        Kanban: '#8b5cf6',
        Recharts: '#22c55e',
    }

    return (
        <section id="about" className="py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10"
                >
                    {/* Left profile/card removed per user request */}

                    <motion.div variants={itemVariants} className="lg:col-span-12">
                        <div className="mb-8">
                            <h3 className="text-lg font-semibold text-[#0f1f3d] font-[var(--font-heading)] mb-4 flex items-center gap-2">
                                📌 Pinned Repositories
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {pinnedRepos.map((project, index) => (
                                    <motion.div
                                        key={project.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="bg-white rounded-xl border border-gray-100 p-5 hover:border-[#2563eb]/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 group"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">{project.icon}</span>
                                                <h4 className="text-sm font-semibold text-[#2563eb] group-hover:underline">
                                                    {project.name}
                                                </h4>
                                            </div>
                                            <span className="px-2 py-0.5 text-xs bg-gray-50 text-[#7a90ab] rounded-full border border-gray-100">
                                                Public
                                            </span>
                                        </div>
                                        <p className="text-xs text-[#3d5068] leading-relaxed mb-4 line-clamp-2">
                                            {project.description}
                                        </p>
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1.5">
                                                <span
                                                    className="w-3 h-3 rounded-full"
                                                    style={{
                                                        backgroundColor:
                                                            languageColors[project.tags[0]] || '#6b7280',
                                                    }}
                                                />
                                                <span className="text-xs text-[#7a90ab]">{project.tags[0]}</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-xs text-[#7a90ab]">
                                                <Star className="w-3 h-3" />
                                                {project.stars}
                                            </div>
                                            <div className="flex items-center gap-1 text-xs text-[#7a90ab]">
                                                <GitFork className="w-3 h-3" />
                                                {Math.floor(project.stars * 0.4)}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
                            <h3 className="text-lg font-semibold text-[#0f1f3d] font-[var(--font-heading)] mb-4">
                                About Me
                            </h3>
                            <div className="space-y-4 text-sm text-[#3d5068] leading-relaxed">
                                <p>
                                    I'm a passionate React and JavaScript developer based in Hyderabad, India.
                                    With a strong foundation in computer science and a love for building
                                    user-centric web applications, I specialize in creating performant,
                                    accessible, and visually stunning digital experiences.
                                </p>
                                <p>
                                    My journey in tech started during my B.Tech in Computer Science, where I
                                    discovered the power of modern web technologies. Since then, I've built
                                    multiple full-stack applications, earned industry certifications, and
                                    constantly push myself to learn and grow.
                                </p>
                                <p>
                                    When I'm not coding, I'm exploring new technologies, contributing to
                                    open-source projects, and sharing knowledge with the developer community.
                                    I believe in writing clean, maintainable code that solves real-world problems.
                                </p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-[#0f1f3d] font-[var(--font-heading)] mb-4">
                                Skills & Technologies
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skills
                                    .filter((s) => s.visible)
                                    .map((skill, index) => (
                                        <motion.span
                                            key={skill.id}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.04 }}
                                            whileHover={{ y: -3, scale: 1.05 }}
                                            className="px-4 py-2 bg-blue-50 text-[#2563eb] text-sm font-medium rounded-xl border border-blue-100 hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb] transition-all duration-300 cursor-default"
                                        >
                                            {skill.name}
                                        </motion.span>
                                    ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
