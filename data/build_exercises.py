"""Sinh 40 câu bài tập (4 đề "Kiểm tra định kỳ" 261–264, ảnh trong docs/source/)
thành câu trắc nghiệm 4 phương án → data/exercises.json.

    python3 data/build_exercises.py

Đề gốc chỉ có câu hỏi, không có phương án và đáp án. Script tự tính đáp án đúng
theo đúng công thức trong "Tong_Hop_Cong_Thuc_Va_Chu_Thich_Ky_Hieu.pdf" (xem
trang Công thức), rồi tạo 3 phương án nhiễu từ các lỗi hay gặp khi giải — mỗi
phương án nhiễu ghi rõ lỗi trong `why` để kiểm tra lại. Lời giải trong `explain`
cũng được sinh từ cùng số liệu nên luôn khớp đáp án.

Phương án số được xếp tăng dần (cách trình bày quen thuộc của đề tính toán), nên
vị trí đáp án đúng thay đổi tự nhiên giữa các câu.
"""
import json
import math
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'data', 'exercises.json')

SUP = str.maketrans('-0123456789', '⁻⁰¹²³⁴⁵⁶⁷⁸⁹')


# ---- định dạng số kiểu Việt Nam (dấu phẩy thập phân) -------------------------
def num(x, dec=2):
    """Số thập phân, bỏ số 0 thừa: 3.50 → '3,5'; 1778.3 → '1778,3'."""
    s = f'{x:.{dec}f}'
    if '.' in s:
        s = s.rstrip('0').rstrip('.')
    ip, _, fp = s.partition('.')
    neg = ip.startswith('-')
    ip = ip.lstrip('-')
    if len(ip) > 4:  # nhóm nghìn bằng dấu cách: 31623 → 31 623
        ip = f'{int(ip):,}'.replace(',', ' ')
    return ('-' if neg else '') + ip + (',' + fp if fp else '')


def sig(x, n=3):
    """Làm tròn n chữ số có nghĩa, không dùng dạng lũy thừa."""
    if x == 0:
        return '0'
    d = max(0, n - 1 - int(math.floor(math.log10(abs(x)))))
    return num(round(x, d), d)


def sci(x, n=3):
    """Dạng a,bc×10ⁿ."""
    e = int(math.floor(math.log10(abs(x))))
    m = x / 10 ** e
    if round(m, n - 1) >= 10:
        e += 1
        m = x / 10 ** e
    return f'{num(round(m, n - 1), n - 1)}×10{str(e).translate(SUP)}'


def pa(x):
    return f'{sci(x)} Pa' if x >= 1000 else f'{sig(x)} Pa'


# ---- các dạng bài ------------------------------------------------------------
LEVER_OPTS = ['Đòn bẩy loại 1', 'Đòn bẩy loại 2', 'Đòn bẩy loại 3', 'Không phải đòn bẩy']


def lever(kind):
    if kind == 'nhon-got':
        why = ('Nhón gót: điểm tựa O ở mũi bàn chân (một đầu), lực F của cơ bắp chân '
               'kéo ở gót (đầu kia), trọng lượng P của cơ thể đặt ở khoảng giữa (cổ chân).')
    else:
        why = ('Xe cút kít: điểm tựa O là bánh xe (một đầu), tay nâng ở đầu kia, '
               'vật nặng trong thùng nằm ở khoảng giữa.')
    return {
        'options': LEVER_OPTS,
        'correctIndex': 1,
        'explain': why + '\nĐiểm tựa ở một đầu, tải ở giữa → đòn bẩy loại 2.',
        'tip': 'Loại 1: điểm tựa ở giữa · Loại 2: TẢI ở giữa · Loại 3: LỰC ở giữa.',
        'exercise': False,
    }


def val(x, unit):
    """Số đo cho phương án: ≥100 lấy 1 chữ số thập phân, ≥1 lấy 2, nhỏ hơn lấy 3 chữ số có nghĩa."""
    if x >= 100:
        t = num(x, 1)
    elif x >= 1:
        t = num(x, 2)
    else:
        t = sig(x, 3)
    return f'≈ {t} {unit}'


