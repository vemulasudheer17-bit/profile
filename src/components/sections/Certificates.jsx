import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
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

export default function Certificates() {
    const certificates = usePortfolioStore((s) => s.certificates)
    const isRemoveMode = useAdminStore((s) => s.isRemoveMode)
    const removeElement = usePortfolioStore((s) => s.removeElement)

    const visibleCerts = certificates.filter((c) => c.visible !== false)

    return (
        <section id="certificates" className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#2563eb] text-sm font-medium rounded-full border border-blue-100 mb-4">
                        <Award className="w-4 h-4" />
                        Professional Growth
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                        Certificates
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {visibleCerts.map((cert) => (
                        <motion.div
                            key={cert.id}
                            variants={itemVariants}
                            className="relative group"
                        >
                            <div className="bg-[#f7f9fc] rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 relative overflow-hidden">
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                                {isRemoveMode && (
                                    <button
                                        onClick={() => removeElement('certificate', cert.id)}
                                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-red-600 z-10"
                                    >
                                        ✕
                                    </button>
                                )}

                                <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring' }}>
                                    <div className="text-4xl mb-4">{cert.icon}</div>
                                    <h3 className="text-base font-bold text-[#0f1f3d] font-[var(--font-heading)] mb-1">
                                        {cert.name}
                                    </h3>
                                    <p className="text-sm text-[#7a90ab] mb-1">{cert.issuer}</p>
                                    <p className="text-xs text-[#7a90ab] mb-4">{cert.date}</p>
                                    <a
                                        href={cert.verifyUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563eb] hover:text-[#1d4ed8] transition-colors"
                                    >
                                        Verify
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
