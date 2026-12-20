"""Turn the OpenStreetMap extract around Miodowa 21 into the small data file the
route map of reel 2 draws (rotated so that ul. Miodowa runs along the bottom).

    python3 scripts/build_map.py work/osm/area.json src/mapData.json
"""
import json, math, sys

LAT0, LON0 = 52.2481, 21.0072
THETA = math.radians(146.3)  # puts Miodowa horizontal, the building above it
CENTRE = {"788053975": "main", "380000689": "bridge"}
# walking route in local metres (x east, y south): pavement in front of the
# building, corner of ul. Leona Schillera, driveway, glass bridge with the door
ROUTE = [(13.1, 4.4), (-4.0, -7.2), (-9.5, -7.5), (-12.5, -3.0), (-25.5, 17.0), (-19.8, 22.5), (-6.5, 31.0)]


def local(p):
    k = math.cos(math.radians(LAT0))
    return ((p["lon"] - LON0) * k * 111320, -(p["lat"] - LAT0) * 111320)


def rot(x, y):
    c, s = math.cos(THETA), math.sin(THETA)
    return [round(x * c - y * s, 1), round(x * s + y * c, 1)]


els = json.load(open(sys.argv[1]))["elements"]
out = {"buildings": [], "roads": [], "route": [rot(*p) for p in ROUTE]}
for e in els:
    t = e.get("tags", {})
    pts = [rot(*local(p)) for p in e["geometry"]]
    if "building" in t:
        out["buildings"].append({"k": CENTRE.get(str(e["id"]), ""), "p": pts})
    elif t.get("highway") in ("tertiary", "residential", "service", "pedestrian"):
        out["roads"].append({"k": t["highway"], "n": t.get("name", ""), "p": pts})
json.dump(out, open(sys.argv[2], "w"), separators=(",", ":"))
xs = [p[0] for p in out["route"]]; ys = [p[1] for p in out["route"]]
print("route", out["route"], "bbox", min(xs), max(xs), min(ys), max(ys))
