"""Tách câu hỏi lý thuyết trong "VLLS - Trắc nghiệm Ôn thi.docx" → questions.base.json.

    python3 -m pip install python-docx
    python3 data/parse_docx.py

Cách tài liệu đánh dấu đáp án đúng:
  * Bài 1 – Bài 5 câu 10: phương án đúng **in đậm** (cả dòng).
  * Bài 5 câu 11 – Bài 6: phương án đúng *in nghiêng* (cả dòng).
  Script nhận phương án đúng khi mọi đoạn chữ của dòng đó đậm hoặc nghiêng.

Kiểu trình bày khác nhau giữa các bài:
  * Bài 1–4: phương án là danh sách tự đánh số A./B. của Word (nhãn nằm trong
    numbering.xml) — dựng lại bằng docx_text.Numbering.
  * Bài 5–6: chữ cái gõ tay "A. ...". Nhiều câu có dòng chủ đề ("Câu 1. Định
    nghĩa Laser") rồi mới tới câu hỏi ở dòng sau → nối lại thành một câu.

Script thoát với mã lỗi khác 0 nếu số câu của bài khác EXPECTED, câu không đủ
4 phương án, hoặc không có đúng một phương án được đánh dấu.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from docx import Document  # noqa: E402
from docx.oxml.ns import qn  # noqa: E402
from docx.text.paragraph import Paragraph  # noqa: E402
from docx_text import Numbering, _num_props, clean  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'docs', 'source', 'VLLS - Trắc nghiệm Ôn thi.docx')
OUT = os.path.join(ROOT, 'data', 'questions.base.json')

# Số câu mỗi bài trong tài liệu — dùng để tự kiểm tra.
EXPECTED = {1: 12, 2: 20, 3: 18, 4: 20, 5: 30, 6: 20}

LESSON = re.compile(r'^BÀI\s*(\d+)\s*:?\s*$', re.I)
STEM = re.compile(r'^Câu\s*(\d+)\s*[.:]\s*(.*)$')
OPT = re.compile(r'^([A-D])\s*\.\s*(.*)$')

# Sửa tay sau khi tách — ghi lại lý do trong data/review_needed.md.
FIXES = {
    # Hình công thức ρv²/2 nằm giữa câu trong tài liệu gốc.
    ('b2-8', 2): 'Đại lượng ρv²/2 là áp suất thuỷ tĩnh',
    ('b2-8', 0): 'Đại lượng p là áp suất thuỷ lực',
    ('b2-8', 1): 'Đại lượng ρgh là áp suất thuỷ động',
    # Phương án bị cắt cụt trong tài liệu gốc.
    ('b1-1', 0): 'Phát biểu đúng tên gọi và chỉ ra được vị trí của các cơ quan',
    # Dấu "\" thừa cuối dòng.
    ('b4-16', 1): 'Không thay đổi.',
}
TEXT_FIXES = {
    'b2-1': ('bẫy', 'bẩy'),
}


def norm(s):
    s = clean(s)
    s = re.sub(r'\s+', ' ', s).strip()
    s = s.replace(' .', '.').replace(' ,', ',')
    return s


def run_flags(p):
    runs = [r for r in p.runs if r.text.strip()]
    if not runs:
        return False, False
    return all(r.bold for r in runs), all(r.italic for r in runs)


def main():
    doc = Document(SRC)
    numbering = Numbering(doc)
    styles_numpr = {}
    for st in doc.styles.element.findall(qn('w:style')):
        ppr = st.find(qn('w:pPr'))
        if ppr is not None and ppr.find(qn('w:numPr')) is not None:
            styles_numpr[st.get(qn('w:styleId'))] = ppr.numPr

    lessons = {}
    cur_lesson = None
    q = None
    errors = []

    for child in doc.element.body.iterchildren():
        if child.tag != qn('w:p'):
            continue
        p = Paragraph(child, doc)
        text = norm(p.text)
        np_ = _num_props(p, styles_numpr)
        label = numbering.label(*np_) if np_ else None
        has_image = bool(child.findall('.//' + qn('w:drawing')))
        if not text and not label:
            if has_image and q is not None:
                q['hasImage'] = True
            continue
        bold, italic = run_flags(p)

        m = LESSON.match(text)
        if m:
            cur_lesson = int(m.group(1))
            lessons[cur_lesson] = []
            q = None
            continue

        m = STEM.match(text)
        if m and cur_lesson:
            q = {
                'id': f'b{cur_lesson}-{m.group(1)}',
                'srcNum': int(m.group(1)),
                'text': m.group(2).strip(),
                'options': [],
                'marked': [],
            }
            lessons[cur_lesson].append(q)
            continue

        letter, body = None, None
        if label and re.fullmatch(r'[A-D]\.', label):
            letter, body = label[0], text
        else:
            m = OPT.match(text)
            if m:
                letter, body = m.group(1), m.group(2)
        if letter and q is not None:
            if letter != 'ABCD'[len(q['options'])]:
                errors.append(f"{q['id']}: phương án {letter} sai thứ tự")
            q['options'].append(norm(body))
            if bold or italic:
                q['marked'].append(len(q['options']) - 1)
            continue

        if q is not None and not q['options']:
            # Dòng chủ đề + dòng câu hỏi → nối lại. Chủ đề trong ngoặc "(X-quang – …)"
            # thì bỏ ngoặc.
            m2 = re.fullmatch(r'\((.+)\)', q['text'])
            if m2:
                q['text'] = m2.group(1)
            sep = ' ' if q['text'].endswith((':', '–', '-')) else ': '
            q['text'] = norm(q['text'].rstrip('.') + sep + text) if q['text'] else text
            continue
        if text:
            errors.append(f'bỏ qua dòng: {text[:60]!r}')

    out = []
    for num, qs in sorted(lessons.items()):
        if len(qs) != EXPECTED.get(num):
            errors.append(f'Bài {num}: {len(qs)} câu, cần {EXPECTED.get(num)}')
        for q in qs:
            for (qid, i), val in FIXES.items():
                if qid == q['id']:
                    q['options'][i] = val
            if q['id'] in TEXT_FIXES:
                a, b = TEXT_FIXES[q['id']]
                q['text'] = q['text'].replace(a, b)
            if len(q['options']) != 4:
                errors.append(f"{q['id']}: {len(q['options'])} phương án")
            if len(q['marked']) != 1:
                errors.append(f"{q['id']}: {len(q['marked'])} phương án được đánh dấu")
            out.append({
                'id': q['id'],
                'lesson': num,
                'srcNum': q['srcNum'],
                'text': q['text'],
                'options': [f'{"ABCD"[i]}. {o}' for i, o in enumerate(q['options'])],
                'correctIndex': q['marked'][0] if q['marked'] else None,
                'hasImage': q.get('hasImage', False),
            })

    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(f'{len(out)} câu → {os.path.relpath(OUT, ROOT)}')
    if errors:
        print('\n'.join('LỖI: ' + e for e in errors))
        sys.exit(1)


if __name__ == '__main__':
    main()
