
import csv
import random
from pathlib import Path

random.seed(42)

output_file = Path(__file__).parent / "sample_flood_data.csv"

with output_file.open("w", newline="") as file:
    writer = csv.writer(file)

    writer.writerow([
        "rainfall_1h_mm",
        "rainfall_24h_mm",
        "elevation_m",
        "drainage_capacity",
        "soil_saturation",
        "flood_risk"
    ])

    for _ in range(1000):
        rainfall_1h = round(random.uniform(0, 100), 2)
        rainfall_24h = round(random.uniform(0, 300), 2)
        elevation = round(random.uniform(0, 500), 2)
        drainage = round(random.uniform(0, 100), 2)
        soil = round(random.uniform(0, 100), 2)

        risk_score = (
            rainfall_1h * 0.25
            + rainfall_24h * 0.20
            + soil * 0.20
            + (100 - drainage) * 0.20
            + (500 - elevation) / 5 * 0.15
        )

        flood_risk = int(risk_score >= 50)

        writer.writerow([
            rainfall_1h,
            rainfall_24h,
            elevation,
            drainage,
            soil,
            flood_risk
        ])

print("Sample dataset created successfully!")
