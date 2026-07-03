import { Link } from "react-router-dom";
import { useState } from "react";
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone, Zap } from "lucide-react";
import { toast } from "sonner";
import { subscribeNewsletter } from "@/lib/api";

export default function Footer() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!email) return;
        setLoading(true);
        try {
            await subscribeNewsletter({ email });
            toast.success("You're on the list. Let's play.");
            setEmail("");
        } catch (err) {
            toast.error("Something went wrong. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <footer data-testid="site-footer" className="bg-brand-ink border-t border-white/5 pt-20 pb-10 goi-noise">
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
                    <div className="md:col-span-4">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="w-11 h-11 rounded-full bg-brand-magenta flex items-center justify-center">
                                <Zap className="w-5 h-5" strokeWidth={2.5} />
                            </div>
                            <div className="font-display font-black text-xl leading-none">
                                GAME ON
                                <div className="text-[11px] tracking-[0.35em] text-brand-cyan font-medium mt-0.5">
                                    INDIA
                                </div>
                            </div>
                        </Link>
                        <p className="text-white/60 max-w-sm mb-6">
                            India's fastest-growing premium Family Entertainment Center. Arcade, VR, bowling, parties — one epic destination.
                        </p>
                        <form onSubmit={submit} className="flex gap-2 max-w-sm" data-testid="newsletter-form">
                            <input
                                data-testid="newsletter-email-input"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Your email"
                                className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-brand-cyan focus:outline-none"
                            />
                            <button
                                type="submit"
                                data-testid="newsletter-submit-btn"
                                disabled={loading}
                                className="goi-btn-primary text-sm !py-3 !px-5 disabled:opacity-50"
                            >
                                {loading ? "..." : "Join"}
                            </button>
                        </form>
                    </div>

                    <div className="md:col-span-2">
                        <div className="goi-overline mb-4">Explore</div>
                        <ul className="space-y-3 text-white/70">
                            <li><Link to="/games" className="hover:text-brand-cyan">Games</Link></li>
                            <li><Link to="/packages" className="hover:text-brand-cyan">Packages</Link></li>
                            <li><Link to="/offers" className="hover:text-brand-cyan">Offers</Link></li>
                            <li><Link to="/gallery" className="hover:text-brand-cyan">Gallery</Link></li>
                            <li><Link to="/upcoming-stores" className="hover:text-brand-cyan">Upcoming</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <div className="goi-overline mb-4">Company</div>
                        <ul className="space-y-3 text-white/70">
                            <li><Link to="/franchise" className="hover:text-brand-cyan">Franchise</Link></li>
                            <li><Link to="/careers" className="hover:text-brand-cyan">Careers</Link></li>
                            <li><Link to="/contact" className="hover:text-brand-cyan">Contact</Link></li>
                            <li><Link to="/branches" className="hover:text-brand-cyan">Branches</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <div className="goi-overline mb-4">Contact HQ</div>
                        <ul className="space-y-4 text-white/70">
                            <li className="flex gap-3">
                                <MapPin className="w-5 h-5 text-brand-magenta shrink-0 mt-0.5" />
                                <span>Head Office, Viva Collage Mall, Jalandhar, Punjab 144001</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone className="w-5 h-5 text-brand-magenta shrink-0" />
                                <a href="tel:+919876543210" className="hover:text-brand-cyan">+91 98765 43210</a>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Mail className="w-5 h-5 text-brand-magenta shrink-0" />
                                <a href="mailto:hello@gameonindia.in" className="hover:text-brand-cyan">hello@gameonindia.in</a>
                            </li>
                        </ul>
                        <div className="flex gap-3 mt-6">
                            {[Instagram, Facebook, Youtube].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    data-testid={`social-link-${i}`}
                                    className="w-11 h-11 flex items-center justify-center rounded-full border border-white/10 hover:border-brand-magenta hover:text-brand-magenta transition"
                                    aria-label="social"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="font-display font-black text-[18vw] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-white/[0.02] select-none pointer-events-none">
                    GAME ON
                </div>

                <div className="border-t border-white/5 pt-8 mt-4 flex flex-col md:flex-row justify-between gap-4 text-sm text-white/40">
                    <div>© {new Date().getFullYear()} Game On India. All rights reserved.</div>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white">Privacy</a>
                        <a href="#" className="hover:text-white">Terms</a>
                        <a href="#" className="hover:text-white">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
