import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles, Trophy, Users, Clock, MapPin, Star, ChevronRight, Play, Gift, PartyPopper, Zap } from "lucide-react";import { fetchBranches, fetchGames, fetchPackages, fetchOffers, fetchTestimonials, fetchUpcoming } from "@/lib/api";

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
    const [packages, setPackages] = useState([]);
    const [offers, setOffers] = useState([]);
    const [testimonials, setTestimonials] = useState([]);
    const [upcoming, setUpcoming] = useState([]);

    useEffect(() => {
        fetchBranches().then(setBranches).catch(() => {});
        fetchGames().then((d) => setGames(d.slice(0, 5))).catch(() => {});
        fetchPackages().then(setPackages).catch(() => {});
        fetchOffers().then((d) => setOffers(d.slice(0, 3))).catch(() => {});
        fetchTestimonials().then(setTestimonials).catch(() => {});
        fetchUpcoming().then((d) => setUpcoming(d.slice(0, 4))).catch(() => {});
    }, []);

    return (
        <div data-testid="home-page">
            {/* HERO */}
            <section className="relative min-h-screen flex items-end overflow-hidden goi-noise" data-testid="hero-section">
                <img src={HERO_IMG} alt="Arcade" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
                <div className="absolute inset-0 goi-grid-bg opacity-40" />

                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pb-24 pt-40 w-full">
                    <div className="max-w-4xl">
                        <div className="goi-overline mb-6 flex items-center gap-2">
                            <Sparkles className="w-3.5 h-3.5" /> India's Premium Game Zone
                        </div>
                        <h1 className="font-display font-black uppercase text-5xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-tighter mb-6">
                            Level up your <span className="text-brand-magenta">weekend</span>.
                        </h1>
                        <p className="text-lg sm:text-xl text-white/70 max-w-2xl mb-10 leading-relaxed">
                            60+ arcade cabinets. Next-gen VR. Bowling. Racing sims. Kids rides. All under one neon-lit roof — across Jalandhar, Amritsar, Zirakpur & Pune.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/booking" data-testid="hero-book-party-btn" className="goi-btn-primary">
                                Book Your Party <ArrowUpRight className="w-4 h-4" />
                            </Link>
                            <Link to="/games" data-testid="hero-view-games-btn" className="goi-btn-outline">
                                <Play className="w-4 h-4" /> Explore Games
                            </Link>
                        </div>

                        {/* HERO BRANCH QUICK-SELECT */}
                        <div className="mt-10 goi-glass rounded-2xl p-5 max-w-3xl" data-testid="hero-branch-selector">
                            <div className="flex items-center gap-2 mb-3">
                                <MapPin className="w-4 h-4 text-brand-cyan" />
                                <span className="text-[11px] tracking-widest uppercase text-brand-cyan font-bold">Find your nearest branch</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {["jalandhar", "amritsar", "zirakpur", "pune"].map((slug) => {
                                    const b = branches.find((x) => x.slug === slug);
                                    const open = b ? isOpenNow(b.timings.open, b.timings.close) : false;
                                    return (
                                        <Link
                                            key={slug}
                                            to={`/branches/${slug}`}
                                            data-testid={`hero-branch-${slug}`}
                                            className="group flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-brand-magenta hover:bg-brand-magenta/10 transition"
                                        >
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

                        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
                            {[
                                { v: "4", l: "Branches" },
                                { v: "60+", l: "Games" },
                                { v: "1M+", l: "Happy Guests" },
                                { v: "4.8★", l: "Rating" },
                            ].map((s) => (
                                <div key={s.l}>
                                    <div className="font-display font-black text-3xl sm:text-4xl text-brand-cyan">{s.v}</div>
                                    <div className="text-xs uppercase tracking-widest text-white/50 mt-1">{s.l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* MARQUEE */}
            <section className="border-y border-white/10 py-6 bg-brand-surface" data-testid="marquee-section">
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

            {/* WHY CHOOSE US */}
            <section className="py-24 md:py-32 px-6 md:px-10 max-w-7xl mx-auto" data-testid="why-section">
                <div className="grid md:grid-cols-12 gap-12">
                    <div className="md:col-span-5">
                        <div className="goi-overline mb-4">Why Game On India</div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl mb-6 leading-[1.05]">
                            Not a game zone. <br/><span className="text-brand-cyan">A weekend ritual.</span>
                        </h2>
                        <p className="text-white/60 text-lg leading-relaxed mb-8">
                            We build spaces where kids feel like heroes, teens feel like legends, and adults remember they still have a play button.
                        </p>
                        <Link to="/branches" className="goi-btn-outline">Find your branch <ChevronRight className="w-4 h-4" /></Link>
                    </div>
                    <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
                        {[
                            { i: Trophy, t: "Award-winning experiences", d: "Curated by industry pros. Every zone is designed for maximum thrill." },
                            { i: Users, t: "For every age", d: "Toddlers, teens, parents, grandparents — everyone finds their game." },
                            { i: Sparkles, t: "Party specialists", d: "500+ birthdays hosted every month across our branches." },
                            { i: Clock, t: "Open late", d: "Open till late — perfect for post-dinner adventures." },
                        ].map((f) => (
                            <div key={f.t} className="goi-card rounded-2xl p-6">
                                <div className="w-11 h-11 rounded-lg bg-brand-magenta/10 flex items-center justify-center mb-4">
                                    <f.i className="w-5 h-5 text-brand-magenta" />
                                </div>
                                <div className="font-display font-bold text-lg mb-2">{f.t}</div>
                                <p className="text-white/60 text-sm leading-relaxed">{f.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURED GAMES BENTO */}
            <section className="py-24 md:py-32 bg-brand-surface" data-testid="featured-games-section">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                        <div>
                            <div className="goi-overline mb-4">Featured</div>
                            <h2 className="font-display font-black text-4xl sm:text-5xl">Play the hits.</h2>
                        </div>
                        <Link to="/games" className="goi-btn-outline text-sm">All games <ArrowUpRight className="w-4 h-4" /></Link>
                    </div>

                    {games.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[560px]">
                            <div className="md:col-span-2 md:row-span-2 goi-card rounded-2xl overflow-hidden relative group" data-testid="featured-game-0">
                                <img src={games[0]?.image} alt={games[0]?.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                                <div className="relative h-full min-h-[400px] flex flex-col justify-end p-8">
                                    <div className="text-xs tracking-widest uppercase text-brand-cyan mb-2">{games[0]?.category}</div>
                                    <div className="font-display font-black text-3xl sm:text-4xl mb-2">{games[0]?.name}</div>
                                    <p className="text-white/70 max-w-md">{games[0]?.description}</p>
                                </div>
                            </div>
                            {games.slice(1, 5).map((g, i) => (
                                <div key={g.slug} className="goi-card rounded-2xl overflow-hidden relative group min-h-[180px]" data-testid={`featured-game-${i + 1}`}>
                                    <img src={g.image} alt={g.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                                    <div className="relative h-full flex flex-col justify-end p-5">
                                        <div className="text-[10px] tracking-widest uppercase text-brand-cyan mb-1">{g.category}</div>
                                        <div className="font-display font-bold text-lg">{g.name}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* PACKAGES PREVIEW */}
            <section className="py-24 md:py-32 px-6 md:px-10 max-w-7xl mx-auto" data-testid="packages-preview-section">
                <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <div className="goi-overline mb-4">Party Packages</div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl">Throw the party of the year.</h2>
                    </div>
                    <Link to="/packages" className="goi-btn-outline text-sm">Compare all <ArrowUpRight className="w-4 h-4" /></Link>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {packages.slice(0, 3).map((p, i) => (
                        <div key={p.slug} data-testid={`package-preview-${p.slug}`} className={`goi-card rounded-2xl p-8 relative ${i === 1 ? "border-brand-magenta/50 glow-pink" : ""}`}>
                            {i === 1 && (
                                <div className="absolute -top-3 left-8 bg-brand-magenta text-white text-[10px] tracking-widest px-3 py-1 rounded-full font-bold">MOST LOVED</div>
                            )}
                            <div className="font-display font-black text-2xl uppercase mb-2">{p.name}</div>
                            <div className="font-display font-black text-4xl mb-6 text-brand-cyan">₹{p.price?.toLocaleString("en-IN")}</div>
                            <div className="text-sm text-white/60 mb-6">{p.duration} · {p.capacity}</div>
                            <ul className="space-y-3 mb-8">
                                {p.activities.slice(0, 4).map((a) => (
                                    <li key={a} className="flex items-start gap-2 text-sm text-white/80">
                                        <span className="text-brand-magenta">✦</span>{a}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/booking" className="goi-btn-primary w-full justify-center text-sm">Book {p.name}</Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* BRANCH LOCATOR */}
            <section className="py-24 md:py-32 bg-brand-surface" data-testid="branch-locator-section">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <div className="mb-12 max-w-2xl">
                        <div className="goi-overline mb-4">Find your branch</div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl mb-4">4 branches. Endless fun.</h2>
                        <p className="text-white/60">Tap your city to check live status, timings, games, and offers.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {branches.map((b) => {
                            const open = isOpenNow(b.timings.open, b.timings.close);
                            return (
                                <Link key={b.slug} to={`/branches/${b.slug}`} data-testid={`branch-card-${b.slug}`} className="goi-card rounded-2xl overflow-hidden group">
                                    <div className="relative h-40 overflow-hidden">
                                        <img src={b.hero_image} alt={b.city} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                                        <div className={`absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${open ? "bg-brand-lime/20 text-brand-lime" : "bg-red-500/20 text-red-400"}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${open ? "bg-brand-lime" : "bg-red-400"} animate-pulse`}></span>
                                            {open ? "Open" : "Closed"}
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <div className="font-display font-bold text-xl mb-1">{b.city}</div>
                                        <div className="text-white/50 text-sm flex items-center gap-1 mb-3">
                                            <MapPin className="w-3.5 h-3.5" /> {b.state}
                                        </div>
                                        <div className="text-xs text-white/40 flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" /> {b.timings.open} — {b.timings.close}
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* OFFERS */}
            <section className="py-24 md:py-32 px-6 md:px-10 max-w-7xl mx-auto" data-testid="offers-section">
                <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <div className="goi-overline mb-4">Live offers</div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl">Grab them before they vanish.</h2>
                    </div>
                    <Link to="/offers" className="goi-btn-outline text-sm">All offers <ArrowUpRight className="w-4 h-4" /></Link>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                    {offers.map((o) => (
                        <div key={o.id} className="goi-card rounded-2xl p-6 relative overflow-hidden" data-testid={`offer-preview-${o.id}`}>
                            <div className="absolute -right-6 -top-6 w-24 h-24 bg-brand-magenta/20 rounded-full blur-2xl" />
                            <div className="relative">
                                <div className="inline-flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-brand-cyan mb-4 px-2 py-1 rounded-full border border-brand-cyan/30">
                                    <Gift className="w-3 h-3" /> {o.tag}
                                </div>
                                <div className="font-display font-bold text-xl mb-2">{o.title}</div>
                                <p className="text-white/60 text-sm mb-4">{o.description}</p>
                                <div className="text-xs text-white/40">Valid till {new Date(o.valid_till).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-24 md:py-32 bg-brand-surface" data-testid="testimonials-section">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <div className="mb-12 max-w-2xl">
                        <div className="goi-overline mb-4">Loved by families</div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl">4.8★ · 12,000+ reviews.</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                        {testimonials.slice(0, 6).map((t, i) => (
                            <div key={i} className="goi-glass rounded-2xl p-6" data-testid={`testimonial-${i}`}>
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
                </div>
            </section>

            {/* UPCOMING STORES PREVIEW */}
            <section className="py-24 md:py-32 px-6 md:px-10 max-w-7xl mx-auto" data-testid="upcoming-section">
                <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <div className="goi-overline mb-4">Coming soon</div>
                        <h2 className="font-display font-black text-4xl sm:text-5xl">Expanding across India.</h2>
                    </div>
                    <Link to="/upcoming-stores" className="goi-btn-outline text-sm">All upcoming <ArrowUpRight className="w-4 h-4" /></Link>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {upcoming.map((s) => (
                        <div key={s.slug} className="goi-card rounded-2xl overflow-hidden" data-testid={`upcoming-preview-${s.slug}`}>
                            <div className="relative h-32 overflow-hidden">
                                <img src={s.image} alt={s.city} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/60" />
                                <div className="absolute inset-0 flex items-center justify-center">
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
