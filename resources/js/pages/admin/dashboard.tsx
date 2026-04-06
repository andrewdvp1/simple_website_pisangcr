import { Head } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';

interface Props {
    stats: { feedbacks: number; unread: number; menuItems: number };
}

export default function AdminDashboard({ stats }: Props) {
    return (
        <>
            <Head title="Admin Dashboard" />
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
                <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <p className="text-sm text-gray-500">Total Pesan Masuk</p>
                        <p className="mt-1 text-4xl font-bold text-orange-500">{stats.feedbacks}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <p className="text-sm text-gray-500">Pesan Belum Dibaca</p>
                        <p className="mt-1 text-4xl font-bold text-red-500">{stats.unread}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-6 shadow">
                        <p className="text-sm text-gray-500">Total Menu</p>
                        <p className="mt-1 text-4xl font-bold text-green-500">{stats.menuItems}</p>
                    </div>
                </div>
                <div className="rounded-2xl bg-white p-6 shadow">
                    <p className="text-gray-600">Selamat datang di panel admin Pisang Crispy Juwara. Gunakan menu di sebelah kiri untuk mengelola konten website.</p>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;
