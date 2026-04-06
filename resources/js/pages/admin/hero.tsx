import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/layouts/admin-layout';

interface Slide {
    id: number;
    title: string;
    subtitle: string | null;
    image_path: string | null;
    order: number;
    is_active: boolean;
}

interface Props {
    slides: Slide[];
}

const inputCls = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-300';
const labelCls = 'mb-1 block text-sm font-medium text-gray-700';

function SlideForm({ slide, onClose }: { slide?: Slide; onClose: () => void }) {
    const [form, setForm] = useState({
        title: slide?.title ?? '',
        subtitle: slide?.subtitle ?? '',
        order: slide?.order ?? 0,
        is_active: slide?.is_active ?? true,
    });
    const [image, setImage] = useState<File | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        const data = new FormData();
        data.append('title', form.title);
        data.append('subtitle', form.subtitle);
        data.append('order', String(form.order));
        data.append('is_active', form.is_active ? '1' : '0');
        if (image) data.append('image', image);

        const url = slide ? `/kelola-pcj/hero/${slide.id}` : '/kelola-pcj/hero';
        router.post(url, data, {
            onSuccess: () => { onClose(); setSubmitting(false); },
            onError: () => setSubmitting(false),
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                <h3 className="mb-4 text-lg font-bold text-gray-900">{slide ? 'Edit Slide' : 'Tambah Slide'}</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className={labelCls}>Judul</label>
                        <input type="text" required value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                            className={inputCls} />
                    </div>
                    <div>
                        <label className={labelCls}>Subjudul</label>
                        <input type="text" value={form.subtitle}
                            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                            className={inputCls} />
                    </div>
                    <div>
                        <label className={labelCls}>Gambar</label>
                        {slide?.image_path && (
                            <img src={`/storage/${slide.image_path}`} alt="" className="mb-2 h-24 w-full rounded-lg object-cover" />
                        )}
                        <input type="file" accept="image/*"
                            onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                            className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white text-sm text-gray-700 file:mr-3 file:cursor-pointer file:rounded-l-lg file:border-0 file:bg-orange-500 file:px-3 file:py-2 file:text-sm file:text-white file:hover:bg-orange-600" />
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className={labelCls}>Urutan</label>
                            <input type="number" value={form.order}
                                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                                className={inputCls} />
                        </div>
                        <div className="flex items-end gap-2 pb-2">
                            <input type="checkbox" id="is_active" checked={form.is_active}
                                onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                                className="h-4 w-4 accent-orange-500" />
                            <label htmlFor="is_active" className="text-sm text-gray-700">Aktif</label>
                        </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose}
                            className="flex-1 rounded-lg border border-gray-300 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            Batal
                        </button>
                        <button type="submit" disabled={submitting}
                            className="flex-1 rounded-lg bg-orange-500 py-2 text-sm text-white hover:bg-orange-600 disabled:opacity-60">
                            {submitting ? 'Menyimpan...' : 'Simpan'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function AdminHero({ slides }: Props) {
    const { flash } = usePage().props as { flash?: { success?: string } };
    const [showForm, setShowForm] = useState(false);
    const [editSlide, setEditSlide] = useState<Slide | undefined>();

    const handleDelete = (id: number) => {
        if (confirm('Hapus slide ini?')) router.delete(`/kelola-pcj/hero/${id}`);
    };

    return (
        <>
            <Head title="Admin - Hero Slider" />
            {(showForm || editSlide) && (
                <SlideForm slide={editSlide} onClose={() => { setShowForm(false); setEditSlide(undefined); }} />
            )}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800">Hero Slider</h2>
                    <button onClick={() => setShowForm(true)}
                        className="rounded-xl bg-orange-500 px-4 py-2 text-sm text-white hover:bg-orange-600">
                        + Tambah Slide
                    </button>
                </div>
                {flash?.success && (
                    <div className="rounded-xl bg-green-50 p-3 text-sm text-green-700">{flash.success}</div>
                )}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {slides.map((slide) => (
                        <div key={slide.id} className="overflow-hidden rounded-2xl bg-white shadow">
                            <div className="h-36 bg-gradient-to-br from-yellow-200 to-orange-200">
                                {slide.image_path ? (
                                    <img src={`/storage/${slide.image_path}`} alt={slide.title} className="h-full w-full object-cover" />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-4xl">🖼️</div>
                                )}
                            </div>
                            <div className="p-4">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="font-semibold text-gray-800">{slide.title}</p>
                                        {slide.subtitle && <p className="text-sm text-gray-500">{slide.subtitle}</p>}
                                    </div>
                                    <span className={`rounded-full px-2 py-0.5 text-xs ${slide.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                        {slide.is_active ? 'Aktif' : 'Nonaktif'}
                                    </span>
                                </div>
                                <div className="mt-3 flex gap-2">
                                    <button onClick={() => setEditSlide(slide)}
                                        className="flex-1 rounded-lg border border-gray-300 py-1.5 text-sm text-gray-700 hover:bg-gray-50">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(slide.id)}
                                        className="flex-1 rounded-lg bg-red-50 py-1.5 text-sm text-red-600 hover:bg-red-100">
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

AdminHero.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;