def spec(value, pool, fmt, explain, tip):
    """value: đáp án đúng; pool: [(giá trị, lỗi dẫn tới giá trị đó)] theo thứ tự hay gặp nhất trước."""
    return {'value': value, 'pool': pool, 'fmt': fmt, 'explain': explain, 'tip': tip}


def pick(sp, target):
    """Chọn 3 phương án nhiễu sao cho đáp án đúng nằm ở vị trí `target` (0–3) sau khi xếp
    tăng dần; nếu một phía không đủ phương án nhiễu thì lấy vị trí gần nhất làm được."""
    fmt, correct = sp['fmt'], sp['value']
    cl = fmt(correct)
    seen, below, above = {cl}, [], []
    for v, why in sp['pool']:
        lab = fmt(v)
        if lab in seen or v <= 0:
            continue
        seen.add(lab)
        (below if v < correct else above).append((v, lab, why))
    k = max(min(target, len(below)), 3 - len(above))
    if k > len(below) or k < 0:
        raise ValueError(f'Không đủ phương án nhiễu cho {cl}')
    chosen = [(correct, cl, None)] + below[:k] + above[:3 - k]
    chosen.sort(key=lambda c: c[0])
    return {
        'options': [c[1] for c in chosen],
        'correctIndex': [c[1] for c in chosen].index(cl),
        'distractors': {c[1]: c[2] for c in chosen if c[2]},
    }


def pressure(F, r_cm):
    r = r_cm / 100
    S = math.pi * r * r
    dp = F / S
    q = {'value': dp, 'fmt': pa, 'pool': [
        (F / (math.pi * r_cm ** 2), 'để bán kính đơn vị cm, không đổi ra m'),
        (F / (2 * math.pi * r), 'dùng chu vi 2πr thay cho diện tích πr²'),
        (F / (math.pi * r), 'quên bình phương bán kính'),
        (4 * dp, 'coi số đo bán kính là đường kính'),
        (math.pi * dp, 'quên π ở mẫu (S = r²)'),
        (100 * dp, 'đổi sai 1 cm = 0,001 m'),
    ]}
    q['explain'] = (
        f'Δp = F/S = F/(πr²)\n'
        f'r = {num(r_cm)} cm = {num(r, 4)} m → S = π·{num(r, 4)}² ≈ {sci(S)} m²\n'
        f'Δp = {num(F)} / {sci(S)} ≈ {pa(dp)}')
    q['tip'] = 'Luôn đổi bán kính ra mét trước khi tính S = πr².'
    return q


def flow(v_cms, r_cm):
    Q = math.pi * r_cm ** 2 * v_cms
    fmt = lambda x: f'≈ {num(x, 1)} ml/s'
    q = {'value': Q, 'fmt': lambda x: val(x, 'ml/s'), 'pool': [
        (r_cm ** 2 * v_cms, 'quên π trong S = πr²'),
        (Q / 4, 'dùng S = πd²/4 nhưng thay bán kính vào chỗ d'),
        (math.pi * (r_cm / 100) ** 2 * v_cms, 'trộn đơn vị: r theo m, v theo cm/s'),
        (2 * math.pi * r_cm * v_cms, 'dùng chu vi 2πr thay cho tiết diện πr²'),
        (math.pi * (2 * r_cm) ** 2 * v_cms, 'thay đường kính vào chỗ bán kính'),
        (100 * Q, 'đổi bán kính sang mm'),
    ]}
    q['explain'] = (
        f'Q = S·v = πr²·v (giữ đơn vị cm, cm/s → cm³/s = ml/s)\n'
        f'Q = π·{num(r_cm)}²·{num(v_cms)} ≈ {num(Q, 1)} cm³/s ≈ {num(Q, 1)} ml/s')
    q['tip'] = '1 cm³ = 1 ml — tính bằng cm và cm/s là ra thẳng ml/s.'
    return q


