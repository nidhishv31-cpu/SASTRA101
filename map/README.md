# Campus Map Workspace

Dedicated workspace folder for the clean and labeled 2026 top-down satellite overview of **SASTRA Deemed University** and the **opposite Vinaya Hostel** complex.

## Generated Assets

- `sastra-campus-4k-labeled.png` / `.webp` — `3840 × 2880` (4K) fully labeled campus map naming every academic/research block, boys hostel (including Vinaya Blocks 1–3), girls hostel, campus canteen/cafe (`Krishna Canteen`, `Green Bunnies`, `Green Cafe`, `Southern Canopy`, `Shanmuga Canteen`), and key campus landmark (verified via Google Maps, `locate.sastra.edu`, OpenStreetMap, and SASTRA 101)
- `sastra-campus-4k-16x9.png` / `.webp` — `3840 × 2160` (16:9 UHD 4K) clean label-free top-down overview
- `sastra-campus-4k-tight.png` / `.webp` — `3840 × 2880` (4:3 tight 4K) clean label-free close-framed overview
- `sastra-campus-2026-native.png` — `2143 × 1708` seamless phase-locked 35-tile master stitch
- `geo_calibration.json` — Web Mercator `(lat, lon)` → pixel calibration matrix for placing exact interactive pins or architectural labels
- `stitch_google_4k.py` — reproducible stitching script
- `render_labeled_map.py` — reproducible 4K architectural label & legend renderer
- `preview.html` — standalone browser preview viewer for comparing all variants with click-to-zoom
