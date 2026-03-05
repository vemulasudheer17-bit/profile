import { useCallback } from 'react'
import axios from 'axios'
import useChatStore from '../store/chatStore'
import usePortfolioStore from '../store/portfolioStore'
import useAdminStore from '../store/adminStore'

export default function useAiChat() {
    const addMessage = useChatStore((s) => s.addMessage)
    const setLoading = useChatStore((s) => s.setLoading)
    const messages = useChatStore((s) => s.messages)

    const getSystemPrompt = useCallback(() => {
        const store = usePortfolioStore.getState()
        const { owner, skills, education, certificates, projects } = store

        return `You are an AI assistant embedded in the portfolio website of ${owner.name}. You know everything about this person's profile and can also answer general knowledge questions.

PORTFOLIO DATA:
- Name: ${owner.name}
- Role: ${owner.role}
- Location: ${owner.location}
- Email: ${owner.email}
- Bio: ${owner.bio}

SKILLS:
${skills.map((s) => `- ${s.name}: ${s.percentage}%`).join('\n')}

EDUCATION:
${education.map((e) => `- ${e.degree} at ${e.school} (${e.year}) — ${e.grade}`).join('\n')}

CERTIFICATES:
${certificates.map((c) => `- ${c.name} — ${c.issuer} (${c.date})`).join('\n')}

PROJECTS:
${projects.map((p) => `- ${p.name}: ${p.description} [Tags: ${p.tags.join(', ')}]`).join('\n')}

Instructions:
- For portfolio-related questions, provide detailed answers using the data above.
- For general knowledge questions, answer helpfully and accurately.
- Be friendly, professional, and concise.
- Use markdown formatting in your responses (bold, code blocks, lists).`
    }, [])

    const sendMessage = useCallback(
        async (content) => {
            addMessage({ role: 'user', content })
            setLoading(true)

            try {
                const systemPrompt = getSystemPrompt()
                const chatHistory = useChatStore.getState().messages

                const apiMessages = chatHistory
                    .filter((m) => m.role === 'user' || m.role === 'assistant')
                    .map((m) => ({ role: m.role, content: m.content }))

                const response = await axios.post(
                    'https://api.anthropic.com/v1/messages',
                    {
                        model: 'claude-sonnet-4-20250514',
                        max_tokens: 1024,
                        system: systemPrompt,
                        messages: apiMessages,
                    },
                        {
                            headers: {
                                'Content-Type': 'application/json',
                                'x-api-key': useAdminStore.getState().apiKey || '',
                                'anthropic-version': '2023-06-01',
                                'anthropic-dangerous-direct-browser-access': 'true',
                            },
                        }
                    )

                const assistantContent =
                    response.data?.content?.[0]?.text || 'Sorry, I could not generate a response.'
                addMessage({ role: 'assistant', content: assistantContent })
            } catch (error) {
                console.error('Chat API Error:', error)
                addMessage({
                    role: 'assistant',
                    content:
                        "I'm currently unable to connect to the AI service. Please make sure you've added your API key, or try again later.",
                })
            } finally {
                setLoading(false)
            }
        },
        [addMessage, setLoading, getSystemPrompt]
    )

    return { sendMessage, messages, isLoading: useChatStore((s) => s.isLoading) }
}
