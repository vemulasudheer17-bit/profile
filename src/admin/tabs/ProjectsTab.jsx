import { useState } from 'react'
import { Eye, EyeOff, Pencil, Trash2, Plus } from 'lucide-react'
import usePortfolioStore from '../../store/portfolioStore'
import { showToast } from '../../components/ui/Toast'

export default function ProjectsTab() {
    const projects = usePortfolioStore((s) => s.projects)
    const addProject = usePortfolioStore((s) => s.addProject)
    const updateProject = usePortfolioStore((s) => s.updateProject)
    const removeProject = usePortfolioStore((s) => s.removeProject)
    const toggleProjectVisibility = usePortfolioStore((s) => s.toggleProjectVisibility)

    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [form, setForm] = useState({
        name: '',
        icon: '📦',
        description: '',
        tags: '',
        github: '#',
        demo: '#',
        stars: 0,
    })

    const resetForm = () => {
        setForm({ name: '', icon: '📦', description: '', tags: '', github: '#', demo: '#', stars: 0 })
        setEditingId(null)
        setShowForm(false)
    }

    const handleEdit = (project) => {
        setForm({
            name: project.name,
            icon: project.icon,
            description: project.description,
            tags: project.tags.join(', '),
            github: project.github,
            demo: project.demo,
            stars: project.stars,
        })
        setEditingId(project.id)
        setShowForm(true)
    }

    const handleSubmit = () => {
        if (!form.name.trim()) return

        const projectData = {
            ...form,
            tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
            stars: parseInt(form.stars) || 0,
        }

        if (editingId) {
            updateProject(editingId, projectData)
            showToast('Project updated!', 'success')
        } else {
            addProject(projectData)
            showToast('Project added!', 'success')
        }
        resetForm()
    }

    const inputClasses =
        'w-full px-3 py-2 bg-[#f7f9fc] border border-gray-200 rounded-lg text-sm text-[#0f1f3d] outline-none focus:border-[#2563eb] transition-all'

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                    Projects
                </h3>
                <button
                    onClick={() => { resetForm(); setShowForm(!showForm) }}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-[#2563eb] text-white rounded-lg hover:bg-[#1d4ed8] transition-colors cursor-pointer"
                >
                    <Plus className="w-3 h-3" />
                    Add
                </button>
            </div>

            {showForm && (
                <div className="bg-blue-50 rounded-xl p-4 space-y-3 border border-blue-100">
                    <input
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Project Name"
                        className={inputClasses}
                    />
                    <input
                        value={form.icon}
                        onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                        placeholder="Emoji Icon"
                        className={inputClasses}
                    />
                    <textarea
                        value={form.description}
                        onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                        placeholder="Description"
                        rows={2}
                        className={`${inputClasses} resize-none`}
                    />
                    <input
                        value={form.tags}
                        onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
                        placeholder="Tags (comma separated)"
                        className={inputClasses}
                    />
                    <input
                        value={form.github}
                        onChange={(e) => setForm((p) => ({ ...p, github: e.target.value }))}
                        placeholder="GitHub URL"
                        className={inputClasses}
                    />
                    <div className="flex gap-2">
                        <button
                            onClick={handleSubmit}
                            className="flex-1 py-2 bg-[#2563eb] text-white text-sm font-semibold rounded-lg hover:bg-[#1d4ed8] transition-colors cursor-pointer"
                        >
                            {editingId ? 'Update' : 'Add Project'}
                        </button>
                        <button
                            onClick={resetForm}
                            className="px-4 py-2 bg-gray-200 text-[#3d5068] text-sm font-semibold rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            <div className="space-y-2">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${project.visible ? 'bg-white border-gray-100' : 'bg-gray-50 border-gray-100 opacity-60'
                            }`}
                    >
                        <span className="text-xl">{project.icon}</span>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#0f1f3d] truncate">{project.name}</p>
                            <p className="text-xs text-[#7a90ab] truncate">{project.tags.join(', ')}</p>
                        </div>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => handleEdit(project)}
                                className="p-1.5 text-[#7a90ab] hover:text-[#2563eb] transition-colors cursor-pointer"
                            >
                                <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                                onClick={() => toggleProjectVisibility(project.id)}
                                className="p-1.5 text-[#7a90ab] hover:text-[#2563eb] transition-colors cursor-pointer"
                            >
                                {project.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>
                            <button
                                onClick={() => { removeProject(project.id); showToast('Project deleted', 'info') }}
                                className="p-1.5 text-[#7a90ab] hover:text-red-500 transition-colors cursor-pointer"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
