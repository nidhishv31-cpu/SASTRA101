"""
Render a publication-grade 4K (3840x2880) labeled architectural campus map of
SASTRA Deemed University and the opposite Vinaya Hostel complex.

Every building & hostel coordinate is verified against:
  - locate.sastra.edu (official SASTRA campus locator)
  - OpenStreetMap exact roof centroids
  - lonepo/SASTRA101 student map
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

MAP_DIR = Path(__file__).resolve().parent
SRC_IMG = MAP_DIR / "sastra-campus-4k-tight.png"
OUT_PNG = MAP_DIR / "sastra-campus-4k-labeled.png"
OUT_WEBP = MAP_DIR / "sastra-campus-4k-labeled.webp"

# Category visual palette (high contrast obsidian pill + vivid category accent)
CAT_COLORS = {
    "academic": {"accent": (245, 183, 73), "border": (245, 183, 73, 220), "label": "Academic & Research"},
    "boys": {"accent": (56, 189, 248), "border": (56, 189, 248, 225), "label": "Boys Hostels"},
    "girls": {"accent": (244, 114, 182), "border": (244, 114, 182, 225), "label": "Girls Hostels"},
    "canteen": {"accent": (255, 115, 65), "border": (255, 115, 65, 230), "label": "Canteens & Cafes"},
    "facility": {"accent": (52, 211, 153), "border": (52, 211, 153, 215), "label": "Gates, Sports & Facilities"},
}

# Verified (pin_x, pin_y, label_x, label_y, category, title, subtitle_or_none)
# All coordinates are in 3840x2880 space of sastra-campus-4k-tight.png.
# Carefully fanned out into open space so ZERO pills overlap and EVERY roof remains clearly visible!
CALLOUTS = [
    # --- OPPOSITE HIGHWAY: VINAYA HOSTELS (BOYS) ---
    (544, 274, 835, 255, "boys", "Vinaya Hostel — Block 3", "Boys Hostel"),
    (554, 456, 855, 455, "boys", "Vinaya Hostel — Block 2", "Boys Hostel"),
    (579, 656, 875, 645, "boys", "Vinaya Hostel — Block 1", "Boys Hostel"),

    # --- HIGHWAY & GATE ---
    (1170, 1255, 1235, 1080, "facility", "Main Gate & Foot Overbridge", "Trichy–Tanjore Hwy"),

    # --- NORTH-WEST TO NORTH-EAST ROW (Fanned cleanly along highway / open north corridor) ---
    (557, 1374, 290, 1300, "academic", "Chanakya (CNK)", "School of Law"),
    (811, 1489, 775, 1275, "academic", "Sat Vihar", "Polytechnic"),
    (1100, 1530, 1175, 1390, "academic", "Gnana Vihar & Admin", "VC · Registrar · CUB"),
    (1491, 1650, 1475, 1275, "academic", "Vidya Vihar (SoE)", "School of Education"),
    (1750, 1645, 1735, 1110, "academic", "Vignana Vihar", "Gurunath · Post · Clinic"),
    (1931, 1653, 1985, 1275, "academic", "Chith Vihar", "School of Management"),
    (2110, 1640, 2165, 1110, "academic", "TIFAC Core (Manisha)", "Server Room · Wi-Fi Reg"),

    # --- EAST GIRLS HOSTELS (Upper & Far-East fanned cleanly into open north-east & east margins) ---
    (2480, 1690, 2595, 1265, "girls", "Ananda Vihar (AV)", "Girls Hostel"),
    (2870, 1715, 2945, 1120, "girls", "Paramananda Vihar (PV)", "Girls Hostel"),
    (3120, 1590, 3265, 1265, "girls", "Vashista Hostel", "Girls Hostel"),
    (3245, 1675, 3495, 1465, "girls", "Rajalakshmi Vihar (RLV)", "Girls Hostel"),
    (2495, 1859, 2325, 1455, "girls", "Kamadhenu Annex", "Girls Hostel · Mega Mess"),
    (2685, 1935, 3480, 1920, "girls", "Mega Hostel", "Kamadhenu New · Girls"),
    (2980, 2170, 3470, 2180, "girls", "Sandipani Sadan (SPS)", "1st-Yr Girls Hostel"),

    # --- INSIDE-CAMPUS BOYS HOSTELS (West edge — fanned cleanly into open west margin!) ---
    (520, 1580, 235, 1575, "boys", "Ahalya Hostel", "Boys Hostel"),
    (705, 1735, 235, 1755, "boys", "Arundhathi Hostel", "Boys Hostel"),
    (545, 1915, 235, 1950, "boys", "Anasuya Hostel", "Boys Hostel · SO / SA"),
    (575, 2185, 255, 2195, "boys", "Sadanandha Vihar (SV)", "SV Old · Single · New"),

    # --- CENTRAL ACADEMIC & SPORTS CORE ---
    (1125, 1885, 1125, 1875, "facility", "Cricket Ground", None),
    (1495, 1955, 1495, 1955, "facility", "SAC", "Mess · Gym · Sports"),
    (1845, 1945, 1845, 1945, "facility", "Football Field", None),

    # --- DENSE COMPUTING / LIBRARY / LTC / TDC / SASHE / MARUTI CLUSTER ---
    # Centered directly on each roof with zero overlap
    (2125, 1785, 2125, 1785, "academic", "SoC", None),
    (2290, 1845, 2295, 1845, "academic", "TDC", None),
    (2108, 1945, 2108, 1945, "academic", "KRC (Library)", None),
    (2285, 2005, 2295, 2005, "academic", "SASHE", None),
    (2118, 2079, 2118, 2079, "academic", "LTC", None),
    (2415, 2025, 2475, 2055, "facility", "Maruti Indoor", None),

    # --- CANTEENS & CAFES (Exact roofs & shaded canopies verified via Google Maps + locate.sastra.edu + OSM) ---
    (858, 1750, 985, 1715, "canteen", "Green Bunnies", None),
    (1845, 1765, 1705, 1815, "canteen", "Southern Canopy", None),
    (1962, 1765, 1980, 1862, "canteen", "Shanmuga Canteen", None),
    (2065, 2265, 2065, 2185, "canteen", "Krishna Canteen (KC)", None),
    (2445, 2255, 2460, 2175, "canteen", "Green Cafe", None),

    # --- SOUTHERN ACADEMIC & RESEARCH ROW (Fanned cleanly into open green south margin!) ---
    (1105, 2166, 865, 2495, "academic", "Nirman Vihar (NMV)", "Civil Engineering"),
    (1445, 2221, 1340, 2560, "academic", "JVC / JNC", "Biotech & Chemical"),
    (1855, 2362, 1685, 2715, "academic", "Vidyut Vihar (VV)", "EEE · ECE · Auditorium"),
    (2041, 2519, 2115, 2775, "academic", "Jiva Janthu Pariksha Kendra", "Animal House · Bio Labs"),
    (2315, 2401, 2345, 2655, "academic", "Vishwakarma Joth (VKJ)", "Mechanical · 1st Yr"),
    (2624, 2310, 2745, 2170, "academic", "ASK 1", "Central Research"),
    (2785, 2345, 3260, 2390, "academic", "ASK 3", "Bajaj Research"),
    (2632, 2574, 2785, 2765, "academic", "ASK 2 (TBI)", "Biotech & Incubation"),
    (2795, 2565, 3260, 2610, "academic", "ASK 4", "Research Center"),
]


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    candidates = (
        ["C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/arialbd.ttf"]
        if bold
        else ["C:/Windows/Fonts/segoeui.ttf", "C:/Windows/Fonts/arial.ttf"]
    )
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def draw_rounded_box(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    radius: int,
    fill: tuple[int, int, int, int],
    outline: tuple[int, int, int, int],
    width: int = 2,
) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def main() -> None:
    base = Image.open(SRC_IMG).convert("RGBA")
    overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    font_title = load_font(26, bold=True)
    font_sub = load_font(18, bold=False)
    font_compact = load_font(23, bold=True)

    # First pass: draw crisp leader lines & roof anchor dots underneath all pills
    for px, py, lx, ly, cat, title, sub in CALLOUTS:
        accent = CAT_COLORS[cat]["accent"]
        dist = ((lx - px) ** 2 + (ly - py) ** 2) ** 0.5
        if dist > 42:
            # Dark shadow line for contrast on white roofs + crisp white/accent stem
            draw.line([(px, py), (lx, ly)], fill=(0, 0, 0, 195), width=6)
            draw.line([(px, py), (lx, ly)], fill=(*accent, 235), width=3)
            # Anchor dot directly on the verified roof
            draw.ellipse((px - 10, py - 10, px + 10, py + 10), fill=(0, 0, 0, 225))
            draw.ellipse((px - 7, py - 7, px + 7, py + 7), fill=(*accent, 255))
            draw.ellipse((px - 3, py - 3, px + 3, py + 3), fill=(255, 255, 255, 255))

    # Second pass: draw crisp high-contrast architectural pills
    pill_boxes: list[tuple[str, tuple[int, int, int, int]]] = []
    for px, py, lx, ly, cat, title, sub in CALLOUTS:
        accent = CAT_COLORS[cat]["accent"]
        border = CAT_COLORS[cat]["border"]
        is_compact = sub is None

        f_main = font_compact if is_compact else font_title
        tb = draw.textbbox((0, 0), title, font=f_main)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]

        sw, sh = 0, 0
        if sub:
            sb = draw.textbbox((0, 0), sub, font=font_sub)
            sw, sh = sb[2] - sb[0], sb[3] - sb[1]

        dot_r = 7 if is_compact else 8
        pad_x = 14 if is_compact else 18
        pad_y = 9 if is_compact else 11
        gap_dot = 12
        gap_sub = 4 if sub else 0

        content_w = max(tw, sw)
        box_w = pad_x + (dot_r * 2) + gap_dot + content_w + pad_x
        box_h = pad_y + th + (gap_sub + sh if sub else 0) + pad_y

        x0 = round(lx - box_w / 2)
        y0 = round(ly - box_h / 2)
        x1 = x0 + box_w
        y1 = y0 + box_h

        # Keep inside canvas safely
        if x0 < 20:
            shift = 20 - x0
            x0 += shift
            x1 += shift
        if x1 > 3820:
            shift = x1 - 3820
            x0 -= shift
            x1 -= shift
        if y0 < 20:
            shift = 20 - y0
            y0 += shift
            y1 += shift
        if y1 > 2860:
            shift = y1 - 2860
            y0 -= shift
            y1 -= shift

        pill_boxes.append((title, (x0, y0, x1, y1)))

        # Soft drop shadow behind pill
        draw.rounded_rectangle(
            (x0 + 3, y0 + 5, x1 + 3, y1 + 5),
            radius=14,
            fill=(0, 0, 0, 130),
        )
        # Main obsidian-glass pill
        draw_rounded_box(
            draw,
            (x0, y0, x1, y1),
            radius=14,
            fill=(10, 14, 22, 228),
            outline=border,
            width=2,
        )

        # Category color indicator dot
        dcx = x0 + pad_x + dot_r
        dcy = y0 + box_h // 2
        draw.ellipse((dcx - dot_r, dcy - dot_r, dcx + dot_r, dcy + dot_r), fill=(*accent, 255))

        # Text
        tx = x0 + pad_x + (dot_r * 2) + gap_dot
        ty = y0 + pad_y - 2
        draw.text((tx, ty), title, fill=(248, 250, 252, 255), font=f_main)
        if sub:
            draw.text((tx, ty + th + gap_sub), sub, fill=(186, 198, 214, 255), font=font_sub)

    # Check for any accidental pill collisions and report!
    overlaps = 0
    for i in range(len(pill_boxes)):
        n1, b1 = pill_boxes[i]
        for j in range(i + 1, len(pill_boxes)):
            n2, b2 = pill_boxes[j]
            if b1[0] < b2[2] and b1[2] > b2[0] and b1[1] < b2[3] and b1[3] > b2[1]:
                print(f"OVERLAP: '{n1}' {b1} <-> '{n2}' {b2}")
                overlaps += 1
    print(f"Total pill overlaps: {overlaps}")

    # --- HIGHWAY DIRECTION BADGES (Trichy <- West | East -> Thanjavur along NH 83) ---
    f_hwy = load_font(27, bold=True)
    f_hwy_sub = load_font(17, bold=False)

    def draw_hwy_badge(cx: int, cy: int, label: str, sub: str, direction: str) -> tuple[int, int, int, int]:
        tb = draw.textbbox((0, 0), label, font=f_hwy)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]
        sb = draw.textbbox((0, 0), sub, font=f_hwy_sub)
        sw, sh = sb[2] - sb[0], sb[3] - sb[1]

        arrow_w = 34
        gap = 14
        pad_x = 20
        pad_y = 12
        content_w = max(tw, sw)
        box_w = pad_x + arrow_w + gap + content_w + pad_x
        box_h = pad_y + th + 4 + sh + pad_y

        x0 = max(24, min(3816 - box_w, round(cx - box_w / 2)))
        y0 = round(cy - box_h / 2)
        x1 = x0 + box_w
        y1 = y0 + box_h

        # Drop shadow + highway-sign obsidian pill with crisp blue-silver road border
        draw.rounded_rectangle((x0 + 4, y0 + 6, x1 + 4, y1 + 6), radius=16, fill=(0, 0, 0, 155))
        draw_rounded_box(
            draw,
            (x0, y0, x1, y1),
            radius=16,
            fill=(12, 24, 38, 236),
            outline=(147, 197, 253, 235),
            width=3,
        )

        # Crisp vector directional arrow
        mid_y = (y0 + y1) // 2
        if direction == "left":
            ax0 = x0 + pad_x
            ax1 = ax0 + arrow_w
            draw.line([(ax0 + 8, mid_y), (ax1, mid_y)], fill=(147, 197, 253, 255), width=4)
            draw.polygon([(ax0, mid_y), (ax0 + 14, mid_y - 11), (ax0 + 14, mid_y + 11)], fill=(248, 250, 252, 255))
            tx = ax1 + gap
        else:
            tx = x0 + pad_x
            ax0 = x1 - pad_x - arrow_w
            ax1 = x1 - pad_x
            draw.line([(ax0, mid_y), (ax1 - 8, mid_y)], fill=(147, 197, 253, 255), width=4)
            draw.polygon([(ax1, mid_y), (ax1 - 14, mid_y - 11), (ax1 - 14, mid_y + 11)], fill=(248, 250, 252, 255))

        ty = y0 + pad_y - 2
        draw.text((tx, ty), label, fill=(248, 250, 252, 255), font=f_hwy)
        draw.text((tx, ty + th + 4), sub, fill=(147, 197, 253, 255), font=f_hwy_sub)
        return (x0, y0, x1, y1)

    hwy_boxes = [
        ("Towards Trichy", draw_hwy_badge(205, 1068, "Towards Trichy", "West · NH 83 Highway", "left")),
        ("Towards Thanjavur", draw_hwy_badge(3620, 1185, "Towards Thanjavur", "East · NH 83 Highway", "right")),
    ]
    for hn, hb in hwy_boxes:
        for pn, pb in pill_boxes:
            if hb[0] < pb[2] and hb[2] > pb[0] and hb[1] < pb[3] and hb[3] > pb[1]:
                print(f"HWY OVERLAP: '{hn}' {hb} <-> '{pn}' {pb}")

    # --- EDITORIAL TITLE, LEGEND, COMPASS & SCALE CARD (Open Top-Right Margin) ---
    card_x0, card_y0, card_x1, card_y1 = 2760, 72, 3768, 574
    draw.rounded_rectangle(
        (card_x0 + 5, card_y0 + 8, card_x1 + 5, card_y1 + 8),
        radius=24,
        fill=(0, 0, 0, 150),
    )
    draw_rounded_box(
        draw,
        (card_x0, card_y0, card_x1, card_y1),
        radius=24,
        fill=(10, 14, 22, 232),
        outline=(255, 255, 255, 58),
        width=2,
    )

    f_h1 = load_font(44, bold=True)
    f_h2 = load_font(23, bold=False)
    f_leg = load_font(22, bold=True)
    f_small = load_font(19, bold=False)

    draw.text((card_x0 + 36, card_y0 + 30), "SASTRA Deemed University", fill=(248, 250, 252, 255), font=f_h1)
    draw.text(
        (card_x0 + 36, card_y0 + 86),
        "Campus Buildings, Hostels & Canteens  ·  Thanjavur (2026)",
        fill=(186, 198, 214, 255),
        font=f_h2,
    )

    # Subtle divider
    draw.line([(card_x0 + 36, card_y0 + 132), (card_x1 - 36, card_y0 + 132)], fill=(255, 255, 255, 36), width=2)

    # 2-column Color Legend (5 categories -> 3 tidy rows)
    leg_items = list(CAT_COLORS.values())
    for idx, info in enumerate(leg_items):
        col = idx % 2
        row = idx // 2
        lx = card_x0 + 36 + col * 380
        ly = card_y0 + 158 + row * 46
        accent = info["accent"]
        draw.ellipse((lx, ly + 4, lx + 20, ly + 24), fill=(*accent, 255))
        draw.text((lx + 32, ly), info["label"], fill=(241, 245, 249, 255), font=f_leg)

    # Bottom row inside card: Scale bar (200 m ≈ 565 px on 3840w tight crop!) + North Compass
    # Exact check: native crop width = 1647px at 1.211 px/m -> 1360 m spans 3840 px -> 2.823 px/m -> 200 m = 565 px, 100 m = 282 px
    draw.line([(card_x0 + 36, card_y0 + 318), (card_x1 - 36, card_y0 + 318)], fill=(255, 255, 255, 36), width=2)

    sb_x0, sb_y = card_x0 + 36, card_y0 + 384
    sb_w = 565  # 200 meters exact!
    draw.rectangle((sb_x0, sb_y, sb_x0 + sb_w // 2, sb_y + 10), fill=(248, 250, 252, 235))
    draw.rectangle((sb_x0 + sb_w // 2, sb_y, sb_x0 + sb_w, sb_y + 10), fill=(148, 163, 184, 210))
    draw.rectangle((sb_x0, sb_y, sb_x0 + sb_w, sb_y + 10), outline=(255, 255, 255, 180), width=1)
    draw.text((sb_x0, sb_y - 28), "0", fill=(203, 213, 225, 255), font=f_small)
    draw.text((sb_x0 + sb_w // 2 - 26, sb_y - 28), "100 m", fill=(203, 213, 225, 255), font=f_small)
    draw.text((sb_x0 + sb_w - 48, sb_y - 28), "200 m", fill=(248, 250, 252, 255), font=f_small)
    draw.text(
        (sb_x0, sb_y + 24),
        "Verified via locate.sastra.edu · OpenStreetMap · SASTRA 101",
        fill=(148, 163, 184, 255),
        font=f_small,
    )

    # Crisp North Compass Rose on right side of footer row
    ncx, ncy = card_x1 - 92, card_y0 + 398
    draw.ellipse((ncx - 42, ncy - 42, ncx + 42, ncy + 42), fill=(24, 32, 48, 230), outline=(245, 183, 73, 220), width=2)
    draw.polygon([(ncx, ncy - 28), (ncx - 11, ncy + 6), (ncx, ncy - 2)], fill=(245, 183, 73, 255))
    draw.polygon([(ncx, ncy - 28), (ncx + 11, ncy + 6), (ncx, ncy - 2)], fill=(254, 240, 138, 255))
    draw.polygon([(ncx, ncy + 26), (ncx - 9, ncy + 4), (ncx + 9, ncy + 4)], fill=(148, 163, 184, 200))
    f_n = load_font(20, bold=True)
    draw.text((ncx - 8, ncy - 68), "N", fill=(245, 183, 73, 255), font=f_n)

    # Composite and save
    out = Image.alpha_composite(base, overlay).convert("RGB")
    out.save(OUT_PNG, optimize=True)
    out.save(OUT_WEBP, quality=90, method=6)
    print(f"Saved labeled 4K PNG: {OUT_PNG} ({out.size}, {OUT_PNG.stat().st_size / 1e6:.2f} MB)")
    print(f"Saved labeled 4K WebP: {OUT_WEBP} ({OUT_WEBP.stat().st_size / 1e6:.2f} MB)")


if __name__ == "__main__":
    main()