def syringe(d1_mm, d2_mm, v2, rho=1000):
    d1, d2 = d1_mm / 1000, d2_mm / 1000
    S1 = math.pi * d1 ** 2 / 4
    v1 = v2 * (d2 / d1) ** 2
    F = S1 * 0.5 * rho * (v2 ** 2 - v1 ** 2)
    S2 = math.pi * d2 ** 2 / 4
    fmt = lambda x: f'≈ {sig(x)} N'
    q = {'value': F, 'fmt': lambda x: val(x, 'N'), 'pool': [
        (S1 * 0.5 * rho * (v2 - v1), 'quên bình phương vận tốc'),
        (S2 * 0.5 * rho * v2 ** 2, 'nhân với tiết diện kim thay vì tiết diện pittông'),
        (F / 1000, 'để ρ = 1 g/cm³, không đổi ra kg/m³'),
        (2 * F, 'quên hệ số ½ trong ½ρv²'),
        (4 * F, 'lấy đường kính làm bán kính khi tính tiết diện pittông'),
        (8 * F, 'vừa quên ½ vừa lấy đường kính làm bán kính'),
    ]}
    q['explain'] = (
        f'Bernoulli (ống nằm ngang): p₀ + F/S₁ + ½ρv₁² = p₀ + ½ρv₂² → F = S₁·½ρ(v₂² − v₁²)\n'
        f'Liên tục: v₁ = v₂·(d₂/d₁)² = {num(v2)}·({num(d2_mm)}/{num(d1_mm)})² = {sig(v1)} m/s\n'
        f'S₁ = πd₁²/4 = π·{num(d1, 4)}²/4 ≈ {sci(S1)} m²\n'
        f'F = {sci(S1)}·½·{num(rho)}·({num(v2)}² − {sig(v1)}²) ≈ {sig(F)} N')
    q['tip'] = 'p₀ có ở cả hai vế nên triệt tiêu — không cần dùng giá trị 10⁵ Pa.'
    return q


def poiseuille(r_ratio, l_ratio, r_text, l_text):
    k = l_ratio / r_ratio ** 4

    def fmt(x):
        return f'Tăng ≈ {num(x, 2)} lần' if x >= 1 else f'Giảm còn ≈ {num(x, 2)} lần'

    q = {'value': k, 'fmt': fmt, 'pool': [
        (1 / k, 'lấy ngược tỉ số Δp₁/Δp₂'),
        (l_ratio / r_ratio ** 2, 'dùng R² thay cho R⁴'),
        (1 / r_ratio ** 4, 'quên ảnh hưởng của chiều dài l'),
        (1 / (l_ratio * r_ratio ** 4), 'chia cho l₂/l₁ thay vì nhân'),
        (l_ratio * r_ratio ** 4, 'nhân với (R₂/R₁)⁴ thay vì chia'),
        (l_ratio / r_ratio, 'dùng R mũ 1'),
    ]}
    q['explain'] = (
        f'Q = πR⁴Δp/(8ηl) không đổi → Δp tỉ lệ với l/R⁴\n'
        f'R₂ = {num(r_ratio)}R₁ ({r_text}), l₂ = {num(l_ratio)}l₁ ({l_text})\n'
        f'Δp₂/Δp₁ = (l₂/l₁)·(R₁/R₂)⁴ = {num(l_ratio)} / {num(r_ratio)}⁴ ≈ {num(k, 2)}\n'
        f'→ Hiệu áp suất phải tăng ≈ {num(k, 2)} lần.')
    q['tip'] = 'Bán kính ảnh hưởng mũ 4: mạch hẹp một chút là hiệu áp phải tăng rất nhiều.'
    return q


def drip(d_mm, t1, hours, sigma=0.073, rho=1000, g=10):
    d = d_mm / 1000
    V1 = sigma * math.pi * d / (rho * g)
    t = hours * 3600
    n = t / t1
    V = n * V1 * 1e6  # ml
    fmt = lambda x: f'≈ {num(x, 1)} ml'
    q = {'value': V, 'fmt': lambda x: val(x, 'ml'), 'pool': [
        (V / 2, 'dùng bán kính thay đường kính trong chu vi l = πd'),
        (V / math.pi, 'quên π trong chu vi l = πd'),
        (V / 60, 'đổi giờ ra phút thay vì ra giây'),
        (2 * V, 'tính chu vi l = 2πd'),
        (V * t1 * t1, 'tính số giọt n = t·t₁ thay vì t/t₁'),
        (10 * V, 'quên g ở mẫu'),
    ]}
    q['explain'] = (
        f'Giọt rơi khi trọng lượng = lực căng mặt ngoài: ρV₁g = σπd → V₁ = σπd/(ρg)\n'
        f'V₁ = 0,073·π·{num(d, 4)} / ({num(rho)}·{num(g)}) ≈ {sci(V1)} m³\n'
        f'Số giọt n = t/t₁ = {num(hours)}·3600/{num(t1)} = {num(n, 0)} giọt\n'
        f'V = n·V₁ ≈ {sci(n * V1)} m³ ≈ {num(V, 1)} ml')
    q['tip'] = '1 m³ = 10⁶ ml. Chu vi miệng ống l = πd (d là đường kính).'
    return q


