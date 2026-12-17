
from pathlib import Path
import pandas as pd
import joblib

MODEL_PATH = (
    Path(__file__).resolve().parent.parent
    / "ml_engine"
    / "flood_risk_model.pkl"
)

model = joblib.load(MODEL_PATH)


# Agent 1: Weather Intelligence
def weather_agent(data):
    rainfall = data["rainfall_24h_mm"]

    if rainfall >= 200:
        status = "Very Heavy Rainfall"
    elif rainfall >= 100:
        status = "Heavy Rainfall"
    else:
        status = "Normal to Moderate Rainfall"

    return {
        "agent": "Weather Intelligence Agent",
        "weather_status": status,
        "rainfall_24h_mm": rainfall
    }


# Agent 2: Geospatial Analysis
def geospatial_agent(data):
    elevation = data["elevation_m"]
    drainage = data["drainage_capacity"]

    if elevation < 50 and drainage < 40:
        vulnerability = "High"
    elif elevation < 150 or drainage < 60:
        vulnerability = "Moderate"
    else:
        vulnerability = "Low"

    return {
        "agent": "Geospatial Analysis Agent",
        "geospatial_vulnerability": vulnerability,
        "elevation_m": elevation,
        "drainage_capacity": drainage
    }


# Agent 3: Risk Prediction
def risk_agent(data):
    features = pd.DataFrame([{
        "rainfall_1h_mm": data["rainfall_1h_mm"],
        "rainfall_24h_mm": data["rainfall_24h_mm"],
        "elevation_m": data["elevation_m"],
        "drainage_capacity": data["drainage_capacity"],
        "soil_saturation": data["soil_saturation"]
    }])

    prediction = int(model.predict(features)[0])
    probability = float(model.predict_proba(features)[0][1])

    return {
        "agent": "Risk Prediction Agent",
        "flood_risk": "High" if prediction == 1 else "Low",
        "risk_probability": round(probability * 100, 2)
    }


# Agent 4: Impact Assessment
def impact_agent(data, risk):
    rainfall = data["rainfall_24h_mm"]

    if risk["flood_risk"] == "High":
        impact = "Potentially significant"
    else:
        impact = "Potentially limited"

    return {
        "agent": "Impact Assessment Agent",
        "potential_impact": impact,
        "assessment_basis": "Model risk classification and rainfall scenario",
        "note": "No actual population or infrastructure damage data used."
    }


# Agent 5: Resource Allocation
def resource_agent(risk):
    if risk["flood_risk"] == "High":
        priorities = [
            "Prepare rescue teams",
            "Check emergency shelters",
            "Prioritize drainage inspection",
            "Prepare medical response resources"
        ]
    else:
        priorities = [
            "Monitor rainfall",
            "Keep emergency teams on standby",
            "Review drainage conditions"
        ]

    return {
        "agent": "Resource Allocation Agent",
        "recommended_priorities": priorities
    }


# Agent 6: Emergency Planning
def emergency_agent(risk, weather):
    if risk["flood_risk"] == "High":
        actions = [
            "Issue a precautionary risk advisory for review",
            "Review evacuation and shelter plans",
            "Monitor rainfall and vulnerable areas",
            "Keep emergency response teams ready"
        ]
    else:
        actions = [
            "Continue weather monitoring",
            "Review emergency preparedness",
            "Update local risk information"
        ]

    return {
        "agent": "Emergency Planning Agent",
        "recommended_actions": actions,
        "approval": "Human review required"
    }


# Central Agent Orchestrator
def run_multi_agent_system(data):

    weather = weather_agent(data)
    geospatial = geospatial_agent(data)
    risk = risk_agent(data)
    impact = impact_agent(data, risk)
    resources = resource_agent(risk)
    emergency = emergency_agent(risk, weather)

    return {
        "project": "CrisisTwin AI",
        "system": "Multi-Agent Intelligence System",
        "agents": {
            "weather": weather,
            "geospatial": geospatial,
            "risk_prediction": risk,
            "impact_assessment": impact,
            "resource_allocation": resources,
            "emergency_planning": emergency
        },
        "final_decision": {
            "risk_level": risk["flood_risk"],
            "risk_probability": risk["risk_probability"],
            "human_approval_required": True
        },
        "note": "Experimental decision-support prototype using synthetic training data."
    }
