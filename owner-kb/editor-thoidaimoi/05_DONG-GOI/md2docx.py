# md2docx.py: chuyển Markdown đơn giản sang .docx chỉ bằng thư viện chuẩn Python.
# Hỗ trợ: # tiêu đề 1–3, đoạn văn, - gạch đầu dòng, 1. đánh số, bảng |..|, ```code```, > trích, **đậm**, `code`.
# Chạy: python md2docx.py in.md out.docx
import re, sys, zipfile
from xml.sax.saxutils import escape

src, dst = sys.argv[1], sys.argv[2]
lines = open(src, encoding='utf-8').read().splitlines()
FONT = 'Arial'


def runs(text, base=''):
    out = []
    for part in re.split(r'(\*\*[^*]+\*\*|`[^`]+`)', text):
        if not part: continue
        rpr = base
        if part.startswith('**') and part.endswith('**'): part, rpr = part[2:-2], rpr + '<w:b/>'
        elif part.startswith('`') and part.endswith('`'):
            part, rpr = part[1:-1], rpr + '<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:cs="Consolas"/><w:shd w:val="clear" w:fill="EEEEEE"/>'
        out.append(f'<w:r><w:rPr>{rpr}</w:rPr><w:t xml:space="preserve">{escape(part)}</w:t></w:r>')
    return ''.join(out)


def para(text, style=None, ind=0, extra='', base=''):
    ppr = (f'<w:pStyle w:val="{style}"/>' if style else '') + (f'<w:ind w:left="{ind}" w:hanging="280"/>' if ind else '') + extra
    return f'<w:p><w:pPr>{ppr}</w:pPr>{runs(text, base)}</w:p>'


def table(rows):
    cells = [[c.strip() for c in r.strip().strip('|').split('|')] for r in rows]
    cells = [r for r in cells if not all(re.fullmatch(r':?-+:?', c) for c in r)]
    n = max(len(r) for r in cells)
    x = ['<w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/><w:tblW w:w="5000" w:type="pct"/>'
         '<w:tblBorders>' + ''.join(f'<w:{b} w:val="single" w:sz="4" w:color="BBBBBB"/>' for b in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV')) +
         '</w:tblBorders></w:tblPr>']
    for i, r in enumerate(cells):
        x.append('<w:tr>')
        for j in range(n):
            t = r[j] if j < len(r) else ''
            shd = '<w:shd w:val="clear" w:fill="E8E4F5"/>' if i == 0 else ''
            x.append(f'<w:tc><w:tcPr>{shd}</w:tcPr>{para(t, base="<w:b/>" if i == 0 else "")}</w:tc>')
        x.append('</w:tr>')
    x.append('</w:tbl>')
    return ''.join(x) + para('')


body, i = [], 0
while i < len(lines):
    l = lines[i]
    if l.startswith('```'):
        i += 1
        while i < len(lines) and not lines[i].startswith('```'):
            body.append(para(lines[i] or ' ', extra='<w:shd w:val="clear" w:fill="F3F3F3"/><w:spacing w:after="0"/>',
                             base='<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:cs="Consolas"/><w:sz w:val="18"/>').replace('**', ''))
            i += 1
        i += 1; continue
    if l.startswith('|'):
        rows = []
        while i < len(lines) and lines[i].startswith('|'): rows.append(lines[i]); i += 1
        body.append(table(rows)); continue
    m = re.match(r'^(#{1,3})\s+(.*)', l)
    if m: body.append(para(m.group(2), f'Heading{len(m.group(1))}'))
    elif re.match(r'^\s*-\s+', l):
        lvl = (len(l) - len(l.lstrip())) // 2
        body.append(para('•  ' + re.sub(r'^\s*-\s+', '', l), ind=360 + 360 * lvl))
    elif re.match(r'^\s*\d+\.\s+', l): body.append(para(l.strip(), ind=360))
    elif l.startswith('>'): body.append(para(l.lstrip('> '), extra='<w:ind w:left="567"/>', base='<w:i/><w:color w:val="555555"/>'))
    elif l.strip() == '---': body.append('<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="6" w:color="CCCCCC"/></w:pBdr></w:pPr></w:p>')
    elif l.strip(): body.append(para(l))
    i += 1

NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
doc = f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document {NS}><w:body>{"".join(body)}' \
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>'


def hstyle(n, sz, color):
    return (f'<w:style w:type="paragraph" w:styleId="Heading{n}"><w:name w:val="heading {n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/>'
            f'<w:pPr><w:keepNext/><w:spacing w:before="{360 if n == 1 else 240}" w:after="120"/><w:outlineLvl w:val="{n - 1}"/></w:pPr>'
            f'<w:rPr><w:b/><w:color w:val="{color}"/><w:sz w:val="{sz}"/></w:rPr></w:style>')


styles = (f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles {NS}>'
          f'<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="{FONT}" w:hAnsi="{FONT}" w:cs="{FONT}" w:eastAsia="{FONT}"/><w:sz w:val="21"/></w:rPr></w:rPrDefault>'
          '<w:pPrDefault><w:pPr><w:spacing w:after="100" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
          '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'
          + hstyle(1, 36, '3B2A7A') + hstyle(2, 28, '3B2A7A') + hstyle(3, 24, '4A4A4A') +
          '<w:style w:type="table" w:styleId="TableGrid"><w:name w:val="Table Grid"/><w:tblPr><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>'
          '</w:styles>')
ct = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
      '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>')
rels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
drels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
         '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('[Content_Types].xml', ct); z.writestr('_rels/.rels', rels)
    z.writestr('word/document.xml', doc); z.writestr('word/styles.xml', styles); z.writestr('word/_rels/document.xml.rels', drels)
print('OK', dst)
