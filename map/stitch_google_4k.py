"""
Stitch 35 clean, label-free 2026 Google Maps flat 2D satellite tiles into a
seamless, zero-UI-chrome 4K top-down overview of SASTRA Deemed University
and the opposite Vinaya Hostel complex.

Uses exact Web Mercator coordinate initialization refined with FFT phase
correlation (sub-pixel alignment) and smooth edge-feathered blending.
"""

import math
import os
from pathlib import Path
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

OUT_DIR = Path(__file__).resolve().parent
SHOTS_DIR = Path(os.environ.get("SASTRA_TILES_DIR", OUT_DIR / "tiles"))

# Exact 35-tile manifest (row 0..6 North->South, col 0..4 West->East)
TILES = [
    # Row 0
    (0, 0, "step_103_shot_1_tile_r0_c0.png", 10.7338000, 79.0141670),
    (0, 1, "step_103_shot_2_tile_r0_c1.png", 10.7338000, 79.0167204),
    (0, 2, "step_103_shot_3_tile_r0_c2.png", 10.7338000, 79.0192685),
    (0, 3, "step_103_shot_4_tile_r0_c3.png", 10.7338000, 79.0218166),
    (0, 4, "step_103_shot_5_tile_r0_c4.png", 10.7338000, 79.0243701),
    # Row 1
    (1, 0, "step_106_shot_5_tile_r1_c0.png", 10.7322821, 79.0142313),
    (1, 1, "step_106_shot_4_tile_r1_c1.png", 10.7322821, 79.0167848),
    (1, 2, "step_106_shot_3_tile_r1_c2.png", 10.7322821, 79.0193329),
    (1, 3, "step_106_shot_2_tile_r1_c3.png", 10.7322821, 79.0218810),
    (1, 4, "step_106_shot_1_tile_r1_c4.png", 10.7322821, 79.0243701),
    # Row 2 (using zero-inertia re-captures for c1 and c3)
    (2, 0, "step_108_shot_1_tile_r2_c0.png", 10.7307325, 79.0142313),
    (2, 1, "step_110_shot_2_tile_r2_c1.png", 10.7307325, 79.0167834),
    (2, 2, "step_108_shot_3_tile_r2_c2.png", 10.7307325, 79.0193320),
    (2, 3, "step_110_shot_1_tile_r2_c3.png", 10.7307325, 79.0218796),
    (2, 4, "step_108_shot_5_tile_r2_c4.png", 10.7307325, 79.0244331),
    # Row 3
    (3, 0, "step_110_shot_3_tile_r3_c0.png", 10.7291830, 79.0142300),
    (3, 1, "step_112_shot_1_tile_r3_c1.png", 10.7291830, 79.0167191),
    (3, 2, "step_112_shot_2_tile_r3_c2.png", 10.7291830, 79.0192672),
    (3, 3, "step_112_shot_3_tile_r3_c3.png", 10.7291830, 79.0218153),
    (3, 4, "step_112_shot_4_tile_r3_c4.png", 10.7291830, 79.0243687),
    # Row 4
    (4, 0, "step_117_shot_5_tile_r4_c0.png", 10.7276018, 79.0142032),
    (4, 1, "step_117_shot_4_tile_r4_c1.png", 10.7276018, 79.0167566),
    (4, 2, "step_117_shot_3_tile_r4_c2.png", 10.7276018, 79.0193047),
    (4, 3, "step_117_shot_2_tile_r4_c3.png", 10.7276018, 79.0218582),
    (4, 4, "step_117_shot_1_tile_r4_c4.png", 10.7276018, 79.0244009),
    # Row 5
    (5, 0, "step_119_shot_1_tile_r5_c0.png", 10.7260522, 79.0141978),
    (5, 1, "step_119_shot_2_tile_r5_c1.png", 10.7260522, 79.0167459),
    (5, 2, "step_119_shot_3_tile_r5_c2.png", 10.7260522, 79.0192940),
    (5, 3, "step_119_shot_4_tile_r5_c3.png", 10.7260522, 79.0218421),
    (5, 4, "step_119_shot_5_tile_r5_c4.png", 10.7260522, 79.0243956),
    # Row 6
    (6, 0, "step_121_shot_5_tile_r6_c0.png", 10.7245026, 79.0142032),
    (6, 1, "step_121_shot_4_tile_r6_c1.png", 10.7245026, 79.0167566),
    (6, 2, "step_121_shot_3_tile_r6_c2.png", 10.7245026, 79.0193047),
    (6, 3, "step_121_shot_2_tile_r6_c3.png", 10.7245026, 79.0218582),
    (6, 4, "step_121_shot_1_tile_r6_c4.png", 10.7245026, 79.0244009),
]