def sound_time(s, v_air, v_iron):
    t_air, t_iron = s / v_air, s / v_iron
    dt = t_air - t_iron
    fmt = lambda x: f'≈ {num(x, 2)} s'
    q = {'value': dt, 'fmt': lambda x: val(x, 's'), 'pool': [
        (t_iron, 'chỉ tính thời gian âm truyền trong sắt'),
        (s / (v_iron - v_air), 'lấy quãng đường chia hiệu hai vận tốc'),
        (s / (v_iron + v_air), 'lấy quãng đường chia tổng hai vận tốc'),
        (t_air, 'chỉ tính thời gian âm truyền trong không khí'),
        (t_air + t_iron, 'cộng hai thời gian thay vì trừ'),
        (2 * dt, 'nhân đôi như bài tiếng vọng'),
    ]}
    q['explain'] = (
        f'Δt = s/v_kk − s/v_s\n'
        f'= {num(s)}/{num(v_air)} − {num(s)}/{num(v_iron)} ≈ {num(t_air, 3)} − {num(t_iron, 3)} ≈ {num(dt, 2)} s')
    q['tip'] = 'Âm truyền trong chất rắn nhanh hơn trong không khí → nghe qua đường ray trước.'
    return q


def db_distance(L1, r1, L2):
    dL = L1 - L2
    r2 = r1 * 10 ** (dL / 20)
    fmt = lambda x: f'≈ {num(x, 1)} m'
    q = {'value': r2, 'fmt': lambda x: val(x, 'm'), 'pool': [
        (r1 * 10 ** (dL / 40), 'dùng 40·log'),
        (r1 * math.exp(dL / 20), 'dùng ln thay cho log'),
        (r1 * L1 / L2, 'coi mức cường độ âm tỉ lệ nghịch với khoảng cách'),
        (r1 * 10 ** (dL / 10), 'dùng 10·log thay cho 20·log khi so khoảng cách'),
        (r1 * dL, 'nhân khoảng cách với độ chênh dB'),
        (r2 + r1, 'cộng thêm khoảng cách ban đầu'),
    ]}
    q['explain'] = (
        f'L₁ − L₂ = 20·log(r₂/r₁) → r₂ = r₁·10^((L₁−L₂)/20)\n'
        f'r₂ = {num(r1)}·10^({num(dL)}/20) = {num(r1)}·10^{num(dL / 20, 3)} ≈ {num(r2, 1)} m')
    q['tip'] = 'I tỉ lệ 1/r² nên 10·log(I₁/I₂) = 20·log(r₂/r₁).'
    return q


