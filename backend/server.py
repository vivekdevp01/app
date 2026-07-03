from fastapi import FastAPI, APIRouter, HTTPException, status
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Game On India API")
api_router = APIRouter(prefix="/api")


@app.get("/health")
async def health():
    return {"status": "ok"}


def _iso_now() -> str:
    return datetime.now(timezone.utc).isoformat()


# ---------- Models ----------
class BookingCreate(BaseModel):
    name: str
    mobile: str
    email: EmailStr
    booking_type: str  # Birthday Party, School Picnic, Corporate Event, etc.
    branch: str  # Jalandhar / Amritsar / Zirakpur / Pune
    preferred_date: str  # ISO date string
    preferred_time: str
    guests: int
    special_requirements: Optional[str] = ""


class Booking(BookingCreate):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    status: str = "pending"
    created_at: str = Field(default_factory=_iso_now)


class FranchiseEnquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    mobile: str
    city: str
    investment_range: str
    space_available: str
    message: Optional[str] = ""
    created_at: str = Field(default_factory=_iso_now)


class CareerApplication(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    mobile: str
    position: str
    branch: str
    experience: str
    resume_url: Optional[str] = ""
    cover_letter: Optional[str] = ""
    created_at: str = Field(default_factory=_iso_now)


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    mobile: Optional[str] = ""
    subject: str
    message: str
    created_at: str = Field(default_factory=_iso_now)


class NotifySignup(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    upcoming_store: str
    created_at: str = Field(default_factory=_iso_now)


class NewsletterSignup(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    created_at: str = Field(default_factory=_iso_now)


# ---------- Static content (branches, games, packages, offers) ----------
BRANCHES = [
    {
        "slug": "jalandhar",
        "name": "Game On India — Jalandhar",
        "city": "Jalandhar",
        "state": "Punjab",
        "address": "3rd Floor, Viva Collage Mall, GT Road, Jalandhar, Punjab 144001",
        "phone": "+91 98765 43210",
        "whatsapp": "919876543210",
        "email": "jalandhar@gameonindia.in",
        "timings": {"open": "11:00", "close": "23:00"},
        "map_query": "Viva Collage Mall Jalandhar",
        "parking": "Complimentary multi-level parking (500+ cars)",
        "facilities": ["VR Zone", "Bowling", "Arcade Floor", "Kids Play Area", "Cafe & Snack Bar", "Private Party Rooms", "Wheelchair Access"],
        "hero_image": "https://images.unsplash.com/photo-1558271697-dd9f331ca8b3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
        "gallery": [
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&q=80",
            "https://images.pexels.com/photos/9821845/pexels-photo-9821845.jpeg?w=1200",
            "https://images.pexels.com/photos/7773729/pexels-photo-7773729.jpeg?w=1200"
        ],
        "featured_games": ["arcade", "vr", "bowling", "claw"]
    },
    {
        "slug": "amritsar",
        "name": "Game On India — Amritsar",
        "city": "Amritsar",
        "state": "Punjab",
        "address": "Alpha One Mall, Court Road, Amritsar, Punjab 143001",
        "phone": "+91 98765 43211",
        "whatsapp": "919876543211",
        "email": "amritsar@gameonindia.in",
        "timings": {"open": "11:00", "close": "23:00"},
        "map_query": "Alpha One Mall Amritsar",
        "parking": "Basement parking available (400+ cars)",
        "facilities": ["VR Arena", "Racing Simulators", "Redemption Games", "Kids Rides", "Cafe", "Party Rooms"],
        "hero_image": "https://images.unsplash.com/photo-1546443046-ed1ce6ffd1ab?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
        "gallery": [
            "https://images.pexels.com/photos/9821845/pexels-photo-9821845.jpeg?w=1200",
            "https://images.unsplash.com/photo-1553190920-a9c7432283e6?w=1200&q=80",
            "https://images.unsplash.com/photo-1558271697-dd9f331ca8b3?w=1200&q=80"
        ],
        "featured_games": ["vr", "racing", "arcade", "basketball"]
    },
    {
        "slug": "zirakpur",
        "name": "Game On India — Zirakpur",
        "city": "Zirakpur",
        "state": "Punjab",
        "address": "Paras Downtown Square, VIP Road, Zirakpur, Punjab 140603",
        "phone": "+91 98765 43212",
        "whatsapp": "919876543212",
        "email": "zirakpur@gameonindia.in",
        "timings": {"open": "12:00", "close": "23:30"},
        "map_query": "Paras Downtown Square Zirakpur",
        "parking": "Free surface + tower parking",
        "facilities": ["Bowling Alley", "VR Zone", "Arcade Floor", "Air Hockey", "Kids Play", "Restaurant", "Birthday Rooms"],
        "hero_image": "https://images.pexels.com/photos/9821845/pexels-photo-9821845.jpeg?w=1600",
        "gallery": [
            "https://images.unsplash.com/photo-1553190920-a9c7432283e6?w=1200&q=80",
            "https://images.pexels.com/photos/7773729/pexels-photo-7773729.jpeg?w=1200",
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&q=80"
        ],
        "featured_games": ["bowling", "vr", "arcade", "air-hockey"]
    },
    {
        "slug": "pune",
        "name": "Game On India — Pune",
        "city": "Pune",
        "state": "Maharashtra",
        "address": "Phoenix Marketcity, Viman Nagar, Pune, Maharashtra 411014",
        "phone": "+91 98765 43213",
        "whatsapp": "919876543213",
        "email": "pune@gameonindia.in",
        "timings": {"open": "11:00", "close": "00:00"},
        "map_query": "Phoenix Marketcity Viman Nagar Pune",
        "parking": "Valet + mall parking",
        "facilities": ["VR Arena", "Bowling", "Arcade", "Racing", "Basketball", "Kids Rides", "Premium Cafe", "Corporate Event Hall"],
        "hero_image": "https://images.unsplash.com/photo-1563089145-599997674d42?w=1600&q=85",
        "gallery": [
            "https://images.pexels.com/photos/7773729/pexels-photo-7773729.jpeg?w=1200",
            "https://images.unsplash.com/photo-1553190920-a9c7432283e6?w=1200&q=80",
            "https://images.pexels.com/photos/29506612/pexels-photo-29506612.jpeg?w=1200"
        ],
        "featured_games": ["vr", "racing", "bowling", "basketball", "arcade", "claw"]
    }
]

GAMES = [
    {"slug": "vr", "name": "VR Arena", "category": "VR Games", "image": "https://images.pexels.com/photos/7773729/pexels-photo-7773729.jpeg?w=1200", "min_age": 10, "difficulty": "Medium", "credits": 200, "description": "Step into other worlds with our next-gen wireless VR rigs.", "branches": ["jalandhar", "amritsar", "zirakpur", "pune"]},
    {"slug": "arcade", "name": "Classic Arcade", "category": "Arcade Games", "image": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&q=80", "min_age": 6, "difficulty": "Easy", "credits": 40, "description": "60+ retro and modern arcade cabinets.", "branches": ["jalandhar", "amritsar", "zirakpur", "pune"]},
    {"slug": "bowling", "name": "10-Pin Bowling", "category": "Bowling", "image": "https://images.pexels.com/photos/9821845/pexels-photo-9821845.jpeg?w=1200", "min_age": 5, "difficulty": "Easy", "credits": 300, "description": "Glow-in-the-dark bowling lanes with premium equipment.", "branches": ["jalandhar", "zirakpur", "pune"]},
    {"slug": "racing", "name": "Racing Simulators", "category": "Racing Games", "image": "https://images.unsplash.com/photo-1558271697-dd9f331ca8b3?w=1200&q=80", "min_age": 8, "difficulty": "Hard", "credits": 150, "description": "Motion-based racing with force feedback.", "branches": ["amritsar", "pune"]},
    {"slug": "claw", "name": "Claw Machines", "category": "Claw Machines", "image": "https://images.unsplash.com/photo-1546443046-ed1ce6ffd1ab?w=1200&q=80", "min_age": 4, "difficulty": "Easy", "credits": 30, "description": "Win plushies, gadgets, and surprises.", "branches": ["jalandhar", "pune"]},
    {"slug": "basketball", "name": "Basketball Shootout", "category": "Basketball", "image": "https://images.pexels.com/photos/29506612/pexels-photo-29506612.jpeg?w=1200", "min_age": 8, "difficulty": "Medium", "credits": 50, "description": "Fast-paced hoops with digital scoring.", "branches": ["amritsar", "pune"]},
    {"slug": "air-hockey", "name": "Air Hockey", "category": "Air Hockey", "image": "https://images.unsplash.com/photo-1553190920-a9c7432283e6?w=1200&q=80", "min_age": 6, "difficulty": "Easy", "credits": 60, "description": "Classic 2-player showdown.", "branches": ["zirakpur"]},
    {"slug": "kids-rides", "name": "Kids Rides", "category": "Kids Rides", "image": "https://images.unsplash.com/photo-1563089145-599997674d42?w=1200&q=80", "min_age": 2, "difficulty": "Easy", "credits": 40, "description": "Safe, colorful rides for little champions.", "branches": ["jalandhar", "amritsar", "zirakpur", "pune"]},
    {"slug": "redemption", "name": "Redemption Games", "category": "Redemption Games", "image": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&q=80", "min_age": 5, "difficulty": "Easy", "credits": 50, "description": "Win tickets, redeem epic prizes.", "branches": ["jalandhar", "amritsar", "zirakpur", "pune"]},
]

PACKAGES = [
    {"slug": "silver", "name": "Silver", "price": 4999, "duration": "2 hours", "capacity": "Up to 10 guests", "activities": ["500 game credits", "Arcade floor access", "Snack platter", "Reserved table"], "addons": ["Photographer", "Custom cake"]},
    {"slug": "gold", "name": "Gold", "price": 8999, "duration": "3 hours", "capacity": "Up to 20 guests", "activities": ["1200 credits", "VR + Arcade access", "Party host", "Buffet menu", "Reserved party room"], "addons": ["DJ", "Custom cake", "Photographer", "Return gifts"]},
    {"slug": "platinum", "name": "Platinum", "price": 15999, "duration": "4 hours", "capacity": "Up to 40 guests", "activities": ["Unlimited credits", "Bowling + VR + Arcade", "Premium buffet", "Private lounge", "Dedicated host & photographer", "Themed decor"], "addons": ["DJ", "Live entertainment", "Custom themed cake", "Return gifts", "Photo booth"]},
    {"slug": "custom", "name": "Custom", "price": None, "duration": "Flexible", "capacity": "Any group size", "activities": ["Choose your games", "Choose your menu", "Choose your decor", "Corporate branding available"], "addons": ["Everything is on the table — talk to us"]},
]

OFFERS = [
    {"id": "weekday-happy-hours", "title": "Weekday Happy Hours", "description": "Flat 40% off on all game credits, Mon–Thu 12PM–5PM.", "branches": ["jalandhar", "amritsar", "zirakpur", "pune"], "valid_till": "2026-12-31", "tag": "Weekday"},
    {"id": "birthday-bonanza", "title": "Birthday Bonanza", "description": "Free cake + 300 bonus credits with any Gold or Platinum package.", "branches": ["jalandhar", "amritsar", "zirakpur", "pune"], "valid_till": "2026-12-31", "tag": "Party"},
    {"id": "student-combo", "title": "Student Combo", "description": "Show your student ID and get 25% off + a free soft drink.", "branches": ["jalandhar", "amritsar", "pune"], "valid_till": "2026-06-30", "tag": "Student"},
    {"id": "festive-fiesta", "title": "Festive Fiesta", "description": "Buy 1000 credits, get 500 free during festive weekends.", "branches": ["zirakpur", "pune"], "valid_till": "2026-04-30", "tag": "Festival"},
    {"id": "membership-launch", "title": "Membership Launch Offer", "description": "Join Game On Club — first year free with any Rs.5000+ recharge.", "branches": ["jalandhar", "amritsar", "zirakpur", "pune"], "valid_till": "2026-12-31", "tag": "Membership"},
    {"id": "corporate-friday", "title": "Corporate Friday", "description": "Team of 15+? Get 30% off + private lounge on Fridays.", "branches": ["pune", "zirakpur"], "valid_till": "2026-12-31", "tag": "Corporate"},
]

UPCOMING_STORES = [
    {"slug": "ludhiana", "name": "Game On India — Ludhiana", "city": "Ludhiana", "state": "Punjab", "expected": "Q2 2026", "progress": 75, "image": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&q=80"},
    {"slug": "chandigarh", "name": "Game On India — Chandigarh", "city": "Chandigarh", "state": "Chandigarh", "expected": "Q3 2026", "progress": 45, "image": "https://images.unsplash.com/photo-1546443046-ed1ce6ffd1ab?w=1200&q=80"},
    {"slug": "delhi-ncr", "name": "Game On India — Delhi NCR", "city": "Gurugram", "state": "Haryana", "expected": "Q4 2026", "progress": 20, "image": "https://images.pexels.com/photos/29506612/pexels-photo-29506612.jpeg?w=1200"},
    {"slug": "mumbai", "name": "Game On India — Mumbai", "city": "Mumbai", "state": "Maharashtra", "expected": "Q1 2027", "progress": 10, "image": "https://images.unsplash.com/photo-1563089145-599997674d42?w=1200&q=80"},
]

TESTIMONIALS = [
    {"name": "Aarav Sharma", "city": "Pune", "rating": 5, "text": "Best birthday ever! The VR Arena blew my kid's mind. Staff was next-level.", "avatar": "AS"},
    {"name": "Priya Kaur", "city": "Jalandhar", "rating": 5, "text": "Booked a corporate offsite for 40 people. Smooth end-to-end. Highly recommend.", "avatar": "PK"},
    {"name": "Rohit Verma", "city": "Zirakpur", "rating": 4, "text": "Bowling lanes are premium, food is great. Weekend crowd but worth it.", "avatar": "RV"},
    {"name": "Simran Bedi", "city": "Amritsar", "rating": 5, "text": "Racing sims are insane. My son didn't want to leave.", "avatar": "SB"},
    {"name": "Karan Malhotra", "city": "Pune", "rating": 5, "text": "The Platinum package is a steal. Party host handled everything.", "avatar": "KM"},
    {"name": "Neha Gupta", "city": "Jalandhar", "rating": 5, "text": "Cleanest game zone I've been to. Kids area is super safe.", "avatar": "NG"},
]

FAQS = [
    {"q": "Do I need to book in advance?", "a": "Walk-ins are welcome, but weekends & holidays fill up fast — we recommend booking online for parties and groups of 6+."},
    {"q": "What is the minimum age?", "a": "All ages welcome. Certain games have minimum age limits (mentioned on each game card) and kids under 8 need a guardian."},
    {"q": "Do you offer refunds on credits?", "a": "Unused game credits stay valid for 90 days. Refunds are provided in case of ride/game downtime."},
    {"q": "Is outside food allowed?", "a": "Outside food is not allowed, but our cafe has a wide menu including vegetarian, Jain, and kids options."},
    {"q": "Do you have wheelchair access?", "a": "Yes — all our branches are fully wheelchair accessible with elevators and ramps."},
]


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Game On India API", "status": "ok"}


@api_router.get("/branches")
async def get_branches():
    return BRANCHES


@api_router.get("/branches/{slug}")
async def get_branch(slug: str):
    branch = next((b for b in BRANCHES if b["slug"] == slug), None)
    if not branch:
        raise HTTPException(status_code=404, detail="Branch not found")
    branch_copy = dict(branch)
    branch_copy["games"] = [g for g in GAMES if slug in g["branches"]]
    branch_copy["offers"] = [o for o in OFFERS if slug in o["branches"]]
    branch_copy["testimonials"] = [t for t in TESTIMONIALS if t["city"].lower() == branch["city"].lower()]
    branch_copy["faqs"] = FAQS
    return branch_copy


@api_router.get("/games")
async def get_games(branch: Optional[str] = None, category: Optional[str] = None):
    result = GAMES
    if branch:
        result = [g for g in result if branch in g["branches"]]
    if category:
        result = [g for g in result if g["category"].lower() == category.lower()]
    return result


@api_router.get("/packages")
async def get_packages():
    return PACKAGES


@api_router.get("/offers")
async def get_offers(branch: Optional[str] = None):
    if branch:
        return [o for o in OFFERS if branch in o["branches"]]
    return OFFERS


@api_router.get("/upcoming-stores")
async def get_upcoming():
    return UPCOMING_STORES


@api_router.get("/testimonials")
async def get_testimonials():
    return TESTIMONIALS


@api_router.post("/bookings", status_code=status.HTTP_201_CREATED)
async def create_booking(payload: BookingCreate):
    booking = Booking(**payload.model_dump())
    await db.bookings.insert_one(booking.model_dump())
    logger.info(f"New booking: {booking.id} — {booking.name} ({booking.branch})")
    return {"success": True, "booking_id": booking.id, "message": "Booking received. Our team will confirm within 2 hours."}


@api_router.post("/franchise-enquiries", status_code=status.HTTP_201_CREATED)
async def create_franchise(payload: FranchiseEnquiry):
    await db.franchise_enquiries.insert_one(payload.model_dump())
    logger.info(f"Franchise enquiry: {payload.id} — {payload.name} ({payload.city})")
    return {"success": True, "id": payload.id}


@api_router.post("/careers", status_code=status.HTTP_201_CREATED)
async def create_career_app(payload: CareerApplication):
    await db.career_applications.insert_one(payload.model_dump())
    return {"success": True, "id": payload.id}


@api_router.post("/contact", status_code=status.HTTP_201_CREATED)
async def create_contact(payload: ContactMessage):
    await db.contact_messages.insert_one(payload.model_dump())
    return {"success": True, "id": payload.id}


@api_router.post("/notify-me", status_code=status.HTTP_201_CREATED)
async def notify_signup(payload: NotifySignup):
    await db.notify_signups.insert_one(payload.model_dump())
    return {"success": True, "id": payload.id}


@api_router.post("/newsletter", status_code=status.HTTP_201_CREATED)
async def newsletter(payload: NewsletterSignup):
    await db.newsletter_signups.insert_one(payload.model_dump())
    return {"success": True, "id": payload.id}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
