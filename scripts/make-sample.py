# Gera public/samples/the-missing-spoon-sample.pdf e .epub: o capítulo um de Book One, que a biblioteca (/access)
# entrega nos botões "Download EPUB" e "Download PDF" até o servidor ter links assinados para os livros reais.
# FICTÍCIO: ficção original escrita para o projeto (09). Precisa de fpdf2 (pip install fpdf2).
# Rodar da raiz: python scripts/make-sample.py
import os
import zipfile

from fpdf import FPDF

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "samples")

TITLE = "The Missing Spoon"
SERIES = "The Pennywick Mysteries"
CHAPTER = "The Spoon Drawer"
PARAS = [
    "The kettle was still warm when Mrs. Hale found the spoon drawer open. Not wide open - she would have noticed "
    "wide open at once - but open by the width of a finger, which at the Pennywick tearoom amounted to a confession.",
    "She counted the spoons twice. Eleven. There had been twelve since the tearoom opened in 1961, and the twelfth "
    "was the silver one.",
    "Across the lane, at Number Nine, one window was still lit, and in it sat a cat who looked like someone who had "
    "seen everything and intended to say nothing.",
    "Mrs. Hale closed the drawer, then opened it again, the width of a finger, exactly as she had found it. If "
    "someone had wanted her to notice, she would let them think she hadn't. If someone hadn't, she would let them "
    "think so too.",
    "She put the kettle back on. It was going to be a long evening, and she had never once solved anything on an "
    "empty pot.",
]
INK = (28, 29, 63)
AMBER = (255, 149, 0)
NIGHT = (61, 66, 116)


def make_pdf():
    pdf = FPDF(format="A5")
    pdf.set_auto_page_break(True, margin=18)
    pdf.set_title(f"{TITLE} - sample")
    pdf.set_author("Cozy Chapter Co.")

    pdf.add_page()
    pdf.set_fill_color(*NIGHT)
    pdf.rect(0, 0, 148, 210, style="F")
    pdf.set_fill_color(*AMBER)
    pdf.rect(54, 86, 40, 46, style="F")
    pdf.set_text_color(255, 255, 255)
    pdf.set_font("Times", style="BI", size=26)
    pdf.set_xy(14, 40)
    pdf.cell(120, 12, TITLE, align="C")
    pdf.set_font("Helvetica", size=10)
    pdf.set_xy(14, 54)
    pdf.cell(120, 6, f"{SERIES} - Book One - free sample", align="C")
    pdf.set_xy(14, 190)
    pdf.cell(120, 6, "Cozy Chapter Co. - cozychapterco.com", align="C")

    pdf.add_page()
    pdf.set_text_color(*INK)
    pdf.set_font("Helvetica", style="B", size=8)
    pdf.set_xy(18, 24)
    pdf.cell(0, 5, "BOOK ONE - CHAPTER ONE")
    pdf.set_font("Times", style="B", size=18)
    pdf.set_xy(18, 32)
    pdf.cell(0, 10, CHAPTER)
    pdf.set_font("Times", size=12)
    pdf.set_xy(18, 48)
    for p in PARAS:
        pdf.multi_cell(112, 6.4, p)
        pdf.ln(4)
        pdf.set_x(18)
    pdf.set_font("Helvetica", size=8)
    pdf.set_xy(18, 190)
    pdf.cell(0, 5, "1")

    pdf.output(os.path.join(OUT, "the-missing-spoon-sample.pdf"))


def make_epub():
    body = "".join(f"<p>{p}</p>" for p in PARAS)
    chapter = f"""<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en"><head><title>{CHAPTER}</title></head>
<body><p><small>BOOK ONE · CHAPTER ONE</small></p><h1>{CHAPTER}</h1>{body}</body></html>"""
    nav = f"""<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en">
<head><title>{TITLE}</title></head><body><nav epub:type="toc"><ol><li><a href="chapter-1.xhtml">{CHAPTER}</a></li></ol></nav></body></html>"""
    opf = f"""<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="id">urn:uuid:5b0c9f0e-8f43-4c55-9a51-pennywick0001</dc:identifier>
    <dc:title>{TITLE} (sample)</dc:title>
    <dc:language>en</dc:language>
    <dc:publisher>Cozy Chapter Co.</dc:publisher>
    <meta property="dcterms:modified">2026-11-09T00:00:00Z</meta>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    <item id="c1" href="chapter-1.xhtml" media-type="application/xhtml+xml"/>
  </manifest>
  <spine><itemref idref="c1"/></spine>
</package>"""
    container = """<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>"""
    path = os.path.join(OUT, "the-missing-spoon-sample.epub")
    with zipfile.ZipFile(path, "w") as z:
        # O mimetype vai primeiro e sem compressão (regra do EPUB).
        z.writestr("mimetype", "application/epub+zip", compress_type=zipfile.ZIP_STORED)
        z.writestr("META-INF/container.xml", container, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/content.opf", opf, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/nav.xhtml", nav, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/chapter-1.xhtml", chapter, compress_type=zipfile.ZIP_DEFLATED)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    make_pdf()
    make_epub()
    print("ok:", os.listdir(OUT))
