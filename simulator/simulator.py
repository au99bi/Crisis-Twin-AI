
from pydantic import BaseModel, Field
import pandas as pd
import joblib
from pathlib import Path

# Load trained flood risk model
MODEL_PATH = (
    Path(__file__).resolve().parent.parent
    / "ml_engine"
    / "flood_risk_model.pkl"
)

model = joblib.load(MODEL_PATH)


# Simulation input validation
class SimulationInput(BaseModel):
    rainfall_1h_mm: float = Field(ge=0, le=500)
    rainfall_24h_mm: float = Field(ge=0, le=1000)
    elevation_m: float = Field(ge=0, le=9000)
    drainage_capacity: float = Field(ge=0, le=100)
    soil_saturation: float = Field(ge=0, le=100)


# Run flood simulation
def run_simulation(data: SimulationInput):

    input_data = pd.DataFrame([{
        "rainfall_1h_mm": data.rainfall_1h_mm,
        "rainfall_24h_mm": data.rainfall_24h_mm,
        "elevation_m": data.elevation_m,
        "drainage_capacity": data.drainage_capacity,
        "soil_saturation": data.soil_saturation
    }])

    risk = int(model.predict(input_data)[0])

    probability = float(
        model.predict_proba(input_data)[0][1]
    )

    return {
        "simulation": "completed",
        "flood_risk": "High" if risk == 1 else "Low",
        "risk_probability": round(probability * 100, 2),
        "scenario": {
            "rainfall_1h_mm": data.rainfall_1h_mm,
            "rainfall_24h_mm": data.rainfall_24h_mm,
            "elevation_m": data.elevation_m,
            "drainage_capacity": data.drainage_capacity,
            "soil_saturation": data.soil_saturation
        },
        "note": "Experimental simulation using synthetic training data. Not a real flood forecast."
    }
