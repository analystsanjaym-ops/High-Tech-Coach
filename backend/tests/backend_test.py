"""Backend tests for 5-Day Cricket Coach Class API.
Covers public /api/, /api/leads creation+validation and admin auth+listing.
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://coach-training-5day.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"
ADMIN_TOKEN = "cricket-coach-admin-2025"


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_headers():
    return {"Authorization": f"Bearer {ADMIN_TOKEN}"}


# ===== Root =====
class TestRoot:
    def test_root_returns_message(self, session):
        r = session.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert isinstance(data["message"], str)


# ===== Leads (public POST) =====
class TestLeads:
    def test_create_lead_full_payload(self, session, admin_headers):
        unique = uuid.uuid4().hex[:8]
        payload = {
            "name": f"TEST_User_{unique}",
            "phone": "+919999911111",
            "email": f"test_{unique}@example.com",
            "role": "Aspiring Cricket Coach",
            "city": "Mumbai",
        }
        r = session.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["phone"] == payload["phone"]
        assert data["email"] == payload["email"]
        assert data["role"] == payload["role"]
        assert data["city"] == payload["city"]
        assert "id" in data and isinstance(data["id"], str)
        assert "created_at" in data

        # Persistence check via admin endpoint
        r2 = session.get(f"{API}/admin/leads", headers=admin_headers)
        assert r2.status_code == 200
        ids = [l["id"] for l in r2.json()]
        assert data["id"] in ids

    def test_create_lead_minimum_required(self, session):
        payload = {
            "name": f"TEST_Min_{uuid.uuid4().hex[:6]}",
            "phone": "9999911112",
            "role": "Retired Player",
        }
        r = session.post(f"{API}/leads", json=payload)
        assert r.status_code == 200
        data = r.json()
        assert data["email"] is None
        assert data["city"] is None

    def test_create_lead_missing_name_422(self, session):
        payload = {"phone": "9999911113", "role": "Other"}
        r = session.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_create_lead_invalid_email_422(self, session):
        payload = {
            "name": "TEST_BadEmail",
            "phone": "9999911114",
            "role": "Other",
            "email": "not-an-email",
        }
        r = session.post(f"{API}/leads", json=payload)
        assert r.status_code == 422


# ===== Admin auth =====
class TestAdminAuth:
    def test_login_wrong_token_401(self, session):
        r = session.post(f"{API}/admin/login", json={"token": "wrong-token"})
        assert r.status_code == 401

    def test_login_correct_token_ok(self, session):
        r = session.post(f"{API}/admin/login", json={"token": ADMIN_TOKEN})
        assert r.status_code == 200
        data = r.json()
        assert data.get("ok") is True
        assert data.get("token") == ADMIN_TOKEN

    def test_admin_leads_no_token_401(self, session):
        r = session.get(f"{API}/admin/leads")
        assert r.status_code == 401

    def test_admin_leads_bad_token_401(self, session):
        r = session.get(f"{API}/admin/leads", headers={"Authorization": "Bearer nope"})
        assert r.status_code == 401

    def test_admin_leads_with_token_returns_sorted_list(self, session, admin_headers):
        r = session.get(f"{API}/admin/leads", headers=admin_headers)
        assert r.status_code == 200
        leads = r.json()
        assert isinstance(leads, list)
        # Sorted desc by created_at
        if len(leads) >= 2:
            from datetime import datetime
            def parse(x):
                v = x.get("created_at")
                if isinstance(v, str):
                    return datetime.fromisoformat(v.replace("Z", "+00:00"))
                return v
            ts = [parse(l) for l in leads]
            for i in range(len(ts) - 1):
                assert ts[i] >= ts[i + 1]

    def test_admin_stats_with_token(self, session, admin_headers):
        r = session.get(f"{API}/admin/stats", headers=admin_headers)
        assert r.status_code == 200
        data = r.json()
        assert "total_leads" in data
        assert "today_leads" in data
        assert isinstance(data["total_leads"], int)
        assert isinstance(data["today_leads"], int)
        assert data["total_leads"] >= 1
