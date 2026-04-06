import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const navItems = [
    { href: '/kelola-pcj', label: 'Dashboard', icon: '📊' },
    { href: '/kelola-pcj/hero', label: 'Hero Slider', icon: '🖼️' },
    { href: '/kelola-pcj/promo', label: 'Promo Slider', icon: '🎁' },
    { href: '/kelola-pcj/tentang', label: 'Tentang Usaha', icon: '📝' },
    { href: '/kelola-pcj/katalog', label: 'Katalog Menu', icon: '🍌' },
    { href: '/kelola-pcj/kontak', label: 'Kontak', icon: '📞' },
    { href: '/kelola-pcj/pesan', label: 'Kritik & Saran', icon: '💬' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { url } = usePage();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-100 text-gray-900 [color-scheme:light]">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-gray-900 text-white transition-transform duration-200 md:relative md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="flex items-center gap-2 border-b border-gray-700 px-6 py-5">
                    <span className="text-xl">🍌</span>
                    <div>
                        <p className="text-sm font-bold">PCJ Admin</p>
                        <p className="text-xs text-gray-400">Panel Pengelola</p>
                    </div>
                </div>
                <nav className="mt-4 px-3">
                    {navItems.map((item) => {
                        const isActive = url === item.href || (item.href !== '/kelola-pcj' && url.startsWith(item.href));
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setSidebarOpen(false)}
                                className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition ${isActive ? 'bg-orange-500 text-white' : 'text-gray-300 hover:bg-gray-800'}`}
                            >
                                <span>{item.icon}</span>
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
                <div className="absolute bottom-0 w-full border-t border-gray-700 p-4">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"
                    >
                        <span>🌐</span> Lihat Website
                    </Link>
                </div>
            </aside>

            {/* Overlay mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/50 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main content */}
            <div className="flex flex-1 flex-col overflow-hidden">
                <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
                    <button
                        className="md:hidden"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Buka menu"
                    >
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <h1 className="text-lg font-semibold text-gray-800">Panel Admin</h1>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600 hover:bg-red-100"
                    >
                        Keluar
                    </Link>
                </header>
                <main className="flex-1 overflow-auto p-6">{children}</main>
            </div>
        </div>
    );
}
