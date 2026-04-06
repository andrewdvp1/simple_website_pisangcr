import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

interface HeroSlide {
    id: number;
    title: string;
    subtitle: string | null;
    image_path: string | null;
}

interface PromoSlide {
    id: number;
    title: string;
    description: string | null;
    image_path: string | null;
}

interface About {
    title: string;
    description: string;
    image_path: string | null;
}

interface MenuItemType {
    id: number;
    name: string;
    description: string | null;
    image_path: string | null;
}

interface Contact {
    whatsapp: string | null;
    email: string | null;
    address: string | null;
    gmaps_iframe: string | null;
}

interface Props {
    heroSlides: HeroSlide[];
    promoSlides: PromoSlide[];
    about: About | null;
    menuItems: MenuItemType[];
    contact: Contact | null;
}

function HeroSlider({ slides }: { slides: HeroSlide[] }) {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (slides.length <= 1) return;
        const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    if (!slides.length) {
        return (
            <div className="flex h-[500px] items-center justify-center bg-gradient-to-br from-yellow-400 to-orange-500">
                <div className="text-center text-white">
                    <h1 className="text-5xl font-bold">Pisang Crispy Juwara</h1>
                    <p className="mt-4 text-xl">Renyah, Gurih, dan Lezat!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative h-[500px] overflow-hidden">
            {slides.map((slide, i) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0'}`}
                >
                    {slide.image_path ? (
                        <img
                            src={`/storage/${slide.image_path}`}
                            alt={slide.title}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="h-full w-full bg-gradient-to-br from-yellow-400 to-orange-500" />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <div className="text-center text-white">
                            <h1 className="text-4xl font-bold drop-shadow-lg md:text-5xl">{slide.title}</h1>
                            {slide.subtitle && <p className="mt-3 text-lg drop-shadow md:text-xl">{slide.subtitle}</p>}
                        </div>
                    </div>
                </div>
            ))}
            {slides.length > 1 && (
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            className={`h-2.5 w-2.5 rounded-full transition-all ${i === current ? 'w-6 bg-white' : 'bg-white/50'}`}
                            aria-label={`Slide ${i + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

function PromoSlider({ slides }: { slides: PromoSlide[] }) {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (slides.length <= 1) return;
        const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 4000);
        return () => clearInterval(timer);
    }, [slides.length]);

    if (!slides.length) return null;

    return (
        <div className="relative overflow-hidden rounded-2xl">
            <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {slides.map((slide) => (
                    <div key={slide.id} className="min-w-full">
                        {slide.image_path ? (
                            <div className="relative h-64 md:h-80">
                                <img
                                    src={`/storage/${slide.image_path}`}
                                    alt={slide.title}
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-white">
                                    <h3 className="text-2xl font-bold">{slide.title}</h3>
                                    {slide.description && <p className="mt-2">{slide.description}</p>}
                                </div>
                            </div>
                        ) : (
                            <div className="flex h-64 flex-col items-center justify-center rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 p-8 text-center text-white md:h-80">
                                <h3 className="text-2xl font-bold">{slide.title}</h3>
                                {slide.description && <p className="mt-2 text-lg">{slide.description}</p>}
                            </div>
                        )}
                    </div>
                ))}
            </div>
            {slides.length > 1 && (
                <>
                    <button
                        onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
                        className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow hover:bg-white"
                        aria-label="Sebelumnya"
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={() => setCurrent((c) => (c + 1) % slides.length)}
                        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow hover:bg-white"
                        aria-label="Berikutnya"
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                className={`h-2 w-2 rounded-full transition-all ${i === current ? 'w-5 bg-white' : 'bg-white/60'}`}
                                aria-label={`Promo ${i + 1}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default function Welcome({ heroSlides, promoSlides, about, menuItems, contact }: Props) {
    const { flash } = usePage().props as { flash?: { success?: string } };
    const [activeSection, setActiveSection] = useState('home');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [feedbackForm, setFeedbackForm] = useState({ name: '', email: '', message: '' });
    const [submitting, setSubmitting] = useState(false);

    const sections = ['home', 'katalog', 'kontak', 'kritik-saran'];
    const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { threshold: 0.3 },
        );
        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setMobileMenuOpen(false);
    };

    const handleFeedbackSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        router.post('/feedback', feedbackForm, {
            onSuccess: () => {
                setFeedbackForm({ name: '', email: '', message: '' });
                setSubmitting(false);
            },
            onError: () => setSubmitting(false),
        });
    };

    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'katalog', label: 'Katalog Menu' },
        { id: 'kontak', label: 'Kontak Kerja Sama' },
        { id: 'kritik-saran', label: 'Kritik & Saran' },
    ];

    return (
        <>
            <Head title="Pisang Crispy Juwara" />

            {/* Navbar */}
            <nav className="fixed top-0 z-50 w-full bg-white/95 shadow-sm backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">🍌</span>
                        <span className="font-bold text-orange-600">Pisang Crispy Juwara</span>
                    </div>
                    {/* Desktop nav */}
                    <ul className="hidden gap-6 md:flex">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <button
                                    onClick={() => scrollTo(item.id)}
                                    className={`text-sm font-medium transition-colors hover:text-orange-500 ${activeSection === item.id ? 'text-orange-500' : 'text-gray-700'}`}
                                >
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
                {mobileMenuOpen && (
                    <div className="border-t bg-white px-4 py-2 md:hidden">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollTo(item.id)}
                                className="block w-full py-2 text-left text-sm font-medium text-gray-700 hover:text-orange-500"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                )}
            </nav>

            <main className="pt-14">
                {/* HOME SECTION */}
                <section id="home">
                    {/* Hero Slider */}
                    <HeroSlider slides={heroSlides} />

                    {/* Tentang Usaha */}
                    <div className="bg-amber-50 py-16">
                        <div className="mx-auto max-w-5xl px-4">
                            <div className="flex flex-col items-center gap-8 md:flex-row">
                                {about?.image_path && (
                                    <img
                                        src={`/storage/${about.image_path}`}
                                        alt="Tentang Kami"
                                        className="h-64 w-full rounded-2xl object-cover shadow-lg md:w-80"
                                    />
                                )}
                                <div className="flex-1">
                                    <h2 className="mb-4 text-3xl font-bold text-orange-700">
                                        {about?.title ?? 'Tentang Kami'}
                                    </h2>
                                    <p className="leading-relaxed text-gray-700">
                                        {about?.description ?? 'Pisang Crispy Juwara hadir untuk memanjakan lidah Anda.'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Promo Slider */}
                    <div className="bg-white py-16">
                        <div className="mx-auto max-w-5xl px-4">
                            <h2 className="mb-8 text-center text-3xl font-bold text-gray-800">Promo Spesial</h2>
                            <PromoSlider slides={promoSlides} />
                        </div>
                    </div>

                    {/* Platform Pemesanan */}
                    <div className="bg-orange-50 py-16">
                        <div className="mx-auto max-w-5xl px-4 text-center">
                            <h2 className="mb-4 text-3xl font-bold text-gray-800">Pesan Sekarang</h2>
                            <p className="mb-10 text-gray-600">Tersedia di platform favorit Anda</p>
                            <div className="flex flex-wrap justify-center gap-6">
                                <a
                                    href="https://gofood.co.id"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 rounded-2xl bg-green-500 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-green-600 hover:shadow-xl"
                                >
                                    <span className="text-2xl">🛵</span> GoFood
                                </a>
                                <a
                                    href="https://food.grab.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 rounded-2xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-green-700 hover:shadow-xl"
                                >
                                    <span className="text-2xl">🚗</span> GrabFood
                                </a>
                                <a
                                    href="https://shopee.co.id/food"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 rounded-2xl bg-orange-500 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-orange-600 hover:shadow-xl"
                                >
                                    <span className="text-2xl">🛍️</span> ShopeeFood
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* KATALOG MENU */}
                <section id="katalog" className="bg-white py-16">
                    <div className="mx-auto max-w-6xl px-4">
                        <h2 className="mb-2 text-center text-3xl font-bold text-gray-800">Katalog Menu</h2>
                        <p className="mb-10 text-center text-gray-500">Pilihan menu lezat kami</p>
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                            {menuItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="h-40 bg-gradient-to-br from-yellow-200 to-orange-200">
                                        {item.image_path ? (
                                            <img
                                                src={`/storage/${item.image_path}`}
                                                alt={item.name}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-5xl">🍌</div>
                                        )}
                                    </div>
                                    <div className="p-3">
                                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                                        {item.description && (
                                            <p className="mt-1 text-xs text-gray-500 line-clamp-2">{item.description}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* KONTAK KERJA SAMA */}
                <section id="kontak" className="bg-amber-50 py-16">
                    <div className="mx-auto max-w-5xl px-4">
                        <h2 className="mb-2 text-center text-3xl font-bold text-gray-800">Kontak Kerja Sama</h2>
                        <p className="mb-10 text-center text-gray-500">Hubungi kami untuk informasi lebih lanjut</p>
                        <div className="grid gap-8 md:grid-cols-2">
                            <div className="space-y-6">
                                {contact?.whatsapp && (
                                    <a
                                        href={`https://wa.me/${contact.whatsapp}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow transition hover:shadow-md"
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl">
                                            📱
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">WhatsApp</p>
                                            <p className="font-semibold text-gray-800">+{contact.whatsapp}</p>
                                        </div>
                                    </a>
                                )}
                                {contact?.email && (
                                    <a
                                        href={`mailto:${contact.email}`}
                                        className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow transition hover:shadow-md"
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-2xl">
                                            ✉️
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Email</p>
                                            <p className="font-semibold text-gray-800">{contact.email}</p>
                                        </div>
                                    </a>
                                )}
                                {contact?.address && (
                                    <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-2xl">
                                            📍
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Alamat</p>
                                            <p className="font-semibold text-gray-800">{contact.address}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="overflow-hidden rounded-2xl shadow">
                                {contact?.gmaps_iframe ? (
                                    <div
                                        className="h-full min-h-64"
                                        dangerouslySetInnerHTML={{ __html: contact.gmaps_iframe }}
                                    />
                                ) : (
                                    <div className="flex h-64 items-center justify-center bg-gray-100 text-gray-400">
                                        <div className="text-center">
                                            <div className="text-4xl">🗺️</div>
                                            <p className="mt-2 text-sm">Peta belum tersedia</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* KRITIK & SARAN */}
                <section id="kritik-saran" className="bg-white py-16">
                    <div className="mx-auto max-w-2xl px-4">
                        <h2 className="mb-2 text-center text-3xl font-bold text-gray-800">Kritik & Saran</h2>
                        <p className="mb-10 text-center text-gray-500">Pendapat Anda sangat berarti bagi kami</p>

                        {flash?.success && (
                            <div className="mb-6 rounded-xl bg-green-50 p-4 text-center text-green-700">
                                {flash.success}
                            </div>
                        )}

                        <form onSubmit={handleFeedbackSubmit} className="space-y-4 rounded-2xl bg-amber-50 p-8 shadow">
                            <div>
                                <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
                                    Nama
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    required
                                    value={feedbackForm.name}
                                    onChange={(e) => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
                                    placeholder="Nama Anda"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={feedbackForm.email}
                                    onChange={(e) => setFeedbackForm({ ...feedbackForm, email: e.target.value })}
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
                                    placeholder="email@contoh.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">
                                    Pesan
                                </label>
                                <textarea
                                    id="message"
                                    required
                                    rows={5}
                                    value={feedbackForm.message}
                                    onChange={(e) => setFeedbackForm({ ...feedbackForm, message: e.target.value })}
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
                                    placeholder="Tulis kritik atau saran Anda di sini..."
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full rounded-xl bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60"
                            >
                                {submitting ? 'Mengirim...' : 'Kirim Pesan'}
                            </button>
                        </form>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-amber-900 py-10 text-amber-100">
                <div className="mx-auto max-w-5xl px-4 text-center">
                    <div className="mb-4 flex items-center justify-center gap-2">
                        <span className="text-2xl">🍌</span>
                        <span className="text-lg font-bold">Pisang Crispy Juwara</span>
                    </div>
                    <div className="mb-5 flex justify-center gap-5">
                        <a
                            href="https://www.tiktok.com/@pisangcrispyjuwara"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 rounded-full bg-amber-800 px-4 py-2 text-sm transition hover:bg-amber-700"
                        >
                            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
                            </svg>
                            @pisangcrispyjuwara
                        </a>
                        <a
                            href="https://www.instagram.com/pisangcrispyjuwara"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 rounded-full bg-amber-800 px-4 py-2 text-sm transition hover:bg-amber-700"
                        >
                            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                            @pisangcrispyjuwara
                        </a>
                    </div>
                    <p className="text-sm text-amber-300">© {new Date().getFullYear()} Pisang Crispy Juwara. All rights reserved.</p>
                </div>
            </footer>
        </>
    );
}
