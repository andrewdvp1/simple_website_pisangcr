import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/layouts/admin-layout';

interface About {
    title: string;
    description: string;
    image_path: string | null;
}

interface Props {
    about: About | null;
}

const inputCls = 'w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-300';
const labelCls = 'mb-1 block text-sm font-medium text-gray-700';

export default function AdminAbout({ about }: Props) {
    const { flash } = usePage().props as { flash?: { success?: string } };
    const [form, setForm] = useState({
        title: about?.title ?? '',
        description: about?.description ?? '',
    });
    const [image, setImage] = useState<File | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        const data = new FormData();
        data.append('title', form.title);
        data.append('description', form.description);
        if (image) data.append('image', image);

        router.post('/kelola-pcj/tentang', data, {
            onSuccess: () => setSubmitting(false),
            onError: () => setSubmitting(false),
        });
    };

    return (
        <>
            <Head title="Admin - Tentang Usaha" />
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Tentang Usaha</h2>
                {flash?.success && <div className="rounded-xl bg-green-50 p-3 text-sm text-green-700">{flash.success}</div>}
                <div className="rounded-2xl bg-white p-6 shadow">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className={labelCls}>Judul</label>
                            <input type="text" required value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                className={inputCls} />
                        </div>
                        <div>
                            <label className={labelCls}>Deskripsi</label>
                            <textarea required rows={6} value={form.description}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                className={inputCls} />
                        </div>
                        <div>
                            <label className={labelCls}>Gambar</label>
                            {about?.image_path && (
                                <img src={`/storage/${about.image_path}`} alt="Tentang" className="mb-3 h-40 w-full rounded-xl object-cover" />
                            )}
                            <input type="file" accept="image/*"
                                onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                                className="w-full cursor-pointer rounded-xl border border-gray-300 bg-white text-sm text-gray-700 file:mr-3 file:cursor-pointer file:rounded-l-xl file:border-0 file:bg-orange-500 file:px-3 file:py-2.5 file:text-sm file:text-white file:hover:bg-orange-600" />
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

AdminAbout.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;
