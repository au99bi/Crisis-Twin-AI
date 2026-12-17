
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from pathlib import Path
import joblib
import pandas as pd
from pydantic import BaseModel, Field

from simulator.simulator import SimulationInput, run_simulation

from agents.agents import run_multi_agent_system

from ml_engine.resource_optimizer import optimize_resources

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


# Load trained flood risk model
MODEL_PATH = (
    Path(__file__).resolve().parent.parent
    / "ml_engine"
    / "flood_risk_model.pkl"
)

model = joblib.load(MODEL_PATH)


# Input format for flood prediction
class FloodPredictionInput(BaseModel):
    rainfall_1h_mm: float
    rainfall_24h_mm: float
    elevation_m: float
    drainage_capacity: float
    soil_saturation: float


# Flood risk prediction API
@app.post("/api/v1/predict-flood-risk")
def predict_flood_risk(data: FloodPredictionInput):

    input_data = pd.DataFrame([{
        "rainfall_1h_mm": data.rainfall_1h_mm,
        "rainfall_24h_mm": data.rainfall_24h_mm,
        "elevation_m": data.elevation_m,
        "drainage_capacity": data.drainage_capacity,
        "soil_saturation": data.soil_saturation
    }])

    prediction = int(model.predict(input_data)[0])

    risk_level = "High" if prediction == 1 else "Low"

    return {
        "project": "CrisisTwin AI",
        "prediction": risk_level,
        "risk_code": prediction,
        "message": "Prediction generated using the development sample model."
    }

# Digital Twin Simulation API

@app.post("/api/v1/simulate")
def simulate_flood(data: SimulationInput):
    return run_simulation(data)

# Multi-Agent Intelligence API

@app.post("/api/v1/agents/analyze")
def analyze_with_agents(data: SimulationInput):
    return run_multi_agent_system(data.model_dump())


class ResourceZone(BaseModel):
    name: str
    demand: int = Field(ge=0, le=100)
    priority: int = Field(ge=1, le=10)


class ResourceAllocationInput(BaseModel):
    available_teams: int = Field(ge=0, le=500)
    zones: list[ResourceZone]


@app.post("/api/v1/resources/optimize")
def allocate_resources(data: ResourceAllocationInput):

    return optimize_resources(
        data.available_teams,
        [zone.model_dump() for zone in data.zones]
    )