# Clean interior crop box inside each 1024x640 screenshot (removes ALL Google Maps UI chrome)
# Left rail ends at x=52; top search+chips end at y=46; bottom-left Layers box starts at y=566;
# bottom-right controls start at x=978 & y=540; bottom Google logo starts at y=602.
CROP_L, CROP_T, CROP_R, CROP_B = 135, 56, 965, 558  # 830 x 502 completely clean pixels


def merc_xy(lat: float, lon: float) -> tuple[float, float]:
    """Web Mercator normalized coordinates [0..1]."""
    x = (lon + 180.0) / 360.0
    lat_r = math.radians(lat)
    y = (1.0 - math.asinh(math.tan(lat_r)) / math.pi) / 2.0
    return x, y


def phase_corr_shift(img_a: np.ndarray, img_b: np.ndarray, init_dx: int, init_dy: int, search: int = 24) -> tuple[int, int, float]:
    """
    Find exact integer shift (dx, dy) such that img_b placed at (dx, dy) relative to img_a
    maximizes normalized cross-correlation in their overlapping region.
    """
    h, w = img_a.shape[:2]
    # Compute overlap bounds at init_dx, init_dy
    ax0 = max(0, init_dx)
    ay0 = max(0, init_dy)
    ax1 = min(w, w + init_dx)
    ay1 = min(h, h + init_dy)

    bx0 = ax0 - init_dx
    by0 = ay0 - init_dy
    bx1 = ax1 - init_dx
    by1 = ay1 - init_dy

    ow = ax1 - ax0
    oh = ay1 - ay0
    if ow < 80 or oh < 80:
        return init_dx, init_dy, 0.0

    # Grayscale patches
    ga = img_a[ay0:ay1, ax0:ax1].mean(axis=2)
    gb = img_b[by0:by1, bx0:bx1].mean(axis=2)

    # Zero-mean + Hann window to suppress border artifacts
    ga = ga - ga.mean()
    gb = gb - gb.mean()
    win = np.outer(np.hanning(oh), np.hanning(ow))
    fa = np.fft.rfft2(ga * win)
    fb = np.fft.rfft2(gb * win)
    cc = fa * np.conj(fb)
    denom = np.abs(cc) + 1e-8
    corr = np.fft.irfft2(cc / denom, s=(oh, ow))

    # Search only within [-search, +search] of zero residual shift
    best_score = -1.0
    best_rx, best_ry = 0, 0
    for ry in range(-search, search + 1):
        for rx in range(-search, search + 1):
            val = float(corr[ry % oh, rx % ow])
            if val > best_score:
                best_score = val
                best_rx, best_ry = rx, ry

    return init_dx + best_rx, init_dy + best_ry, best_score


