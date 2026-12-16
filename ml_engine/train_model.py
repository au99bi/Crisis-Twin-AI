
import pandas as pd
import joblib
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# Project paths
BASE_DIR = Path(__file__).parent

DATA_FILE = BASE_DIR / "data" / "sample_flood_data.csv"
MODEL_FILE = BASE_DIR / "flood_risk_model.pkl"

# Load dataset
data = pd.read_csv(DATA_FILE)

print("Dataset loaded successfully!")
print("Dataset shape:", data.shape)

# Separate features and target
X = data.drop("flood_risk", axis=1)
y = data["flood_risk"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Create Random Forest model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42,
    class_weight="balanced"
)

# Train model
print("Training Random Forest model...")

model.fit(X_train, y_train)

# Make predictions
predictions = model.predict(X_test)

# Evaluate model
accuracy = accuracy_score(y_test, predictions)

print("\nModel Training Completed!")
print("Accuracy:", accuracy)

print("\nClassification Report:")
print(classification_report(y_test, predictions))

# Save trained model
joblib.dump(model, MODEL_FILE)

print("\nModel saved successfully!")
print("Model location:", MODEL_FILE)
