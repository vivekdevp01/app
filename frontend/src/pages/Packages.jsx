import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import { fetchPackages } from "@/lib/api";

export default function Packages() {
    const [packages, setPackages] = useState([]);
    useEffect(() => { fetchPackages().then(setPackages).catch(() => {}); }, []);

    return (
        <div className="pt-32 pb-24 px-6 md:px-10 max-w-7xl mx-auto" data-testid="packages-page">
            <div className="goi-overline mb-4">Party Packages</div>
            <h1 className="font-display font-black text-5xl sm:text-6xl mb-4">Pick your vibe.</h1>
            <p className="text-white/60 text-lg max-w-2xl mb-16">Silver for the mates, Gold for the memories, Platinum for the legends.</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {packages.map((p, i) => (
                    <div key={p.slug} data-testid={`package-card-${p.slug}`} className={`goi-card rounded-2xl p-8 relative ${i === 2 ? "border-brand-magenta/50 glow-pink" : ""}`}>
                        {i === 2 && (
                            <div className="absolute -top-3 left-8 bg-brand-magenta text-white text-[10px] tracking-widest px-3 py-1 rounded-full font-bold flex items-center gap-1">
                                <Sparkles className="w-3 h-3" />MOST LOVED
                            </div>
                        )}
                        <div className="font-display font-black text-2xl uppercase mb-2">{p.name}</div>
                        {p.price ? (
                            <div className="font-display font-black text-4xl mb-1 text-brand-cyan">₹{p.price.toLocaleString("en-IN")}</div>
                        ) : (
                            <div className="font-display font-black text-4xl mb-1 text-brand-cyan">Custom</div>
                        )}
                        <div className="text-sm text-white/50 mb-6">{p.duration} · {p.capacity}</div>

                        <div className="border-t border-white/10 pt-6 mb-6">
                            <div className="goi-overline mb-3">Included</div>
                            <ul className="space-y-2.5">
                                {p.activities.map((a) => (
                                    <li key={a} className="flex items-start gap-2 text-sm text-white/80">
                                        <Check className="w-4 h-4 text-brand-lime shrink-0 mt-0.5" />{a}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {p.addons.length > 0 && (
                            <div className="mb-6">
                                <div className="goi-overline mb-3">Add-ons</div>
                                <div className="flex flex-wrap gap-1.5">
                                    {p.addons.map((a) => (
                                        <span key={a} className="px-2 py-1 text-[11px] rounded bg-white/5 text-white/70">{a}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <Link to={`/booking?package=${p.slug}`} className="goi-btn-primary w-full justify-center text-sm">Book {p.name}</Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
