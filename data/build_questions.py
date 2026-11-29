"""Gộp câu lý thuyết + giải thích + câu bài tập → data/questions.json (file web import).

    python3 data/parse_docx.py        # → questions.base.json
    python3 data/build_exercises.py   # → exercises.json
    python3 data/build_questions.py   # → questions.json

Kiểm tra và thoát với mã lỗi khác 0 nếu câu lý thuyết thiếu giải thích, có
giải thích thừa (id không tồn tại), hoặc bài trong lessons.meta.json không có câu.
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data')


def load(name):
    with open(os.path.join(DATA, name), encoding='utf-8') as f:
        return json.load(f)


# Hình đi kèm câu hỏi (hiện ngay dưới đề bài) — nằm trong public/.
FIGURES = {
    'b5-29': {'src': 'images/phau-thuat-can-thi.png',
              'alt': 'Bốn phương pháp phẫu thuật chữa tật cận thị: Hình 1 LASIK, Hình 2 laser trong giác mạc, '
                     'Hình 3 RK, Hình 4 PRK'},
}

# Tên 10 dạng bài tập — đồng bộ với src/lib/formulas.js (trang Công thức).
DANG = {
    1: 'Đòn bẩy & momen lực',
    2: 'Áp suất chất lỏng',
    3: 'Phương trình liên tục',
    4: 'Phương trình Bernoulli',
    5: 'Công thức Poiseuille',
    6: 'Hiện tượng bề mặt chất lỏng',
    7: 'Vận tốc truyền âm',
    8: 'Mức cường độ âm',
    9: 'Hiệu ứng Doppler',
    10: 'Tác dụng nhiệt của Laser',
}


def main():
    meta = load('lessons.meta.json')
    base = load('questions.base.json')
    explain = load('explanations.json')
    exercises = load('exercises.json')
    errors = []

    used = set()
    lessons = []
    for i, l in enumerate(meta['lessons'], 1):
        src = l['source']
        qs = []
        if 'lesson' in src:
            for b in base:
                if b['lesson'] != src['lesson']:
                    continue
                e = explain.get(b['id'])
                used.add(b['id'])
                if not e or not e.get('explain'):
                    errors.append(f"{b['id']}: thiếu giải thích")
                    e = {}
                qs.append({
                    'id': b['id'],
                    'num': b['srcNum'],
                    'text': b['text'],
                    'options': b['options'],
                    'correct': b['options'][b['correctIndex']],
                    'explain': e.get('explain'),
                    'tip': e.get('tip'),
                    'figure': FIGURES.get(b['id']),
                    'exercise': False,
                    'dang': None,
                })
        else:
            for x in exercises:
                if x['de'] != src['de']:
                    continue
                qs.append({
                    'id': x['id'],
                    'num': x['srcNum'],
                    'text': x['text'],
                    'options': x['options'],
                    'correct': x['options'][x['correctIndex']],
                    'explain': x['explain'],
                    'tip': x.get('tip'),
                    'figure': None,
                    'exercise': x['exercise'],
                    'dang': {'num': x['dang'], 'title': DANG[x['dang']]},
                })
        if not qs:
            errors.append(f"{l['id']}: không có câu hỏi")
        name = l['label'] if l['part'] == 'bai-tap' else f"{l['label']} · {l['short']}"
        lessons.append({**{k: v for k, v in l.items() if k != 'source'}, 'num': i, 'name': name, 'questions': qs})

    for k in explain:
        if k not in used:
            errors.append(f'{k}: có giải thích nhưng không có câu hỏi')

    out = {'parts': meta['parts'], 'lessons': lessons}
    with open(os.path.join(DATA, 'questions.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    total = sum(len(l['questions']) for l in lessons)
    stars = sum(q['exercise'] for l in lessons for q in l['questions'])
    print(f'{total} câu ({stars} câu bài tập ★) trong {len(lessons)} bài → data/questions.json')
    if errors:
        print('\n'.join('LỖI: ' + e for e in errors))
        sys.exit(1)


if __name__ == '__main__':
    main()
