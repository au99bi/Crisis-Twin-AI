
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="CrisisTwin AI",
    description="AI-powered Disaster Digital Twin and Emergency Response Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "project": "CrisisTwin AI",
        "message": "Disaster Intelligence Platform is running!",
        "status": "success"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "backend": "operational"
    }


@app.get("/api/v1/dashboard")
def dashboard():
    return {
        "project": "CrisisTwin AI",
        "total_disasters": 0,
        "active_alerts": 0,
        "response_teams": 0,
        "status": "operational"
    }
