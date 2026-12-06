from pathlib import Path
import json
root = Path(__file__).resolve().parent
images = root / "images"
extensions = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}
files = sorted(
    [p.name for p in images.iterdir() if p.is_file() and p.suffix.lower() in extensions],
    key=str.lower
) if images.exists() else []
(root / "images.json").write_text(json.dumps(files, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Generated images.json with {len(files)} images")
