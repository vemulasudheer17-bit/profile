import { motion } from 'framer-motion'
import { FolderGit2, Github, ExternalLink } from 'lucide-react'
import usePortfolioStore from '../../store/portfolioStore'
import useAdminStore from '../../store/adminStore'

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
}

export default function Projects() {
    const projects = usePortfolioStore((s) => s.projects)
    const isRemoveMode = useAdminStore((s) => s.isRemoveMode)
    const removeElement = usePortfolioStore((s) => s.removeElement)

    const visibleProjects = projects.filter((p) => p.visible !== false)

    return (
        <section id="projects" className="py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#2563eb] text-sm font-medium rounded-full border border-blue-100 mb-4">
                        <FolderGit2 className="w-4 h-4" />
                        Featured Work
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                        Projects
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {visibleProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            className="relative group"
                        >
                            <motion.div
                                className="bg-white rounded-2xl border border-gray-100 p-6 h-full flex flex-col hover:border-[#2563eb]/30 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 relative"
                                whileHover={{ y: -6 }}
                                transition={{ type: 'spring', stiffness: 200 }}
                            >
                                {isRemoveMode && (
                                    <button
                                        onClick={() => removeElement('project', project.id)}
                                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-red-600 z-10"
                                    >
                                        ✕
                                    </button>
                                )}

                                <div className="flex items-start justify-between mb-4">
                                    <span className="text-3xl">{project.icon}</span>
                                    <div className="flex items-center gap-2">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-1.5 text-[#7a90ab] hover:text-[#0f1f3d] transition-colors"
                                            aria-label="GitHub"
                                        >
                                            <Github className="w-4.5 h-4.5" />
                                        </a>
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-1.5 text-[#7a90ab] hover:text-[#2563eb] transition-colors"
                                            aria-label="Live Demo"
                                        >
                                            <ExternalLink className="w-4.5 h-4.5" />
                                        </a>
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold text-[#0f1f3d] font-[var(--font-heading)] mb-2">
                                    {project.name}
                                </h3>
                                <p className="text-sm text-[#3d5068] leading-relaxed mb-4 flex-1">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 text-xs font-medium bg-blue-50 text-[#2563eb] rounded-lg border border-blue-100"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
