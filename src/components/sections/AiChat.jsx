import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Trash2, Bot, User, Sparkles } from 'lucide-react'
import useChatStore from '../../store/chatStore'
import useAiChat from '../../hooks/useAiChat'

const suggestions = [
    "What are Sudheer's top skills?",
    'Tell me about his projects',
    'What certifications does he have?',
    'What is his education background?',
    "What's his tech stack?",
]

function renderMarkdown(text) {
    if (!text) return text

    let html = text
        .replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
            return `<pre class="bg-gray-900 text-gray-100 rounded-xl p-4 my-3 overflow-x-auto text-sm font-mono"><code>${code.trim()}</code></pre>`
        })
        .replace(/`([^`]+)`/g, '<code class="bg-gray-100 text-[#2563eb] px-1.5 py-0.5 rounded text-sm font-mono">$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-[#0f1f3d]">$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br />')

    return html
}

export default function AiChat() {
    const isOpen = useChatStore((s) => s.isOpen)
    const closeChat = useChatStore((s) => s.closeChat)
    const messages = useChatStore((s) => s.messages)
    const isLoading = useChatStore((s) => s.isLoading)
    const clearChat = useChatStore((s) => s.clearChat)
    const { sendMessage } = useAiChat()
    const [input, setInput] = useState('')
    const messagesEndRef = useRef(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, isLoading])

    const handleSubmit = (e) => {
        e.preventDefault()
        const trimmed = input.trim()
        if (!trimmed || isLoading) return
        sendMessage(trimmed)
        setInput('')
    }

    const handleSuggestion = (suggestion) => {
        if (isLoading) return
        sendMessage(suggestion)
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[60]"
                        onClick={closeChat}
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[440px] h-[600px] bg-white rounded-2xl shadow-2xl shadow-black/20 z-[70] flex flex-col border border-gray-100 overflow-hidden"
                    >
                        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-[#2563eb] to-[#0ea5e9]">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-white">AI Assistant</h3>
                                    <p className="text-xs text-blue-100">Ask me anything about Sudheer</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={clearChat}
                                    className="p-2 text-blue-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                    title="Clear chat"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={closeChat}
                                    className="p-2 text-blue-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-hide">
                            {messages.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] flex items-center justify-center mb-4">
                                        <Bot className="w-8 h-8 text-white" />
                                    </div>
                                    <h4 className="text-lg font-bold text-[#0f1f3d] font-[var(--font-heading)] mb-2">
                                        Hello! 👋
                                    </h4>
                                    <p className="text-sm text-[#7a90ab] mb-6 max-w-xs">
                                        I'm Sudheer's AI assistant. Ask me anything about his skills, projects,
                                        or experience!
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-2">
                                        {suggestions.map((suggestion) => (
                                            <button
                                                key={suggestion}
                                                onClick={() => handleSuggestion(suggestion)}
                                                className="px-3 py-1.5 text-xs font-medium bg-blue-50 text-[#2563eb] rounded-full border border-blue-100 hover:bg-[#2563eb] hover:text-white transition-all cursor-pointer"
                                            >
                                                {suggestion}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                                >
                                    <div
                                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'user'
                                                ? 'bg-[#2563eb] text-white'
                                                : 'bg-gray-100 text-[#3d5068]'
                                            }`}
                                    >
                                        {msg.role === 'user' ? (
                                            <User className="w-3.5 h-3.5" />
                                        ) : (
                                            <Bot className="w-3.5 h-3.5" />
                                        )}
                                    </div>
                                    <div
                                        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === 'user'
                                                ? 'bg-[#2563eb] text-white rounded-br-md'
                                                : 'bg-gray-50 text-[#3d5068] border border-gray-100 rounded-bl-md'
                                            }`}
                                    >
                                        {msg.role === 'assistant' ? (
                                            <div
                                                dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                                            />
                                        ) : (
                                            msg.content
                                        )}
                                    </div>
                                </motion.div>
                            ))}

                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex gap-3"
                                >
                                    <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center">
                                        <Bot className="w-3.5 h-3.5 text-[#3d5068]" />
                                    </div>
                                    <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                                        <span className="w-2 h-2 bg-[#7a90ab] rounded-full animate-bounce" />
                                        <span
                                            className="w-2 h-2 bg-[#7a90ab] rounded-full animate-bounce"
                                            style={{ animationDelay: '0.15s' }}
                                        />
                                        <span
                                            className="w-2 h-2 bg-[#7a90ab] rounded-full animate-bounce"
                                            style={{ animationDelay: '0.3s' }}
                                        />
                                    </div>
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="px-4 py-3 border-t border-gray-100 bg-white"
                        >
                            <div className="flex items-center gap-2 bg-[#f7f9fc] rounded-xl border border-gray-100 px-4 py-2 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-blue-500/10 transition-all">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-transparent text-sm text-[#0f1f3d] placeholder:text-[#7a90ab] outline-none"
                                    disabled={isLoading}
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isLoading}
                                    className="p-2 bg-[#2563eb] text-white rounded-lg disabled:opacity-40 hover:bg-[#1d4ed8] transition-colors cursor-pointer disabled:cursor-not-allowed"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
