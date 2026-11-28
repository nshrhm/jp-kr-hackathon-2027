"""Verify the notebook model using only the Python standard library."""

import json
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "templates/colab/bike-share.ipynb"
notebook = json.loads(path.read_text(encoding="utf-8"))
model = {}
for cell in notebook["cells"]:
    if cell["cell_type"] == "code":
        code = compile("".join(cell["source"]), cell["id"], "exec")
        if cell["id"] == "rental-model":
            exec(code, model)

rentals = model["rentals_by_stop"]
for campus_requests in range(11):
    for moved in range(9):
        station, campus = rentals(moved, campus_requests)
        # Every bike in the wrong place leaves one person without a bike.
        assert station + campus == 10 - abs((2 + moved) - campus_requests)
        assert 0 <= station <= min(8 - moved, 10 - campus_requests)
        assert 0 <= campus <= min(2 + moved, campus_requests)

print("Bike-share notebook: 99 allocations and demand combinations passed.")
