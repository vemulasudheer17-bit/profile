import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Mail, Github, Linkedin, Twitter, Send, MessageSquare } from 'lucide-react'
import { showToast } from '../ui/Toast'
import Button from '../ui/Button'

const contactLinks = [
    {
        icon: Mail,
        label: 'Email',
        value: 'sudheer@email.com',
        href: 'mailto:sudheer@email.com',
        color: 'bg-red-50 text-red-500',
    },
    {
        icon: Github,
        label: 'GitHub',
        value: 'github.com/vemula-sudheer',
        href: 'https://github.com/vemula-sudheer',
        color: 'bg-gray-100 text-gray-800',
    },
    {
        icon: Linkedin,
        label: 'LinkedIn',
        value: 'linkedin.com/in/vemula-sudheer',
        href: 'https://linkedin.com/in/vemula-sudheer',
        color: 'bg-blue-50 text-[#0077b5]',
    },
    {
        icon: Twitter,
        label: 'Twitter',
        value: '@vemula_sudheer',
        href: '#',
        color: 'bg-sky-50 text-[#1da1f2]',
    },
]

export default function Contact() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm()

    const onSubmit = async (data) => {
        await new Promise((resolve) => setTimeout(resolve, 1000))
        showToast('Message sent successfully! I\'ll get back to you soon.', 'success')
        reset()
    }

    const inputClasses =
        'w-full px-4 py-3 bg-[#f7f9fc] border border-gray-200 rounded-xl text-sm text-[#0f1f3d] placeholder:text-[#7a90ab] outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/10 transition-all'

    return (
        <section id="contact" className="py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#2563eb] text-sm font-medium rounded-full border border-blue-100 mb-4">
                        <MessageSquare className="w-4 h-4" />
                        Get In Touch
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                        Contact Me
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-xl font-bold text-[#0f1f3d] font-[var(--font-heading)] mb-6">
                            Let's Connect
                        </h3>
                        <p className="text-[#3d5068] leading-relaxed mb-8">
                            I'm always interested in hearing about new projects and opportunities.
                            Whether you have a question or just want to say hi, feel free to reach out!
                        </p>

                        <div className="space-y-4">
                            {contactLinks.map((link) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-[#2563eb]/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 group"
                                    whileHover={{ x: 6 }}
                                >
                                    <div
                                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${link.color}`}
                                    >
                                        <link.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[#0f1f3d]">{link.label}</p>
                                        <p className="text-sm text-[#7a90ab] group-hover:text-[#2563eb] transition-colors">
                                            {link.value}
                                        </p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
                            <h3 className="text-xl font-bold text-[#0f1f3d] font-[var(--font-heading)] mb-6">
                                Send a Message
                            </h3>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                                <div>
                                    <input
                                        {...register('name', { required: 'Name is required' })}
                                        placeholder="Your Name"
                                        className={inputClasses}
                                    />
                                    {errors.name && (
                                        <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
                                    )}
                                </div>

                                <div>
                                    <input
                                        {...register('email', {
                                            required: 'Email is required',
                                            pattern: {
                                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                message: 'Invalid email address',
                                            },
                                        })}
                                        placeholder="Your Email"
                                        className={inputClasses}
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                                    )}
                                </div>

                                <div>
                                    <input
                                        {...register('subject', { required: 'Subject is required' })}
                                        placeholder="Subject"
                                        className={inputClasses}
                                    />
                                    {errors.subject && (
                                        <p className="text-xs text-red-500 mt-1">{errors.subject.message}</p>
                                    )}
                                </div>

                                <div>
                                    <textarea
                                        {...register('message', {
                                            required: 'Message is required',
                                            minLength: { value: 10, message: 'At least 10 characters' },
                                        })}
                                        placeholder="Your Message"
                                        rows={5}
                                        className={`${inputClasses} resize-none`}
                                    />
                                    {errors.message && (
                                        <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    className="w-full"
                                    disabled={isSubmitting}
                                    icon={<Send className="w-4 h-4" />}
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
