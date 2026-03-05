import { useState } from 'react'
import { Eye, EyeOff, Pencil, Trash2, Plus } from 'lucide-react'
import usePortfolioStore from '../../store/portfolioStore'
import { showToast } from '../../components/ui/Toast'

export default function SkillsTab() {
    const skills = usePortfolioStore((s) => s.skills)
    const addSkill = usePortfolioStore((s) => s.addSkill)
    const updateSkill = usePortfolioStore((s) => s.updateSkill)
    const removeSkill = usePortfolioStore((s) => s.removeSkill)
    const toggleSkillVisibility = usePortfolioStore((s) => s.toggleSkillVisibility)

    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [form, setForm] = useState({ name: '', percentage: 50 })

    const resetForm = () => {
        setForm({ name: '', percentage: 50 })
        setEditingId(null)
        setShowForm(false)
    }

    const handleEdit = (skill) => {
        setForm({ name: skill.name, percentage: skill.percentage })
        setEditingId(skill.id)
        setShowForm(true)
    }

    const handleSubmit = () => {
        if (!form.name.trim()) return

        const data = { name: form.name, percentage: Math.min(100, Math.max(0, parseInt(form.percentage) || 0)) }

        if (editingId) {
            updateSkill(editingId, data)
            showToast('Skill updated!', 'success')
        } else {
            addSkill(data)
            showToast('Skill added!', 'success')
        }
        resetForm()
    }

    const inputClasses =
        'w-full px-3 py-2 bg-[#f7f9fc] border border-gray-200 rounded-lg text-sm text-[#0f1f3d] outline-none focus:border-[#2563eb] transition-all'

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                    Skills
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
                        placeholder="Skill Name"
                        className={inputClasses}
                    />
                    <div>
                        <label className="block text-xs font-medium text-[#7a90ab] mb-1">
                            Proficiency: {form.percentage}%
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={form.percentage}
                            onChange={(e) => setForm((p) => ({ ...p, percentage: parseInt(e.target.value) }))}
                            className="w-full accent-[#2563eb]"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={handleSubmit}
                            className="flex-1 py-2 bg-[#2563eb] text-white text-sm font-semibold rounded-lg hover:bg-[#1d4ed8] transition-colors cursor-pointer"
                        >
                            {editingId ? 'Update' : 'Add Skill'}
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
                {skills.map((skill) => (
                    <div
                        key={skill.id}
                        className={`p-3 rounded-xl border transition-all ${skill.visible ? 'bg-white border-gray-100' : 'bg-gray-50 border-gray-100 opacity-60'
                            }`}
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-[#0f1f3d] truncate">{skill.name}</p>
                            </div>
                            <span className="text-xs font-bold text-[#2563eb] shrink-0">{skill.percentage}%</span>
                            <div className="flex items-center gap-1 shrink-0">
                                <button
                                    onClick={() => handleEdit(skill)}
                                    className="p-1.5 text-[#7a90ab] hover:text-[#2563eb] transition-colors cursor-pointer"
                                >
                                    <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={() => toggleSkillVisibility(skill.id)}
                                    className="p-1.5 text-[#7a90ab] hover:text-[#2563eb] transition-colors cursor-pointer"
                                >
                                    {skill.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                    onClick={() => { removeSkill(skill.id); showToast('Skill deleted', 'info') }}
                                    className="p-1.5 text-[#7a90ab] hover:text-red-500 transition-colors cursor-pointer"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] transition-all duration-500"
                                style={{ width: `${skill.percentage}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
