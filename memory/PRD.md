# Game On India — PRD (updated)

## Original Problem Statement
Premium responsive website for Game On India, a fast-growing Family Entertainment Center brand with branches in Jalandhar, Amritsar, Zirakpur, Pune. Scalable to unlimited future branches. Includes marketing site + booking + admin CMS.

## User Choices
- Admin auth: JWT-based (username=Gameonindia, password=Alok@1984)
- WhatsApp: wa.me deep links; Google Maps: iframe embed
- Booking confirmation: DB-only (real email/WA deferred)
- Content: MongoDB-backed, editable via Admin CMS

## Architecture
- Backend: FastAPI + MongoDB (motor). All routes under /api. Content collections seeded on startup from Python constants (branches, games, offers, card_offers, upcoming_stores, testimonials, contact_info). Generic /api/admin/{collection} CRUD protected by Bearer JWT.
- Frontend: React 19 + React Router 7 + Tailwind + shadcn + lucide + sonner. Dark neon theme (Unbounded/Manrope fonts, magenta/cyan/lime).
- Auth: /api/admin/login → JWT (7d) → localStorage `goi_admin_token` → axios interceptor attaches Bearer header.
- Deployment: /health probe on root. All checks green.

## What's Been Implemented
### Phase 1 (marketing site, Feb 2026)
- Home, Branches list, per-branch page, Games, Offers, Gallery, Upcoming, Franchise, Careers, Contact, Booking, floating WhatsApp, newsletter, submissions to Mongo.

### Phase 2 update (current)
- Branch contact details refreshed (Jalandhar/Amritsar/Zirakpur/Pune addresses, phones, emails)
- WhatsApp float now uses branch/global whatsapp_number (default 917710661100)
- Party Packages removed (page + preview + nav link; /packages redirects to /booking)
- Card Offers per branch (Overview tab → new "Card Offers" tab). Recharge tiers: ₹500→500pts, ₹1000→1000pts, ₹2000→2500pts, ₹5000→7000pts
- Homepage reordered: Hero + branch chips → Marquee → Upcoming Branches → Games Gallery → Reviews → CTA
- New logo (colorful GAME ON! INDIA) used in Navbar, Footer, Admin
- Admin CMS at /admin/login → /admin dashboard. Sidebar tabs: Branches | Card Offers | Offers | Upcoming Stores | Reviews | Games | Global Info & SEO | Submissions
- CMS supports create/edit/delete per collection, single-doc contact_info editor, and read-only submissions viewer

## Phase 3 Backlog (Prioritized)
- P1: Real email confirmation (Resend/SendGrid) on booking + admin notification
- P1: Editable hero banner slides (images + text)
- P1: Per-page free-text content blocks (Franchise/Career/Contact page body)
- P2: Google Reviews API integration
- P2: Instagram feed real integration
- P2: Membership & Loyalty module (digital membership, reward points, gift cards, referral)
- P2: Resume file upload via object storage
- P3: WhatsApp Business API auto-confirmation

## Test Credentials
See /app/memory/test_credentials.md