def doppler(f, v, v_obs=0.0, v_src=0.0):
    """v_obs, v_src > 0: chuyển động lại gần."""
    correct = f * (v + v_obs) / (v - v_src)
    if v_obs and v_src:
        pool = [(f * (v - v_obs) / (v + v_src), 'lấy dấu của trường hợp ra xa nhau'),
                (f * (v + v_obs) / v, 'chỉ tính máy thu chuyển động'),
                (f * v / (v - v_src), 'chỉ tính nguồn chuyển động'),
                (f * v / (v - v_obs - v_src), 'trừ cả hai vận tốc ở mẫu'),
                (f * (v + v_obs + v_src) / (v - v_src), 'cộng cả hai vận tốc ở tử')]
        case = 'Cả nguồn và máy thu chuyển động lại gần nhau'
        formula = f"f' = f·(v + v_D)/(v − v_s) = {num(f)}·({num(v)} + {num(v_obs)})/({num(v)} − {num(v_src)})"
    elif v_src:
        pool = [(f * v / (v + v_src), 'lấy dấu của trường hợp nguồn ra xa'),
                (f * (v + v_src) / v, 'dùng công thức máy thu chuyển động'),
                (f * (v - v_src) / v, 'dùng công thức máy thu chuyển động, sai dấu'),
                (f * (v + v_src) / (v - v_src), 'cộng thêm v_s ở tử'),
                (f * v / (v - 2 * v_src), 'trừ hai lần v_s ở mẫu')]
        case = 'Nguồn chuyển động lại gần, máy thu đứng yên'
        formula = f"f' = f·v/(v − v_s) = {num(f)}·{num(v)}/({num(v)} − {num(v_src)})"
    else:
        pool = [(f * (v - v_obs) / v, 'lấy dấu của trường hợp máy thu ra xa'),
                (f * v / (v + v_obs), 'dùng công thức nguồn chuyển động, sai dấu'),
                (f * v / (v - v_obs), 'dùng công thức nguồn chuyển động'),
                (f * (v + v_obs) / (v - v_obs), 'trừ thêm v_D ở mẫu'),
                (f * (v + 2 * v_obs) / v, 'cộng hai lần v_D ở tử')]
        case = 'Máy thu chuyển động lại gần, nguồn đứng yên'
        formula = f"f' = f·(v + v_D)/v = {num(f)}·({num(v)} + {num(v_obs)})/{num(v)}"
    q = {'value': correct, 'fmt': lambda x: val(x, 'Hz'), 'pool': pool}
    q['explain'] = f'{case} → tần số thu được tăng.\n{formula} ≈ {num(correct, 1)} Hz'
    q['tip'] = 'Lại gần: tử (+), mẫu (−) → f\' > f. Ra xa: tử (−), mẫu (+) → f\' < f.'
    return q


def laser(P, r_mm, v_mms, t, T0, c=4200, L=2.26e6, D=1000):
    r, v = r_mm / 1000, v_mms / 1000
    dT = 100 - T0
    heat = c * dT + L
    h = P / (D * heat * 2 * r * v)
    fmt = lambda x: f'≈ {num(x * 1000, 2)} mm'
    q = {'value': h, 'fmt': lambda x: val(x * 1000, 'mm'), 'pool': [
        (h / t, 'quên nhân t khi tính nhiệt lượng Q = P·t'),
        (P / (D * (c * 100 + L) * 2 * r * v), 'lấy Δt = 100 °C'),
        (h / 1000, 'để bán kính hoặc vận tốc theo mm'),
        (2 * h, 'dùng bề rộng vết cắt r thay cho 2r'),
        (P / (D * L * 2 * r * v), 'bỏ qua nhiệt làm nóng mô đến 100 °C (chỉ tính L)'),
        (P / (D * c * dT * 2 * r * v), 'quên nhiệt hóa hơi L'),
    ]}
    q['explain'] = (
        f'Nhiệt lượng P·t làm nóng nước từ {num(T0)} °C lên 100 °C rồi hóa hơi: P·t = m(cΔt + L), m = D·V\n'
        f'V = s·h với s = 2r·v·t → h = P/[D(cΔt + L)·2r·v] (t triệt tiêu)\n'
        f'cΔt + L = {num(c)}·{num(dT)} + {sci(L)} ≈ {sci(heat)} J/kg\n'
        f'h = {num(P)} / ({num(D)}·{sci(heat)}·2·{num(r, 5)}·{num(v, 5)}) ≈ {num(h * 1000, 2)} mm')
    q['tip'] = 'Độ sâu vết cắt không phụ thuộc thời gian chiếu — t ở tử và mẫu triệt tiêu.'
    return q


