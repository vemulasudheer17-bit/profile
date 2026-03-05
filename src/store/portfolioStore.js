import { create } from 'zustand'
import portfolioData from '../data/portfolioData'

const usePortfolioStore = create((set, get) => ({
    ...portfolioData,

    updateOwner: (updates) =>
        set((state) => ({ owner: { ...state.owner, ...updates } })),

    updateStats: (updates) =>
        set((state) => ({
            owner: { ...state.owner, stats: { ...state.owner.stats, ...updates } },
        })),

    setAvatar: (url) =>
        set((state) => ({ owner: { ...state.owner, avatar: url } })),

    // Skills
    addSkill: (skill) =>
        set((state) => ({ skills: [...state.skills, { ...skill, id: `sk${Date.now()}`, visible: true }] })),

    updateSkill: (id, updates) =>
        set((state) => ({
            skills: state.skills.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        })),

    removeSkill: (id) =>
        set((state) => ({ skills: state.skills.filter((s) => s.id !== id) })),

    toggleSkillVisibility: (id) =>
        set((state) => ({
            skills: state.skills.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)),
        })),

    // Education
    addEducation: (entry) =>
        set((state) => ({
            education: [...state.education, { ...entry, id: `ed${Date.now()}`, visible: true }],
        })),

    updateEducation: (id, updates) =>
        set((state) => ({
            education: state.education.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        })),

    removeEducation: (id) =>
        set((state) => ({ education: state.education.filter((e) => e.id !== id) })),

    // Certificates
    addCertificate: (cert) =>
        set((state) => ({
            certificates: [...state.certificates, { ...cert, id: `cert${Date.now()}`, visible: true }],
        })),

    updateCertificate: (id, updates) =>
        set((state) => ({
            certificates: state.certificates.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        })),

    removeCertificate: (id) =>
        set((state) => ({ certificates: state.certificates.filter((c) => c.id !== id) })),

    toggleCertificateVisibility: (id) =>
        set((state) => ({
            certificates: state.certificates.map((c) =>
                c.id === id ? { ...c, visible: !c.visible } : c
            ),
        })),

    // Projects
    addProject: (project) =>
        set((state) => ({
            projects: [...state.projects, { ...project, id: `proj${Date.now()}`, visible: true }],
        })),

    updateProject: (id, updates) =>
        set((state) => ({
            projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),

    removeProject: (id) =>
        set((state) => ({ projects: state.projects.filter((p) => p.id !== id) })),

    toggleProjectVisibility: (id) =>
        set((state) => ({
            projects: state.projects.map((p) =>
                p.id === id ? { ...p, visible: !p.visible } : p
            ),
        })),

    // Section Visibility
    toggleSection: (section) =>
        set((state) => ({
            sections: { ...state.sections, [section]: !state.sections[section] },
        })),

    // Remove element mode
    removedElements: [],
    lastRemoved: null,

    removeElement: (type, id) => {
        const state = get()
        let element = null

        switch (type) {
            case 'skill':
                element = state.skills.find((s) => s.id === id)
                set({ skills: state.skills.filter((s) => s.id !== id) })
                break
            case 'education':
                element = state.education.find((e) => e.id === id)
                set({ education: state.education.filter((e) => e.id !== id) })
                break
            case 'certificate':
                element = state.certificates.find((c) => c.id === id)
                set({ certificates: state.certificates.filter((c) => c.id !== id) })
                break
            case 'project':
                element = state.projects.find((p) => p.id === id)
                set({ projects: state.projects.filter((p) => p.id !== id) })
                break
        }

        if (element) {
            set((s) => ({
                removedElements: [...s.removedElements, { type, element }],
                lastRemoved: { type, element },
            }))
        }
    },

    undoLastRemove: () => {
        const state = get()
        if (!state.lastRemoved) return

        const { type, element } = state.lastRemoved

        switch (type) {
            case 'skill':
                set((s) => ({ skills: [...s.skills, element] }))
                break
            case 'education':
                set((s) => ({ education: [...s.education, element] }))
                break
            case 'certificate':
                set((s) => ({ certificates: [...s.certificates, element] }))
                break
            case 'project':
                set((s) => ({ projects: [...s.projects, element] }))
                break
        }

        set((s) => ({
            removedElements: s.removedElements.slice(0, -1),
            lastRemoved: s.removedElements.length > 1
                ? s.removedElements[s.removedElements.length - 2]
                : null,
        }))
    },
}))

export default usePortfolioStore
