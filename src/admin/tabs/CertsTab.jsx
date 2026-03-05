import { useState } from 'react'
import { Eye, EyeOff, Pencil, Trash2, Plus } from 'lucide-react'
import usePortfolioStore from '../../store/portfolioStore'
import { showToast } from '../../components/ui/Toast'

export default function CertsTab() {
    const certificates = usePortfolioStore((s) => s.certificates)
    const addCertificate = usePortfolioStore((s) => s.addCertificate)
    const updateCertificate = usePortfolioStore((s) => s.updateCertificate)
    const removeCertificate = usePortfolioStore((s) => s.removeCertificate)
    const toggleCertificateVisibility = usePortfolioStore((s) => s.toggleCertificateVisibility)

    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [form, setForm] = useState({
        name: '',
        issuer: '',
        date: '',
        icon: '🏆',
        verifyUrl: '#',
    })

    const resetForm = () => {
        setForm({ name: '', issuer: '', date: '', icon: '🏆', verifyUrl: '#' })
        setEditingId(null)
        setShowForm(false)
    }

    const handleEdit = (cert) => {
        setForm({
            name: cert.name,
            issuer: cert.issuer,
            date: cert.date,
            icon: cert.icon,
            verifyUrl: cert.verifyUrl,
        })
        setEditingId(cert.id)
        setShowForm(true)
    }

    const handleSubmit = () => {
        if (!form.name.trim()) return

        if (editingId) {
            updateCertificate(editingId, form)
            showToast('Certificate updated!', 'success')
        } else {
            addCertificate(form)
            showToast('Certificate added!', 'success')
        }
        resetForm()
    }

    const inputClasses =
        'w-full px-3 py-2 bg-[#f7f9fc] border border-gray-200 rounded-lg text-sm text-[#0f1f3d] outline-none focus:border-[#2563eb] transition-all'

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                    Certificates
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
                        placeholder="Certificate Name"
                        className={inputClasses}
                    />
                    <input
                        value={form.issuer}
                        onChange={(e) => setForm((p) => ({ ...p, issuer: e.target.value }))}
                        placeholder="Issuer"
                        className={inputClasses}
                    />
                    <input
                        value={form.date}
                        onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                        placeholder="Date (e.g., 2024)"
                        className={inputClasses}
                    />
                    <input
                        value={form.icon}
                        onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                        placeholder="Emoji Icon"
                        className={inputClasses}
                    />
                    <input
                        value={form.verifyUrl}
                        onChange={(e) => setForm((p) => ({ ...p, verifyUrl: e.target.value }))}
                        placeholder="Verify URL"
                        className={inputClasses}
                    />
                    <div className="flex gap-2">
                        <button
                            onClick={handleSubmit}
                            className="flex-1 py-2 bg-[#2563eb] text-white text-sm font-semibold rounded-lg hover:bg-[#1d4ed8] transition-colors cursor-pointer"
                        >
                            {editingId ? 'Update' : 'Add Certificate'}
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
                {certificates.map((cert) => (
                    <div
                        key={cert.id}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${cert.visible ? 'bg-white border-gray-100' : 'bg-gray-50 border-gray-100 opacity-60'
                            }`}
                    >
                        <span className="text-xl">{cert.icon}</span>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#0f1f3d] truncate">{cert.name}</p>
                            <p className="text-xs text-[#7a90ab]">
                                {cert.issuer} · {cert.date}
                            </p>
                        </div>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => handleEdit(cert)}
                                className="p-1.5 text-[#7a90ab] hover:text-[#2563eb] transition-colors cursor-pointer"
                            >
                                <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                                onClick={() => toggleCertificateVisibility(cert.id)}
                                className="p-1.5 text-[#7a90ab] hover:text-[#2563eb] transition-colors cursor-pointer"
                            >
                                {cert.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>
                            <button
                                onClick={() => { removeCertificate(cert.id); showToast('Certificate deleted', 'info') }}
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