# ---- 4 đề ---------------------------------------------------------------------
DE = {
    261: [
        ('Khi chúng ta đứng trên một chân và nhón cao gót chân là một trường hợp về đòn bẩy loại nào?',
         1, lever('nhon-got')),
        ('Hãy tính độ tăng áp suất vào chất lỏng trong ống tiêm, khi cô y tá tác dụng một lực 40 N vào '
         'pittông của ống tiêm có bán kính 1,1 cm.', 2, pressure(40, 1.1)),
        ('Ở một người trưởng thành, trong trạng thái thư giãn, tốc độ trung bình của dòng máu trong động mạch '
         'chủ là 33 cm/s. Hỏi lưu lượng máu qua đó là bao nhiêu ml/giây? Biết bán kính động mạch chủ là 1 cm. '
         'Xem máu là chất lưu lý tưởng (1 cm³ = 1 ml).', 3, flow(33, 1)),
        ('Một ống tiêm có đường kính d₁ = 1 cm lắp kim tiêm có đường kính d₂ = 1 mm. Nếu bỏ qua ma sát và trọng '
         'lực thì khi ấn vào pittông, nước trong ống tiêm phụt ra với vận tốc 16 m/s. Cho ρ = 10³ kg/m³, áp suất '
         'khí quyển p₀ = 10⁵ Pa. Xác định lực ấn pittông.', 4, syringe(10, 1, 16)),
        ('Giả sử sự sơ cứng động mạch đã làm giảm 25% bán kính mạch và chiều dài giảm còn 60% giá trị ban đầu. '
         'Để lưu lượng máu không đổi thì hiệu áp suất phải như thế nào? Cho rằng các yếu tố khác giữ không đổi.',
         5, poiseuille(0.75, 0.6, 'giảm 25%', 'còn 60%')),
        ('Nước biển chảy nhỏ giọt ra ngoài theo ống thẳng đứng có đường kính 3 mm, mỗi giọt cách nhau 1 s. '
         'Biết việc vô nước biển mất thời gian 1,5 h. Cho σ = 0,073 N/m, ρ = 1000 kg/m³, g = 10 m/s². '
         'Tính thể tích chai.', 6, drip(3, 1, 1.5)),
        ('Một người dùng búa gõ nhẹ vào đường sắt; cách đó 1500 m, người thứ hai áp tai vào đường sắt. Người này '
         'nghe thấy tiếng gõ sớm hơn bao nhiêu giây so với tiếng gõ truyền trong không khí? Biết tốc độ truyền '
         'âm trong không khí là 320 m/s, trong sắt là 1376 m/s.', 7, sound_time(1500, 320, 1376)),
        ('Một nhà máy gây ra tiếng ồn có mức cường độ âm 125 dB tại một trạm y tế cách đó 100 m. Muốn giảm '
         'tiếng ồn tới mức chịu được 100 dB thì máy phải cách trạm y tế bao xa?', 8, db_distance(125, 100, 100)),
        ('Một nguồn phát âm với tần số 800 Hz. Cả nguồn âm và quan sát viên đều chuyển động hướng về phía nhau '
         'với vận tốc 100 m/s. Nếu tốc độ truyền âm trong không khí là 340 m/s thì quan sát viên nhận được âm '
         'có tần số bao nhiêu?', 9, doppler(800, 340, v_obs=100, v_src=100)),
        ('Người ta dùng Laser CO₂ có công suất P = 10 W để làm dao mổ. Chùm Laser có bán kính r = 0,1 mm và di '
         'chuyển với vận tốc v = 0,5 cm/s trên bề mặt mô mềm. Nhiệt dung riêng của nước c = 4,18 kJ/kg·độ; '
         'nhiệt hóa hơi của nước L = 2260 kJ/kg; nhiệt độ cơ thể 37,5 °C; D = 1000 kg/m³. Chiều sâu cực đại '
         'của vết cắt trong 2 s là bao nhiêu?', 10, laser(10, 0.1, 5, 2, 37.5, c=4180, L=2.26e6)),
    ],
    262: [
        ('Khi dùng xe cút kít để chở vật nặng, xe cút kít được xem là đòn bẩy loại nào?', 1, lever('cut-kit')),
        ('Y tá tác dụng lực 45 N lên pittông bán kính 1,2 cm. Tính độ tăng áp suất trong ống tiêm.',
         2, pressure(45, 1.2)),
        ('Máu chảy trong động mạch chủ với vận tốc 32 cm/s, bán kính 0,9 cm. Tính lưu lượng máu theo ml/s.',
         3, flow(32, 0.9)),
        ('Ống tiêm có đường kính pittông 10 mm, kim 2 mm. Nước phụt ra với vận tốc 10 m/s. Cho ρ = 1000 kg/m³, '
         'p₀ = 10⁵ Pa; bỏ qua ma sát và trọng lực. Tính lực ấn pittông.', 4, syringe(10, 2, 10)),
        ('Bán kính động mạch giảm 30%, chiều dài tăng 20%. Muốn lưu lượng không đổi, hiệu áp suất phải thay đổi '
         'bao nhiêu lần?', 5, poiseuille(0.7, 1.2, 'giảm 30%', 'tăng 20%')),
        ('Nước biển nhỏ qua ống đường kính 3,5 mm, mỗi giọt cách nhau 1 s. Cho σ = 0,073 N/m, ρ = 1000 kg/m³, '
         'g = 10 m/s². Nếu truyền trong 1,2 giờ, tính thể tích chai.', 6, drip(3.5, 1, 1.2)),
        ('Hai người cách nhau 1800 m; âm truyền trong sắt 1400 m/s và trong không khí 340 m/s. Tính thời gian '
         'nghe qua sắt sớm hơn qua không khí.', 7, sound_time(1800, 340, 1400)),
        ('Mức cường độ âm là 118 dB tại 100 m. Muốn giảm còn 98 dB thì phải cách nguồn bao nhiêu mét?',
         8, db_distance(118, 100, 98)),
        ('Nguồn âm 750 Hz, người quan sát chuyển động hướng về nguồn với 60 m/s; nguồn đứng yên, vận tốc âm '
         '340 m/s. Tính tần số nhận được.', 9, doppler(750, 340, v_obs=60)),
        ('Laser CO₂ công suất 100 W, bán kính chùm 1,2 mm, vận tốc 1,5 mm/s. Trong 2 s, nước được đun từ 37 °C '
         'đến 100 °C rồi hóa hơi. Cho c = 4200 J/(kg·°C), L = 2,26×10⁶ J/kg, ρ = 1000 kg/m³. Bỏ qua hao phí. '
         'Tính chiều sâu vết cắt.', 10, laser(100, 1.2, 1.5, 2, 37)),
    ],
    263: [
        ('Khi đứng trên một chân và nhón gót chân, bàn chân là đòn bẩy loại nào?', 1, lever('nhon-got')),
        ('Lực 55 N tác dụng lên pittông bán kính 1,0 cm. Tính độ tăng áp suất trong chất lỏng.',
         2, pressure(55, 1.0)),
        ('Máu chảy với vận tốc trung bình 28 cm/s trong mạch bán kính 1,2 cm. Tính lưu lượng theo ml/s.',
         3, flow(28, 1.2)),
        ('Ống tiêm có đường kính pittông 14 mm, kim 1,4 mm. Nước ra với vận tốc 6 m/s. Cho ρ = 1000 kg/m³, '
         'p₀ = 10⁵ Pa; bỏ qua ma sát và trọng lực. Tính lực tác dụng lên pittông.', 4, syringe(14, 1.4, 6)),
        ('Bán kính động mạch giảm 25%, chiều dài còn 70% ban đầu. Muốn lưu lượng không đổi, hiệu áp suất cần '
         'thay đổi như thế nào?', 5, poiseuille(0.75, 0.7, 'giảm 25%', 'còn 70%')),
        ('Chai nước biển truyền trong 1,5 giờ. Ống có đường kính 4 mm, mỗi giọt cách nhau 0,8 s. Cho '
         'σ = 0,073 N/m, ρ = 1000 kg/m³, g = 10 m/s². Tính thể tích chai.', 6, drip(4, 0.8, 1.5)),
        ('Người nghe cách nơi gõ đường ray 1500 m. Vận tốc âm trong sắt 1300 m/s, trong không khí 330 m/s. '
         'Tính chênh lệch thời gian nghe được hai tiếng gõ.', 7, sound_time(1500, 330, 1300)),
        ('Mức cường độ âm 125 dB tại 50 m. Cần cách nguồn bao nhiêu để còn 100 dB?', 8, db_distance(125, 50, 100)),
        ('Nguồn âm 800 Hz và người quan sát cùng chuyển động hướng về nhau, mỗi bên 80 m/s. Vận tốc âm '
         '340 m/s. Tính tần số nhận được.', 9, doppler(800, 340, v_obs=80, v_src=80)),
        ('Laser CO₂ công suất 90 W, bán kính 1,5 mm, tốc độ 2 mm/s. Trong 3 s, nước được đun từ 37 °C đến '
         '100 °C rồi hóa hơi. Cho c = 4200 J/(kg·°C), L = 2,26×10⁶ J/kg, ρ = 1000 kg/m³. Tính chiều sâu '
         'vết cắt.', 10, laser(90, 1.5, 2, 3, 37)),
    ],
    264: [
        ('Khi sử dụng xe cút kít vận chuyển vật nặng, xe thuộc loại đòn bẩy nào?', 1, lever('cut-kit')),
        ('Y tá ấn pittông bằng lực 35 N, bán kính 1,3 cm. Tính độ tăng áp suất truyền cho chất lỏng.',
         2, pressure(35, 1.3)),
        ('Máu chảy trong động mạch chủ với vận tốc 35 cm/s, bán kính 1,0 cm. Tính lưu lượng theo ml/s.',
         3, flow(35, 1.0)),
        ('Ống tiêm có đường kính pittông 16 mm, kim 2 mm. Nước ra với vận tốc 5 m/s. Cho ρ = 1000 kg/m³, '
         'p₀ = 10⁵ Pa; bỏ qua ma sát và trọng lực. Tính lực ấn pittông.', 4, syringe(16, 2, 5)),
        ('Bán kính động mạch giảm 15%, chiều dài tăng 30%. Muốn lưu lượng không đổi, hiệu áp suất phải thay '
         'đổi theo tỉ lệ nào?', 5, poiseuille(0.85, 1.3, 'giảm 15%', 'tăng 30%')),
        ('Nước biển chảy qua ống đường kính 3 mm, thời gian giữa hai giọt 1,2 s. Cho σ = 0,073 N/m, '
         'ρ = 1000 kg/m³, g = 10 m/s². Nếu truyền hết chai trong 2 giờ, tính thể tích chai.',
         6, drip(3, 1.2, 2)),
        ('Người nghe cách nơi gõ đường ray 2000 m. Vận tốc âm trong sắt 1376 m/s, trong không khí 320 m/s. '
         'Tính thời gian nghe qua sắt sớm hơn.', 7, sound_time(2000, 320, 1376)),
        ('Mức cường độ âm 122 dB tại 80 m. Muốn giảm xuống 97 dB, phải cách nguồn bao nhiêu mét?',
         8, db_distance(122, 80, 97)),
        ('Nguồn âm 600 Hz chuyển động hướng về người quan sát với 70 m/s; người quan sát đứng yên. Vận tốc âm '
         '340 m/s. Tính tần số thu được.', 9, doppler(600, 340, v_src=70)),
        ('Laser CO₂ công suất 120 W, bán kính chùm 1,0 mm, tốc độ quét 2,5 mm/s. Trong 2 s, nước được đun từ '
         '37 °C đến 100 °C rồi hóa hơi. Cho c = 4200 J/(kg·°C), L = 2,26×10⁶ J/kg, ρ = 1000 kg/m³. Bỏ qua '
         'hao phí. Tính chiều sâu cực đại vết cắt.', 10, laser(120, 1.0, 2.5, 2, 37)),
    ],
}