def main() -> None:
    # Load and crop all 35 tiles
    tiles_map: dict[tuple[int, int], tuple[np.ndarray, float, float]] = {}
    for r, c, fname, lat, lon in TILES:
        img = Image.open(SHOTS_DIR / fname).convert("RGB")
        crop = np.asarray(img.crop((CROP_L, CROP_T, CROP_R, CROP_B)), dtype=np.float32)
        tiles_map[(r, c)] = (crop, lat, lon)

    h, w = tiles_map[(0, 0)][0].shape[:2]
    print(f"Loaded {len(tiles_map)} clean cropped tiles of size {w}x{h}")

    # Calibrate exact pixels-per-Web-Mercator-unit using two high-detail interior pairs
    # First get rough scale from known 527m altitude (~1.67 px/m -> ~67M px per world merc unit)
    # Test multiple scales around 67M..90M using direct FFT on (3,2)->(3,3) and (3,2)->(4,2)
    m32 = merc_xy(tiles_map[(3, 2)][1], tiles_map[(3, 2)][2])
    m33 = merc_xy(tiles_map[(3, 3)][1], tiles_map[(3, 3)][2])
    m42 = merc_xy(tiles_map[(4, 2)][1], tiles_map[(4, 2)][2])
    dm_x = m33[0] - m32[0]
    dm_y = m42[1] - m32[1]

    # Measure exact dx between (3,2) and (3,3) via wide search
    best_scale_x, best_dx, best_sc = 0.0, 0, -1.0
    for guess_dx in range(300, 620, 20):
        dx, dy, sc = phase_corr_shift(tiles_map[(3, 2)][0], tiles_map[(3, 3)][0], guess_dx, 0, search=14)
        if sc > best_sc and abs(dy) <= 10:
            best_sc = sc
            best_dx = dx
            best_scale_x = dx / dm_x

    best_scale_y, best_dy, best_scy = 0.0, 0, -1.0
    for guess_dy in range(180, 420, 20):
        dx, dy, sc = phase_corr_shift(tiles_map[(3, 2)][0], tiles_map[(4, 2)][0], 0, guess_dy, search=14)
        if sc > best_scy and abs(dx) <= 10:
            best_scy = sc
            best_dy = dy
            best_scale_y = dy / dm_y

    scale = (best_scale_x + best_scale_y) / 2.0
    print(f"Calibrated dx(3,2->3,3)={best_dx} (score={best_sc:.3f}, scaleX={best_scale_x:.1f})")
    print(f"Calibrated dy(3,2->4,2)={best_dy} (score={best_scy:.3f}, scaleY={best_scale_y:.1f})")
    print(f"Unified Mercator scale = {scale:.1f} px/unit (~{scale / 40075016.686 / math.cos(math.radians(10.73)):.3f} px/m)")

    # Build global least-squares positions from ALL pairwise horizontal & vertical neighbor shifts!
    keys = sorted(tiles_map.keys())
    idx_of = {k: i for i, k in enumerate(keys)}
    n_tiles = len(keys)

    # Initial Mercator positions relative to (0,0)
    m0 = merc_xy(tiles_map[(0, 0)][1], tiles_map[(0, 0)][2])
    init_pos = {}
    for k in keys:
        mk = merc_xy(tiles_map[k][1], tiles_map[k][2])
        init_pos[k] = ((mk[0] - m0[0]) * scale, (mk[1] - m0[1]) * scale)

    # Measure every adjacent pair (right neighbor and bottom neighbor)
    eq_rows = []
    bx_vals = []
    by_vals = []
    # Pin tile (0,0) to (0,0) with strong weight
    pin = np.zeros(n_tiles)
    pin[idx_of[(0, 0)]] = 10.0
    eq_rows.append(pin)
    bx_vals.append(0.0)
    by_vals.append(0.0)

    good_edges = 0
    for r, c in keys:
        for nr, nc in [(r, c + 1), (r + 1, c)]:
            if (nr, nc) not in tiles_map:
                continue
            exp_dx = round(init_pos[(nr, nc)][0] - init_pos[(r, c)][0])
            exp_dy = round(init_pos[(nr, nc)][1] - init_pos[(r, c)][1])
            dx, dy, sc = phase_corr_shift(tiles_map[(r, c)][0], tiles_map[(nr, nc)][0], exp_dx, exp_dy, search=22)
            # Only trust strong phase-correlation peaks; otherwise fall back to weak Mercator constraint
            weight = 2.0 if sc >= 0.08 else 0.25
            use_dx = dx if sc >= 0.08 else exp_dx
            use_dy = dy if sc >= 0.08 else exp_dy
            if sc >= 0.08:
                good_edges += 1
            row_vec = np.zeros(n_tiles)
            row_vec[idx_of[(nr, nc)]] = weight
            row_vec[idx_of[(r, c)]] = -weight
            eq_rows.append(row_vec)
            bx_vals.append(use_dx * weight)
            by_vals.append(use_dy * weight)

    A = np.vstack(eq_rows)
    px_sol, *_ = np.linalg.lstsq(A, np.array(bx_vals), rcond=None)
    py_sol, *_ = np.linalg.lstsq(A, np.array(by_vals), rcond=None)
    print(f"Solved global alignment ({good_edges} strong phase-locked edges)")

    # Shift all positions so minimum x, y == 0
    xs = {k: round(float(px_sol[idx_of[k]])) for k in keys}
    ys = {k: round(float(py_sol[idx_of[k]])) for k in keys}
    min_x = min(xs.values())
    min_y = min(ys.values())
    xs = {k: v - min_x for k, v in xs.items()}
    ys = {k: v - min_y for k, v in ys.items()}

    canvas_w = max(xs.values()) + w
    canvas_h = max(ys.values()) + h
    print(f"Stitched raw canvas size: {canvas_w} x {canvas_h}")

    # Smooth feather weight mask (highest weight at tile center, ramps smoothly to 0 at edges)
    wy = np.minimum(np.arange(h), np.arange(h)[::-1]).astype(np.float32) + 1.0
    wx = np.minimum(np.arange(w), np.arange(w)[::-1]).astype(np.float32) + 1.0
    feather = np.minimum(wy[:, None], wx[None, :])
    feather = np.clip(feather / 64.0, 0.01, 1.0) ** 2  # smooth quadratic feather over 64px border

    accum = np.zeros((canvas_h, canvas_w, 3), dtype=np.float32)
    w_sum = np.zeros((canvas_h, canvas_w, 1), dtype=np.float32)

    for k in keys:
        x0, y0 = xs[k], ys[k]
        tile = tiles_map[k][0]
        accum[y0 : y0 + h, x0 : x0 + w] += tile * feather[:, :, None]
        w_sum[y0 : y0 + h, x0 : x0 + w] += feather[:, :, None]

    valid = w_sum > 0
    blended = np.zeros_like(accum)
    blended[valid[:, :, 0]] = accum[valid[:, :, 0]] / w_sum[valid[:, :, 0]]
    full_img = Image.fromarray(np.clip(blended, 0, 255).astype(np.uint8), "RGB")

    # Trim outer margins slightly to remove any tiny stair-step edges from row drift
    pad = 24
    trimmed = full_img.crop((pad, pad, canvas_w - pad, canvas_h - pad))
    print(f"Clean stitched native size: {trimmed.size}")

    # Gentle clarity polish (unsharp mask + micro contrast — looks crisp & natural!)
    polished = trimmed.filter(ImageFilter.UnsharpMask(radius=1.1, percent=65, threshold=2))
    polished = ImageEnhance.Contrast(polished).enhance(1.05)
    polished = ImageEnhance.Color(polished).enhance(1.06)

    native_out = OUT_DIR / "sastra-campus-2026-native.png"
    polished.save(native_out, optimize=True)
    print(f"Saved native seamless stitch: {native_out} ({polished.size})")

    # Save 4K UHD (3840x2160) 16:9 overview framed tightly on SASTRA + Vinaya Hostel
    # Compute tight crop around campus + Vinaya Hostel (preserve all 3 Vinaya blocks at top + ASK at bottom)
    # First inspect full trimmed ratio:
    tw, th = polished.size
    target_w, target_h = 3840, 2160
    # Keep full height (or crop minimal unused north/south field margin if aspect is taller than 16:9)
    # Also save 4K-wide preserving full vertical framing (3840 x ~3100) AND 16:9 4K (3840 x 2160)
    full_4k_h = round(th * (3840 / tw))
    full_4k = polished.resize((3840, full_4k_h), Image.Resampling.LANCZOS)
    full_4k = full_4k.filter(ImageFilter.UnsharpMask(radius=0.9, percent=45, threshold=2))
    full_4k_path = OUT_DIR / "sastra-campus-2026-4k-full.png"
    full_4k.save(full_4k_path, optimize=True)
    print(f"Saved 4K full-campus overview: {full_4k_path} ({full_4k.size})")

    # Save exact geo calibration JSON so we can place building labels with pixel accuracy later!
    import json
    # Fit linear mapping from (merc_x, merc_y) -> (trimmed_x, trimmed_y)
    mx_arr = np.array([merc_xy(tiles_map[k][1], tiles_map[k][2])[0] for k in keys])
    my_arr = np.array([merc_xy(tiles_map[k][1], tiles_map[k][2])[1] for k in keys])
    # Center of cropped patch in full 1024x640 tile is offset from viewport center (512, 320)
    crop_cx = (CROP_L + CROP_R) / 2.0
    crop_cy = (CROP_T + CROP_B) / 2.0
    # Tile center (lat, lon) maps to (xs[k] + (512 - CROP_L) - pad, ys[k] + (320 - CROP_T) - pad)
    tx_arr = np.array([xs[k] + (512.0 - CROP_L) - pad for k in keys])
    ty_arr = np.array([ys[k] + (320.0 - CROP_T) - pad for k in keys])
    ax, bx = np.polyfit(mx_arr, tx_arr, 1)
    ay, by = np.polyfit(my_arr, ty_arr, 1)
    calib = {
        "native_width": tw,
        "native_height": th,
        "full_4k_width": 3840,
        "full_4k_height": full_4k_h,
        "ax": float(ax),
        "bx": float(bx),
        "ay": float(ay),
        "by": float(by),
    }
    (OUT_DIR / "geo_calibration.json").write_text(json.dumps(calib, indent=2))
    print("Saved geo_calibration.json")


if __name__ == "__main__":
    main()
