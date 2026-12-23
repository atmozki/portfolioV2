"""Export a dated snapshot for the hero using the sibling dashboard's 90-day averages."""
import json
from pathlib import Path

import pandas as pd

root = Path(__file__).resolve().parents[1]
marts = root.parent / "melbourne-on-foot/data/marts"
data = pd.read_parquet(marts / "mart_hourly_profile.parquet")
profiles = []
for loc_id in [9, 35, 1, 4, 5]:
    station = data[data.location_id == loc_id]
    grid = station.pivot(index="iso_day_of_week",columns="hour_of_day",values="avg_count").sort_index()
    assert grid.shape == (7,24) and grid.notna().all().all()
    profiles.append(dict(name=station.location_name.iloc[0], counts=grid.round().astype(int).values.tolist()))
(root / "src/assets/profiles.json").write_text(json.dumps(profiles, indent=None)+"\n")
