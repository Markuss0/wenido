"""Render README.md into a paginated German developer guide."""
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Preformatted, Spacer, KeepTogether, PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

root = Path(__file__).resolve().parents[1]
out = root / 'output/pdf/Wenido-Entwickleranleitung.pdf'
out.parent.mkdir(parents=True, exist_ok=True)
for name, file in [('Guide','arial.ttf'),('GuideBold','arialbd.ttf'),('Code','consola.ttf')]:
    pdfmetrics.registerFont(TTFont(name,str(Path('C:/Windows/Fonts')/file)))
body = ParagraphStyle('Body',fontName='Guide',fontSize=10.5,leading=15,spaceAfter=9)
head = ParagraphStyle('Head',fontName='GuideBold',fontSize=15,leading=20,spaceBefore=15,spaceAfter=8,keepWithNext=True,textColor=colors.HexColor('#1d344c'))
title = ParagraphStyle('Title',parent=head,fontSize=26,leading=32,spaceBefore=0,spaceAfter=20)
code = ParagraphStyle('Code',fontName='Code',fontSize=7.1,leading=12,backColor=colors.HexColor('#f0f3f7'),borderPadding=9,spaceBefore=7,spaceAfter=13)
story=[]; pending=[]; block=[]; in_code=False
def flush():
    if pending:
        text=' '.join(pending)
        import re
        text=re.sub(r'`([^`]+)`',r'\1',text)
        story.append(Paragraph(escape(text),body)); pending.clear()
for line in (root/'README.md').read_text(encoding='utf-8').splitlines():
    if line.startswith('```'):
        flush()
        if in_code:
            # Explicit wrapping keeps long Compose commands within the page.
            import textwrap
            rows=[]
            for row in block:
                rows.extend(textwrap.wrap(row,width=116,subsequent_indent='  ',break_long_words=False,break_on_hyphens=False) or [''])
            story.append(Preformatted('\n'.join(rows),code)); block=[]
        in_code=not in_code; continue
    if in_code: block.append(line); continue
    if line.startswith('# '):
        flush(); story.append(Paragraph(escape(line[2:]),title))
    elif line.startswith('## '):
        flush()
        story.append(Paragraph(escape(line[3:]),head))
    elif not line.strip(): flush()
    elif line.startswith('- '):
        flush(); pending.append('• '+line[2:]); flush()
    else: pending.append(line)
flush()
def footer(c,doc):
    c.setStrokeColor(colors.HexColor('#dce3eb')); c.line(46,43,549,43)
    c.setFont('Guide',8); c.setFillColor(colors.HexColor('#607089'))
    c.drawString(46,29,'WENIDO | Entwicklerübergabe | 11.11.2026')
    c.drawRightString(549,29,str(doc.page))
SimpleDocTemplate(str(out),pagesize=(595.28,841.89),leftMargin=46,rightMargin=46,topMargin=42,bottomMargin=59).build(story,onFirstPage=footer,onLaterPages=footer)
print(out)
