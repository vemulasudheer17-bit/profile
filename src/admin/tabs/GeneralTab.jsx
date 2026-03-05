import { useState } from 'react'
import usePortfolioStore from '../../store/portfolioStore'
import useAdminStore from '../../store/adminStore'
import { showToast } from '../../components/ui/Toast'

export default function GeneralTab() {
    const owner = usePortfolioStore((s) => s.owner)
    const updateOwner = usePortfolioStore((s) => s.updateOwner)
    const updateStats = usePortfolioStore((s) => s.updateStats)

    const [form, setForm] = useState({
        name: owner.name,
        handle: owner.handle,
        role: owner.role,
        bio: owner.bio,
        subtitle: owner.subtitle,
        location: owner.location,
        email: owner.email,
        github: owner.github,
        linkedin: owner.linkedin,
        website: owner.website || '',
        projects: owner.stats.projects,
        certificates: owner.stats.certificates,
        years: owner.stats.years,
        followers: owner.followers,
        following: owner.following,
        stars: owner.stars,
    })

    const apiKey = useAdminStore((s) => s.apiKey)
    const setApiKey = useAdminStore((s) => s.setApiKey)

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }))
    }

    const handleApply = () => {
        updateOwner({
            name: form.name,
            handle: form.handle,
            role: form.role,
            bio: form.bio,
            subtitle: form.subtitle,
            location: form.location,
            email: form.email,
            github: form.github,
            linkedin: form.linkedin,
            website: form.website,
            followers: parseInt(form.followers) || 0,
            following: parseInt(form.following) || 0,
            stars: parseInt(form.stars) || 0,
        })
        updateStats({
            projects: parseInt(form.projects) || 0,
            certificates: parseInt(form.certificates) || 0,
            years: parseInt(form.years) || 0,
        })
        showToast('Profile updated successfully!', 'success')
    }

    const inputClasses =
        'w-full px-3 py-2 bg-[#f7f9fc] border border-gray-200 rounded-lg text-sm text-[#0f1f3d] outline-none focus:border-[#2563eb] transition-all'

    return (
        <div className="space-y-4">
            <h3 className="text-base font-bold text-[#0f1f3d] font-[var(--font-heading)]">
                General Settings
            </h3>

            {[
                { label: 'Full Name', field: 'name' },
                { label: 'Handle', field: 'handle' },
                { label: 'Role', field: 'role' },
                { label: 'Location', field: 'location' },
                { label: 'Email', field: 'email' },
                { label: 'GitHub URL', field: 'github' },
                { label: 'LinkedIn URL', field: 'linkedin' },
                { label: 'Website', field: 'website' },
            ].map(({ label, field }) => (
                <div key={field}>
                    <label className="block text-xs font-medium text-[#7a90ab] mb-1">{label}</label>
                    <input
                        value={form[field]}
                        onChange={(e) => handleChange(field, e.target.value)}
                        className={inputClasses}
                    />
                </div>
            ))}

            <div>
                <label className="block text-xs font-medium text-[#7a90ab] mb-1">Bio</label>
                <textarea
                    value={form.bio}
                    onChange={(e) => handleChange('bio', e.target.value)}
                    rows={3}
                    className={`${inputClasses} resize-none`}
                />
            </div>

            <div>
                <label className="block text-xs font-medium text-[#7a90ab] mb-1">Subtitle</label>
                <textarea
                    value={form.subtitle}
                    onChange={(e) => handleChange('subtitle', e.target.value)}
                    rows={2}
                    className={`${inputClasses} resize-none`}
                />
            </div>

            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: 'Projects', field: 'projects' },
                    { label: 'Certs', field: 'certificates' },
                    { label: 'Years', field: 'years' },
                ].map(({ label, field }) => (
                    <div key={field}>
                        <label className="block text-xs font-medium text-[#7a90ab] mb-1">{label}</label>
                        <input
                            type="number"
                            value={form[field]}
                            onChange={(e) => handleChange(field, e.target.value)}
                            className={inputClasses}
                        />
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: 'Followers', field: 'followers' },
                    { label: 'Following', field: 'following' },
                    { label: 'Stars', field: 'stars' },
                ].map(({ label, field }) => (
                    <div key={field}>
                        <label className="block text-xs font-medium text-[#7a90ab] mb-1">{label}</label>
                        <input
                            type="number"
                            value={form[field]}
                            onChange={(e) => handleChange(field, e.target.value)}
                            className={inputClasses}
                        />
                    </div>
                ))}
            </div>

            <button
                onClick={handleApply}
                className="w-full py-2.5 bg-[#2563eb] text-white text-sm font-semibold rounded-xl hover:bg-[#1d4ed8] transition-colors cursor-pointer"
            >
                Apply Changes
            </button>

            <div className="mt-4">
                <label className="block text-xs font-medium text-[#7a90ab] mb-1">AI API Key</label>
                <div className="flex gap-2">
                    <input
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="Enter API key for AI service"
                        className={inputClasses}
                    />
                    <button
                        onClick={() => showToast('API key saved', 'success')}
                        className="px-3 py-2 bg-[#10b981] text-white rounded-lg text-sm"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    )
}
