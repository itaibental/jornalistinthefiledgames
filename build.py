"""בונה מחדש את שני המשחקים מתוך קבצי המקור.
הפעלה: python3 build.py

index.html הוא תפריט הפתיחה "משחקי אתיקה", והוא נכתב ביד.
journalist.html נבנה מהתיקייה src (עיתונאי בשטח).
photos.html נבנה מהתיקייה photos-src (לפרסם או לגנוז?).
"""
from pathlib import Path

ROOT = Path(__file__).parent
GAMES = [
    ("src", ["data1.js", "data2.js", "data3.js", "data4.js", "data5.js", "avatars.js", "photos.js"], "journalist.html"),
    ("photos-src", ["data1.js", "data2.js", "data3.js", "data4.js", "avatars.js", "photos.js"], "photos.html"),
]
back = (ROOT / "hub-back.js").read_text(encoding="utf-8")

for folder, data_files, out in GAMES:
    src = ROOT / folder
    head = (src / "head.html").read_text(encoding="utf-8")
    body = (src / "body.html").read_text(encoding="utf-8")
    app = (src / "app.js").read_text(encoding="utf-8")
    data = "\n".join((src / f).read_text(encoding="utf-8") for f in data_files)
    html = (head + body + "<script>\n" + data + "\n</script>\n<script>\n" + app
            + "\n</script>\n<script>\n" + back + "\n</script>\n</body>\n</html>\n")
    (ROOT / out).write_text(html, encoding="utf-8")
    print(out, "built")
