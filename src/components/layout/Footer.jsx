import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, ArrowUp, Heart } from 'lucide-react'
import { smoothScrollTo } from '../../utils/helpers'

const socialLinks = [
    { icon: Github, href: 'https://github.com/vemula-sudheer', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/vemula-sudheer', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: 'mailto:sudheer@email.com', label: 'Email' },
]

export default function Footer() {
    return (
        <footer className="bg-[#0f1f3d] text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2563eb] rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0ea5e9] rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
                <div className="flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-8"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] flex items-center justify-center text-white font-bold text-lg font-[var(--font-heading)] mx-auto mb-4">
                            VS
                        </div>
                        <h3 className="text-2xl font-bold font-[var(--font-heading)] text-white mb-2">
                            Vemula Sudheer
                        </h3>
                        <p className="text-blue-200/70 max-w-md">
                            Building modern web experiences with clean code and creative design.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="flex items-center gap-4 mb-10"
                    >
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-blue-200 hover:bg-[#2563eb] hover:text-white transition-all duration-300"
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <social.icon className="w-5 h-5" />
                            </motion.a>
                        ))}
                    </motion.div>

                    <div className="w-full border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-blue-200/50 flex items-center gap-1">
                            Built with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> using React,
                            Tailwind & Framer Motion
                        </p>
                        <p className="text-sm text-blue-200/50">
                            © {new Date().getFullYear()} Vemula Sudheer. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>

            <motion.button
                onClick={() => smoothScrollTo('hero')}
                className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-[#2563eb] text-white shadow-xl shadow-blue-500/30 flex items-center justify-center cursor-pointer hover:bg-[#1d4ed8] transition-colors"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
            >
                <ArrowUp className="w-5 h-5" />
            </motion.button>
        </footer>
    )
}
