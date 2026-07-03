import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles, MapPin, Star, Clock, Play, Zap, PartyPopper } from "lucide-react";
import { fetchBranches, fetchGames, fetchTestimonials, fetchUpcoming } from "@/lib/api";

const HERO_IMG = "https://images.unsplash.com/photo-1558271697-dd9f331ca8b3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1920";

function isOpenNow(open, close) {
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
    const o = toMin(open); let c = toMin(close);
    if (c === 0) c = 24 * 60;
    if (c > o) return mins >= o && mins < c;
    return mins >= o || mins < c;
}

export default function Home() {
    const [branches, setBranches] = useState([]);
    const [games, setGames] = useState([]);
    const [testimonials, setTestimonials] = useState([]);
    const [upcoming, setUpcoming] = useState([]);

    useEffect(() => {
        fetchBranches().then(setBranches).catch(() => {});
        fetchGames().then(setGames).catch(() => {});
        fetchTestimonials().then(setTestimonials).catch(() => {});
        fetchUpcoming().then(setUpcoming).catch(() => {});
    }, []);

    return (
        <div data-testid="home-page">
            {/* HERO with prominent branch selection */}
            <section className="relative min-h-screen flex items-end overflow-hidden goi-noise" data-testid="hero-section">
                <img src={HERO_IMG} alt="Arcade" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
                <div className="absolute inset-0 goi-grid-bg opacity-40" />

                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pb-20 pt-32 w-full">
                    <div className="max-w-4xl">
                        <div className="goi-overline mb-4 flex items-center gap-2">
                            <Sparkles className="w-3.5 h-3.5" /> India's Premium Game Zone
                        </div>
                        <h1 className="font-display font-black uppercase text-5xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-tighter mb-4">
                            Level up your <span className="text-brand-magenta">weekend</span>.
                        </h1>
                        <p className="text-base sm:text-lg text-white/70 max-w-2xl mb-6 leading-relaxed">
                            60+ arcade cabinets. Next-gen VR. Bowling. Racing sims. Kids rides — across Jalandhar, Amritsar, Zirakpur & Pune.
                        </p>

                        {/* Prominent branch selector — top of homepage */}
                        <div className="goi-glass rounded-2xl p-5 mb-6" data-testid="hero-branch-selector">
                            <div className="flex items-center gap-2 mb-3">
                                <MapPin className="w-4 h-4 text-brand-cyan" />
                                <span className="text-[11px] tracking-widest uppercase text-brand-cyan font-bold">1 · Pick your branch</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {["jalandhar", "amritsar", "zirakpur", "pune"].map((slug) => {
                                    const b = branches.find((x) => x.slug === slug);
                                    const open = b ? isOpenNow(b.timings.open, b.timings.close) : false;
                                    return (
                                        <Link key={slug} to={`/branches/${slug}`} data-testid={`hero-branch-${slug}`} className="group flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-brand-magenta hover:bg-brand-magenta/10 transition">
                                            <div className="text-left">
                                                <div className="font-display font-bold text-sm text-white group-hover:text-brand-magenta">
                                                    {slug.charAt(0).toUpperCase() + slug.slice(1)}
                                                </div>
                                                <div className="flex items-center gap-1 mt-0.5">
                                                    <span className={`w-1.5 h-1.5 rounded-full ${open ? "bg-brand-lime" : "bg-red-400"} animate-pulse`}></span>
                                                    <span className={`text-[10px] tracking-widest uppercase font-bold ${open ? "text-brand-lime" : "text-red-400"}`}>{open ? "Open" : "Closed"}</span>
                                                </div>
                                            </div>
                                            <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-brand-magenta" />
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Link to="/booking" data-testid="hero-book-party-btn" className="goi-btn-primary">
                                Book Your Party <ArrowUpRight className="w-4 h-4" />
                            </Link>
                            <Link to="/games" data-testid="hero-view-games-btn" className="goi-btn-outline">
                                <Play className="w-4 h-4" /> Explore Games
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* MARQUEE */}
            <section className="border-y border-white/10 py-6 bg-brand-surface">
                <div className="marquee">
                    <div className="marquee-track font-display font-black text-2xl sm:text-4xl uppercase tracking-tight">
                        {Array.from({ length: 2 }).map((_, i) => (
                            <div key={i} className="flex gap-12 shrink-0">
                                {["Epic Fun", "Neon Vibes", "Level Up", "Play Together", "Win Big", "Game On"].map((t) => (
                                    <span key={t + i} className="flex items-center gap-8">
                                        <span className="text-white">{t}</span>
                                        <span className="text-brand-magenta">✦</span>
                                    </span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 2 · UPCOMING BRANCHES */}
            <section className="py-24 md:py-32 px-6 md:px-10 max-w-7xl mx-auto" data-testid="upcoming-section">
                <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <div className="goi-overline mb-4">2 · Coming soon</div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl">Expanding across India.</h2>
                    </div>
                    <Link to="/upcoming-stores" className="goi-btn-outline text-sm">All upcoming <ArrowUpRight className="w-4 h-4" /></Link>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {upcoming.map((s) => (
                        <div key={s.id || s.slug} className="goi-card rounded-2xl overflow-hidden" data-testid={`upcoming-preview-${s.slug}`}>
                            <div className="relative h-40 overflow-hidden">
                                <img src={s.image} alt={s.city} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/60" />
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                    <div className="text-[10px] tracking-widest text-brand-cyan uppercase mb-1">Coming Soon</div>
                                    <div className="font-display font-black text-2xl">{s.city}</div>
                                </div>
                            </div>
                            <div className="p-5">
                                <div className="flex items-center justify-between text-xs mb-3">
                                    <span className="text-white/50">{s.expected}</span>
                                    <span className="text-brand-cyan font-bold">{s.progress}%</span>
                                </div>
                                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-brand-magenta" style={{ width: `${s.progress}%` }} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 3 · GAMES GALLERY */}
            <section className="py-24 md:py-32 bg-brand-surface" data-testid="games-gallery-section">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                        <div>
                            <div className="goi-overline mb-4">3 · Games gallery</div>
                            <h2 className="font-display font-black text-4xl sm:text-5xl">Play the hits.</h2>
                            <p className="text-white/60 mt-3">All games available across our branches.</p>
                        </div>
                        <Link to="/games" className="goi-btn-outline text-sm">All games <ArrowUpRight className="w-4 h-4" /></Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {games.map((g, i) => (
                            <Link
                                key={g.id || g.slug}
                                to="/games"
                                data-testid={`home-game-${g.slug}`}
                                className={`goi-card rounded-2xl overflow-hidden group relative ${i === 0 ? "col-span-2 md:col-span-1 row-span-2 md:row-span-1" : ""}`}
                            >
                                <div className="aspect-[4/3] relative overflow-hidden">
                                    <img src={g.image} alt={g.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                                    <div className="absolute top-3 left-3 px-2 py-1 rounded-full text-[9px] tracking-widest uppercase bg-brand-magenta text-white font-bold">{g.category}</div>
                                    <div className="absolute bottom-3 left-3 right-3">
                                        <div className="font-display font-bold text-lg leading-tight">{g.name}</div>
                                        <div className="text-[11px] text-white/60 mt-1">Age {g.min_age}+ · {g.credits} credits</div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4 · CUSTOMER REVIEWS */}
            <section className="py-24 md:py-32 px-6 md:px-10 max-w-7xl mx-auto" data-testid="testimonials-section">
                <div className="mb-12 max-w-2xl">
                    <div className="goi-overline mb-4">4 · Loved by families</div>
                    <h2 className="font-display font-black text-4xl sm:text-5xl">4.8★ · 12,000+ reviews.</h2>
                    <p className="text-white/60 mt-3">What our guests are saying about Game On India.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {testimonials.map((t, i) => (
                        <div key={t.id || i} className="goi-glass rounded-2xl p-6" data-testid={`testimonial-${i}`}>
                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: t.rating }).map((_, j) => (
                                    <Star key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-white/80 leading-relaxed mb-6">"{t.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-brand-magenta/20 border border-brand-magenta/40 flex items-center justify-center font-bold text-brand-magenta">
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="font-semibold text-sm">{t.name}</div>
                                    <div className="text-xs text-white/40">{t.city}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 md:py-32 px-6 md:px-10" data-testid="cta-section">
                <div className="max-w-6xl mx-auto goi-card rounded-3xl p-10 md:p-16 relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-magenta/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-cyan/20 rounded-full blur-3xl" />
                    <div className="relative grid md:grid-cols-2 gap-10 items-center">
                        <div>
                            <PartyPopper className="w-10 h-10 text-brand-magenta mb-6" />
                            <h2 className="font-display font-black text-4xl sm:text-5xl mb-4 leading-[1.05]">Ready to make it unforgettable?</h2>
                            <p className="text-white/70 mb-8 text-lg">Book your party in under 60 seconds. Our team confirms within 2 hours.</p>
                            <div className="flex flex-wrap gap-3">
                                <Link to="/booking" data-testid="cta-book-btn" className="goi-btn-primary">Book Now <Zap className="w-4 h-4" /></Link>
                                <Link to="/contact" data-testid="cta-contact-btn" className="goi-btn-outline">Talk to us</Link>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <img src="https://images.pexels.com/photos/29506612/pexels-photo-29506612.jpeg?w=800" alt="celebration" className="rounded-2xl w-full" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
