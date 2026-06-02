from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Admin token (simple shared-secret protection for the leads dashboard)
ADMIN_TOKEN = os.environ.get('ADMIN_TOKEN', 'cricket-coach-admin-2025')

app = FastAPI(title="5-Day Cricket Coach Class API")
api_router = APIRouter(prefix="/api")


# ===== Models =====
class LeadCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=6, max_length=20)
    email: Optional[EmailStr] = None
    role: str = Field(..., min_length=2, max_length=80)
    city: Optional[str] = Field(default=None, max_length=80)


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    role: str
    city: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class AdminLoginPayload(BaseModel):
    token: str


# ===== Helpers =====
def verify_admin(authorization: Optional[str] = Header(default=None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing admin token")
    token = authorization.split(" ", 1)[1].strip()
    if token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Invalid admin token")
    return True


# ===== Routes =====
@api_router.get("/")
async def root():
    return {"message": "5-Day Cricket Coach Class API is live"}


@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)
    return lead


@api_router.post("/admin/login")
async def admin_login(payload: AdminLoginPayload):
    if payload.token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Invalid admin token")
    return {"ok": True, "token": ADMIN_TOKEN}


@api_router.get("/admin/leads", response_model=List[Lead])
async def list_leads(_: bool = Depends(verify_admin)):
    docs = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(2000)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            try:
                d['created_at'] = datetime.fromisoformat(d['created_at'])
            except Exception:
                pass
    return docs


@api_router.get("/admin/stats")
async def stats(_: bool = Depends(verify_admin)):
    total = await db.leads.count_documents({})
    today_start = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0).isoformat()
    today = await db.leads.count_documents({"created_at": {"$gte": today_start}})
    return {"total_leads": total, "today_leads": today}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
