from PIL import Image
import numpy as np
import os

MENU_DIR = r'c:/Users/Direncinho/Downloads/AliBabaFinal/AliBabaFinal/menu'
OUT_DIR = r'c:/Users/Direncinho/Downloads/AliBabaFinal/AliBabaFinal/menu-photos'
os.makedirs(OUT_DIR, exist_ok=True)

def auto_crop_whitespace(img, threshold=240, margin=5):
    """Trim white borders from cropped image."""
    arr = np.array(img)
    # Find non-white pixels
    mask = (arr[:,:,0] < threshold) | (arr[:,:,1] < threshold) | (arr[:,:,2] < threshold)
    if not mask.any():
        return img
    rows = np.any(mask, axis=1)
    cols = np.any(mask, axis=0)
    rmin, rmax = np.where(rows)[0][[0, -1]]
    cmin, cmax = np.where(cols)[0][[0, -1]]
    # Add small margin
    rmin = max(0, rmin - margin)
    rmax = min(img.height - 1, rmax + margin)
    cmin = max(0, cmin - margin)
    cmax = min(img.width - 1, cmax + margin)
    return img.crop((cmin, rmin, cmax, rmax))

def detect_item_positions(img, x_start, x_end, y_start, y_end, expected_count):
    """Detect vertical positions of food photos by finding colored bands."""
    arr = np.array(img)
    # Look at the photo column only
    strip = arr[y_start:y_end, x_start:x_end]
    # Colored pixel density per row
    mask = ~((strip[:,:,0] > 230) & (strip[:,:,1] > 230) & (strip[:,:,2] > 230))
    row_density = mask.mean(axis=1)  # fraction of non-white pixels per row

    # Smooth the density
    kernel = 15
    smoothed = np.convolve(row_density, np.ones(kernel)/kernel, mode='same')

    # Find item centers: regions where density > threshold
    threshold = 0.15
    in_item = False
    items = []
    start = 0
    for i, v in enumerate(smoothed):
        if v > threshold and not in_item:
            in_item = True
            start = i
        elif v <= threshold and in_item:
            in_item = False
            items.append((start + y_start, i + y_start))
    if in_item:
        items.append((start + y_start, len(smoothed) + y_start))

    return items

# Define pages with their items and coordinate ranges
# Format: (filename, x_range, y_range, items_list)
# x_range and y_range define the area to search for food photos

