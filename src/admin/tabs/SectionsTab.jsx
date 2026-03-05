import { useState } from 'react'
import { Eye, EyeOff, Plus, Pencil, Trash2 } from 'lucide-react'
import usePortfolioStore from '../../store/portfolioStore'
import { showToast } from '../../components/ui/Toast'

const sectionLabels = {
    hero: 'Hero',
    about: 'About',
    education: 'Education',
    certificates: 'Certificates',
    projects: 'Projects',
    skills: 'Skills',
    aiChat: 'AI Chat',
    contact: 'Contact',
}

export default function SectionsTab() {
    const sections = usePortfolioStore((s) => s.sections)
    const toggleSection = usePortfolioStore((s) => s.toggleSection)
    const education = usePortfolioStore((s) => s.education)
    const addEducation = usePortfolioStore((s) => s.addEducation)
    const updateEducation = usePortfolioStore((s) => s.updateEducation)
    const removeEducation = usePortfolioStore((s) => s.removeEducation)

    const [showEduForm, setShowEduForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [form, setForm] = useState({
        year: '',
        degree: '',
        school: '',
        description: '',
        grade: '',
    })

    const resetForm = () => {
        setForm({ year: '', degree: '', school: '', description: '', grade: '' })
        setEditingId(null)
        setShowEduForm(false)
    }

    const handleEdit = (entry) => {
        setForm({
            year: entry.year,
            degree: entry.degree,
            school: entry.school,
            description: entry.description,
            grade: entry.grade,
        })
        setEditingId(entry.id)
        setShowEduForm(true)
    }

    const handleSubmit = () => {
        if (!form.degree.trim()) return
        if (editingId) {
            updateEducation(editingId, form)
            showToast('Education entry updated!', 'success')
        } else {
            addEducation(form)
            showToast('Education entry added!', 'success')
        }
        resetForm()
    }

    const inputClasses =
        'w-full px-3 py-2 bg-[#f7f9fc] border border-gray-200 rounded-lg text-sm text-[#0f1f3d] outline-none focus:border-[#2563eb] transition-all'

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-base font-bold text-[#0f1f3d] font-[var(--font-heading)] mb-4">
                    Section Visibility
                </h3>
                <div className="grid grid-cols-2 gap-2">
                    {Object.entries(sectionLabels).map(([key, label]) => (
                        <button
                            key={key}
                            onClick={() => toggleSection(key)}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer border ${sections[key]
                                    ? 'bg-[#2563eb] text-white border-[#2563eb]'
                                    : 'bg-gray-50 text-[#7a90ab] border-gray-200 hover:border-gray-300'
                                }`}
                        >
                            {sections[key] ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                        Education Entries
                    </h3>
                    <button
                        onClick={() => { resetForm(); setShowEduForm(!showEduForm) }}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-[#2563eb] text-white rounded-lg hover:bg-[#1d4ed8] transition-colors cursor-pointer"
                    >
                        <Plus className="w-3 h-3" />
                        Add
                    </button>
                </div>

                {showEduForm && (
                    <div className="bg-blue-50 rounded-xl p-4 space-y-3 border border-blue-100 mb-4">
                        <input value={form.year} onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))} placeholder="Year Range (e.g., 2021–2025)" className={inputClasses} />
                        <input value={form.degree} onChange={(e) => setForm((p) => ({ ...p, degree: e.target.value }))} placeholder="Degree / Title" className={inputClasses} />
                        <input value={form.school} onChange={(e) => setForm((p) => ({ ...p, school: e.target.value }))} placeholder="School / University" className={inputClasses} />
                        <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} placeholder="Description" rows={2} className={`${inputClasses} resize-none`} />
                        <input value={form.grade} onChange={(e) => setForm((p) => ({ ...p, grade: e.target.value }))} placeholder="Grade (e.g., CGPA 8.7)" className={inputClasses} />
                        <div className="flex gap-2">
                            <button onClick={handleSubmit} className="flex-1 py-2 bg-[#2563eb] text-white text-sm font-semibold rounded-lg hover:bg-[#1d4ed8] transition-colors cursor-pointer">
                                {editingId ? 'Update' : 'Add Entry'}
                            </button>
                            <button onClick={resetForm} className="px-4 py-2 bg-gray-200 text-[#3d5068] text-sm font-semibold rounded-lg hover:bg-gray-300 transition-colors cursor-pointer">
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                <div className="space-y-2">
                    {education.map((entry) => (
                        <div key={entry.id} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100">
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-[#0f1f3d] truncate">{entry.degree}</p>
                                <p className="text-xs text-[#7a90ab]">{entry.school} · {entry.year}</p>
                            </div>
                            <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-50 text-[#10b981] rounded-full">{entry.grade}</span>
                            <div className="flex items-center gap-1">
                                <button onClick={() => handleEdit(entry)} className="p-1.5 text-[#7a90ab] hover:text-[#2563eb] transition-colors cursor-pointer">
                                    <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => { removeEducation(entry.id); showToast('Entry deleted', 'info') }} className="p-1.5 text-[#7a90ab] hover:text-red-500 transition-colors cursor-pointer">
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