def main():
    out = []
    errors = []
    for e, (de, items) in enumerate(DE.items()):
        if len(items) != 10:
            errors.append(f'Đề {de}: {len(items)} câu')
        for i, (text, dang, q) in enumerate(items, 1):
            if 'pool' in q:
                # Cùng một dạng, 4 đề có đáp án ở 4 vị trí khác nhau; trong một đề cũng xoay vòng.
                q = {**q, **pick(q, (i + e) % 4)}
            if len(q['options']) != 4 or len(set(q['options'])) != 4:
                errors.append(f'Đề {de} câu {i}: phương án không hợp lệ')
            out.append({
                'id': f'd{de}-{i}',
                'de': de,
                'srcNum': i,
                'text': text,
                'options': [f'{"ABCD"[k]}. {o}' for k, o in enumerate(q['options'])],
                'correctIndex': q['correctIndex'],
                'explain': q['explain'],
                'tip': q.get('tip'),
                'exercise': q.get('exercise', True),
                'dang': dang,
                'distractors': q.get('distractors'),
            })
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(f'{len(out)} câu → {os.path.relpath(OUT, ROOT)}')
    pos = [q['correctIndex'] for q in out if q['exercise']]
    print('Vị trí đáp án đúng (A/B/C/D):', [pos.count(k) for k in range(4)])
    if errors:
        print('\n'.join('LỖI: ' + e for e in errors))
        sys.exit(1)


if __name__ == '__main__':
    main()