pages = [
    # Page 1: Çorba + Ara Sıcaklar (LEFT page)
    ("WhatsApp Image 2026-04-05 at 12.34.55.jpeg",
     (480, 880), (100, 1700),
     ["Gunun Corbasi", "Findik Lahmacun", "Cigkofte", "Pastirmali Humus",
      "Icli Kofte", "Patates Kizartmasi", "Bulgur Pilavi"]),

    # Page 2: Taş Fırın Ürünleri (RIGHT page)
    ("WhatsApp Image 2026-04-05 at 12.34.55 (1).jpeg",
     (750, 1180), (340, 1600),
     ["Sucuklu Kasarli Pide", "Kavurmali Kasarli Pide", "Pastirmali Kasarli Pide",
      "Vejeteryan Pide", "Kusbasili Pide", "Tavuklu Kasarli Pide"]),

    # Page 3: Taş Fırın devam (LEFT page)
    ("WhatsApp Image 2026-04-05 at 12.34.55 (2).jpeg",
     (480, 950), (100, 1600),
     ["Mantarli Tavuklu Kasarli Pide", "Ali Baba Karisik Pide", "Kiymali Pide",
      "Kiymali Kasarli Pide", "Kasarli Pide", "Kusbasili Kasarli Pide"]),

    # Page 4: Karadeniz Pideleri + Lahmacun (RIGHT page)
    ("WhatsApp Image 2026-04-05 at 12.34.56.jpeg",
     (680, 1130), (140, 1700),
     ["Pastirmali Karadeniz Pidesi", "Trabzon Peynirli Pide", "Kavurmali Trabzon Pide",
      "Peynirli ve Yumurtali Trabzon Pidesi", "Antep Lahmacun", "Ali Baba Lahmacun",
      "Kasarli Lahmacun"]),

    # Page 5: Kebap Çeşitleri (LEFT page)
    ("WhatsApp Image 2026-04-05 at 12.34.57.jpeg",
     (530, 970), (180, 1700),
     ["Ali Baba Karisik Kebap", "Adana Kebap", "Urfa Kebap",
      "Yogurtlu Adana Urfa Kebap", "Kuzu Sis Kebap", "Cop Sis Kebap"]),

    # Page 6: Kebap devam (RIGHT page)
    ("WhatsApp Image 2026-04-05 at 12.34.58.jpeg",
     (680, 1120), (350, 1850),
     ["Patlicanli Kebap", "Beyti Sarma", "Soslu Beyti Sarma", "Kofte",
      "Alinazik", "Tavuk Kanat", "Yogurtlu Sis Kebap"]),

    # Page 7: Kebap devam (LEFT page)
    ("WhatsApp Image 2026-04-05 at 12.34.58 (1).jpeg",
     (480, 950), (100, 1700),
     ["Fistikli Kebap", "Tavuk Sis", "Ciger Sis",
      "Kuzu Sis Sac Tava", "Tavuk Sis Sac Tava", "Metrelik Kebap"]),

    # Page 8: Dürüm Çeşitleri (RIGHT page)
    ("WhatsApp Image 2026-04-05 at 12.34.59.jpeg",
     (680, 1120), (250, 1800),
     ["Et Doner Durum", "Kuzu Sis Durum", "Ciger Durum", "Urfa Adana Durum",
      "Cop Sis Durum", "Adana Urfa Lahmacun Durum", "Tavuk Durum", "Balik Durum"]),

    # Page 9: Ali Baba Özel Lezzetler (LEFT page)
    ("WhatsApp Image 2026-04-05 at 12.34.59 (1).jpeg",
     (460, 950), (100, 1700),
     ["2 Kisilik Ali Baba Karisik Kebap", "Testi Kebabi", "Sultan Sarmasi",
      "Kuzu Pirzola", "Ali Baba Kusbasi Sote", "2 Kisilik Mantarli Pirzola"]),

    # Page 10: Ali Baba Özel devam (RIGHT page)
    ("WhatsApp Image 2026-04-05 at 12.34.59 (2).jpeg",
     (680, 1120), (200, 1650),
     ["Kiremitte Kuzu", "Kiremitte Tavuk", "Surpriz Kebap",
      "2 Kisilik Abugannush Kasarli Pirzola", "Alinazik Sis Kebap", "Iskender"]),

    # Page 11: Meze Çeşitleri (LEFT page)
    ("WhatsApp Image 2026-04-05 at 12.34.59 (3).jpeg",
     (460, 900), (100, 1700),
     ["Karpuz Tabagi", "Meyve Tabagi", "Haydari", "Ezme Tabagi",
      "Humus", "Abugannush", "Muttebel"]),

    # Page 12: Meze devam + Salata (RIGHT page)
    ("WhatsApp Image 2026-04-05 at 12.34.59 (4).jpeg",
     (650, 1100), (100, 1700),
     ["Tursu Tabagi", "Piyaz", "Zeytin Salatasi", "Karisik Meze Tabagi",
      "Gavurdag Salatasi", "Mevsim Salatasi", "Coban Salatasi"]),

    # Page 13: Salata devam + Tatlı (LEFT page)
    ("WhatsApp Image 2026-04-05 at 12.34.59 (5).jpeg",
     (460, 900), (50, 1650),
     ["Kasik Salatasi", "Ton Balikli Mevsim Salatasi", "Hellim Peynirli Mevsim Salatasi",
      "Hasir Kadayif", "Katmer", "Kunefe"]),

    # Page 14: Kokteyl Çeşitleri (RIGHT page) - horizontal layout, 3 drinks side by side
    ("WhatsApp Image 2026-04-05 at 12.34.59 (6).jpeg",
     None, None,  # Special handling
     ["Meyve Kokteyli", "Sex on the Beach", "Mojito"]),
]

count = 0
for filename, x_range, y_range, items in pages:
    filepath = os.path.join(MENU_DIR, filename)
    img = Image.open(filepath)

    # Special case for cocktail page (side by side layout)
    if x_range is None:
        # Cocktails are arranged horizontally
        cocktail_crops = [
            ((520, 500, 770, 950), "Meyve Kokteyli"),
            ((770, 500, 1060, 950), "Sex on the Beach"),
            ((1060, 500, 1400, 950), "Mojito"),
        ]
        for box, name in cocktail_crops:
            cropped = auto_crop_whitespace(img.crop(box))
            out_path = os.path.join(OUT_DIR, f"{name}.jpg")
            cropped.save(out_path, "JPEG", quality=92)
            count += 1
            print(f"  -> {name}.jpg")
        continue

    x_start, x_end = x_range
    y_start, y_end = y_range

    # Detect vertical positions of items
    detected = detect_item_positions(img, x_start, x_end, y_start, y_end, len(items))

    print(f"\n{filename}: detected {len(detected)} regions, expected {len(items)}")

    if len(detected) == len(items):
        # Perfect match - use detected positions
        for (yt, yb), name in zip(detected, items):
            box = (x_start, yt, x_end, yb)
            cropped = auto_crop_whitespace(img.crop(box))
            out_path = os.path.join(OUT_DIR, f"{name}.jpg")
            cropped.save(out_path, "JPEG", quality=92)
            count += 1
            print(f"  -> {name}.jpg ({box})")
    else:
        # Fallback: evenly divide the y range
        print(f"  Using even division fallback")
        item_height = (y_end - y_start) // len(items)
        for i, name in enumerate(items):
            yt = y_start + i * item_height
            yb = yt + item_height
            box = (x_start, yt, x_end, yb)
            cropped = auto_crop_whitespace(img.crop(box))
            out_path = os.path.join(OUT_DIR, f"{name}.jpg")
            cropped.save(out_path, "JPEG", quality=92)
            count += 1
            print(f"  -> {name}.jpg ({box})")

print(f"\n=== Total: {count} product photos extracted! ===")
