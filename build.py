"""בונה מחדש את index.html מתוך הקבצים בתיקייה src.
הפעלה: python3 build.py
"""
from pathlib import Path

SRC = Path(__file__).parent / "src"
DATA = ["data1.js", "data2.js", "data3.js", "data4.js", "data5.js", "avatars.js", "photos.js"]

head = (SRC / "head.html").read_text(encoding="utf-8")
body = (SRC / "body.html").read_text(encoding="utf-8")
app = (SRC / "app.js").read_text(encoding="utf-8")
data = "".join((SRC / f).read_text(encoding="utf-8") for f in DATA)

html = head + body + "<script>\n" + data + "\n</script>\n<script>\n" + app + "\n</script>\n</body>\n</html>\n"
(Path(__file__).parent / "index.html").write_text(html, encoding="utf-8")
print("index.html נבנה מחדש")
