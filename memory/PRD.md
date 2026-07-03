# Game On India — PRD

## Original Problem Statement
Premium, modern, responsive, SEO-optimized website for Game On India, a fast-growing Family Entertainment Center (FEC) brand in India with branches in Jalandhar, Amritsar, Zirakpur, and Pune. Scalable to unlimited future branches. Design comparable to Dave & Buster's, Timezone, Main Event, Fun City. Includes Home, Branch pages, Games, Packages, Offers, Gallery, Upcoming Stores, Franchise, Careers, Contact, Booking, Admin Panel, WhatsApp integration, Google Reviews/Maps, Membership & Loyalty.

## User Choices (locked)
- Admin auth: JWT-based custom auth (Phase 2)
- Integrations: WhatsApp = wa.me deep links; Google Maps = iframe embed; Email/WhatsApp booking confirmations = DEFERRED to Phase 2 (currently DB-only)
- Content: agent-generated demo content
- Scope Phase 1: Marketing site + booking + enquiries (Admin panel = Phase 2)

## Architecture
- Backend: FastAPI + MongoDB (motor). All routes under /api. Static content served from Python constants (BRANCHES, GAMES, PACKAGES, OFFERS, UPCOMING_STORES, TESTIMONIALS, FAQS). User submissions persisted to Mongo.
- Frontend: React 19 + React Router 7 + Tailwind + shadcn (available) + framer/lucide/sonner. Dark theme, Unbounded + Manrope fonts, neon magenta/cyan/lime palette.
- Deployment ready — passed deployment_agent health check.

## What's Been Implemented (Phase 1 – Feb 2026)
- Home: Hero + Marquee + Why-Choose-Us + Featured Games (bento) + Packages preview + Branch locator (live open/closed) + Offers + Testimonials + Upcoming stores + CTA + Footer
- Branches list + per-branch page (/branches/:slug) with tabs (Overview/Games/Gallery/Offers/Reviews/FAQs), embedded Google Maps, one-click directions, WhatsApp deep link, live status
- Games (filterable by category)
- Party Packages (Silver / Gold / Platinum / Custom)
- Offers (filter by branch)
- Gallery (masonry across branches)
- Upcoming Stores (progress bars + Notify me form)
- Franchise page (info + enquiry form + FAQs)
- Careers (openings + application form)
- Contact page (form + HQ details + map)
- Booking page (full form + success confirmation with booking ID)
- Floating WhatsApp button
- Newsletter signup (footer)
- Backend endpoints: GET /branches, /branches/{slug}, /games, /packages, /offers, /upcoming-stores, /testimonials · POST /bookings, /franchise-enquiries, /careers, /contact, /notify-me, /newsletter

## Phase 2 Backlog (Prioritized)
- P0: Admin panel — dashboard for bookings, franchise, career, contact submissions; content management for branches/games/packages/offers/upcoming/gallery
- P0: Real email confirmation (Resend/SendGrid) on booking + admin notification email
- P1: Real Google Reviews integration (Google Places API)
- P1: Instagram feed real integration
- P1: Membership & Loyalty module (digital membership, reward points, gift cards, referral)
- P2: Live news/events page
- P2: Resume file upload via object storage
- P2: WhatsApp Business API auto-confirmation

## Test Credentials
None (no auth in Phase 1)
