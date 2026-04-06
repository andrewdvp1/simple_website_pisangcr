import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/layouts/admin-layout';

interface Contact {
    whatsapp: string | null;
    email: string | null;
    address: string | null;
    gmaps_iframe: string | null;
}

interface Props {
    contact: Contact | null;
}

const inputCls = 'w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-300';
const labelCls = 'mb-1 block text-sm font-medium text-gray-700';

export default function AdminContact({ contact }: Props) {
    const { flash } = usePage().props as { flash?: { success?: string } };
    const [form, setForm] = useState({
        whatsapp: contact?.whatsapp ?? '',
        email: contact?.email ?? '',
        address: contact?.address ?? '',
        gmaps_iframe: contact?.gmaps_iframe ?? '',
    });
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        router.post('/kelola-pcj/kontak', form, {
            onSuccess: () => setSubmitting(false),
            onError: () => setSubmitting(false),
        });
    };

    return (
        <>
            <Head title="Admin - Kontak" />
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Informasi Kontak</h2>
                {flash?.success && <div className="rounded-xl bg-green-50 p-3 text-sm text-green-700">{flash.success}</div>}
                <div className="rounded-2xl bg-white p-6 shadow">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className={labelCls}>
                                Nomor WhatsApp
                                <span className="ml-1 text-xs text-gray-400">(format: 628xxx tanpa tanda +)</span>
                            </label>
                            <input type="text" value={form.whatsapp}
                                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                                placeholder="6281234567890" className={inputCls} />
                        </div>
                        <div>
                            <label className={labelCls}>Email</label>
                            <input type="email" value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                placeholder="info@pisangcrispyjuwara.com" className={inputCls} />
                        </div>
                        <div>
                            <label className={labelCls}>Alamat Lengkap</label>
                            <textarea rows={3} value={form.address}
                                onChange={(e) => setForm({ ...form, address: e.target.value })}
                                placeholder="Jl. Contoh No. 123, Kota..." className={inputCls} />
                        </div>
                        <div>
                            <label className={labelCls}>
                                Google Maps Iframe
                                <span className="ml-1 text-xs text-gray-400">(tempel kode embed dari Google Maps)</span>
                            </label>
                            <textarea rows={4} value={form.gmaps_iframe}
                                onChange={(e) => setForm({ ...form, gmaps_iframe: e.target.value })}
                                placeholder='<iframe src="https://www.google.com/maps/embed?..." ...></iframe>'
                                className={`${inputCls} font-mono text-xs`} />
                            {form.gmaps_iframe && (
                                <div className="mt-3 overflow-hidden rounded-xl">
                                    <p className="mb-1 text-xs text-gray-500">Preview:</p>
                                    <div dangerouslySetInnerHTML={{ __html: form.gmaps_iframe }} />
                                </div>
                            )}
                        </div>
                        <button type="submit" disabled={submitting}
                            className="rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60">
                            {submitting ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

AdminContact.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;
