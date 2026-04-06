import { Head, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';

interface FeedbackItem {
    id: number;
    name: string;
    email: string;
    message: string;
    is_read: boolean;
    created_at: string;
}

interface Props {
    feedbacks: FeedbackItem[];
}

export default function AdminFeedback({ feedbacks }: Props) {
    const { flash } = usePage().props as { flash?: { success?: string } };

    const handleReply = (feedback: FeedbackItem) => {
        const subject = encodeURIComponent('Terima Kasih atas Kritik dan Saran Anda - Pisang Crispy Juwara');
        const body = encodeURIComponent(
            `Halo ${feedback.name},\n\nTerima kasih telah mengirimkan kritik dan saran kepada kami. Kami sangat menghargai masukan Anda.\n\nPesan Anda:\n"${feedback.message}"\n\nKami akan terus berusaha meningkatkan kualitas produk dan layanan kami.\n\nSalam hangat,\nTim Pisang Crispy Juwara`
        );
        window.open(`https://mail.google.com/mail/?view=cm&to=${feedback.email}&su=${subject}&body=${body}`, '_blank');
        if (!feedback.is_read) router.patch(`/kelola-pcj/pesan/${feedback.id}/read`);
    };

    const handleDelete = (id: number) => {
        if (confirm('Hapus pesan ini?')) router.delete(`/kelola-pcj/pesan/${id}`);
    };

    const handleMarkRead = (id: number) => {
        router.patch(`/kelola-pcj/pesan/${id}/read`);
    };

    return (
        <>
            <Head title="Admin - Kritik & Saran" />
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Kritik & Saran</h2>
                {flash?.success && <div className="rounded-xl bg-green-50 p-3 text-sm text-green-700">{flash.success}</div>}
                {feedbacks.length === 0 ? (
                    <div className="rounded-2xl bg-white p-12 text-center shadow">
                        <div className="text-5xl">💬</div>
                        <p className="mt-3 text-gray-500">Belum ada pesan masuk</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {feedbacks.map((fb) => (
                            <div key={fb.id}
                                className={`rounded-2xl bg-white p-5 shadow ${!fb.is_read ? 'border-l-4 border-orange-400' : ''}`}>
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold text-gray-800">{fb.name}</p>
                                            {!fb.is_read && (
                                                <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs text-orange-600">Baru</span>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-500">{fb.email}</p>
                                        <p className="mt-3 text-gray-700">{fb.message}</p>
                                        <p className="mt-2 text-xs text-gray-400">
                                            {new Date(fb.created_at).toLocaleDateString('id-ID', {
                                                day: 'numeric', month: 'long', year: 'numeric',
                                                hour: '2-digit', minute: '2-digit',
                                            })}
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 flex-col gap-2">
                                        <button onClick={() => handleReply(fb)}
                                            className="rounded-lg bg-green-500 px-4 py-2 text-sm text-white hover:bg-green-600">
                                            Balas
                                        </button>
                                        {!fb.is_read && (
                                            <button onClick={() => handleMarkRead(fb.id)}
                                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                                Tandai Dibaca
                                            </button>
                                        )}
                                        <button onClick={() => handleDelete(fb.id)}
                                            className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600 hover:bg-red-100">
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

AdminFeedback.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;
