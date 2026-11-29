// 10 dạng công thức — chép theo đúng thứ tự và ký hiệu của tài liệu
// docs/source/Tong_Hop_Cong_Thuc_Va_Chu_Thich_Ky_Hieu.pdf.
//
// `tex` là cú pháp KaTeX (chỉ phần toán; chữ tiếng Việt để ngoài, trong `label`).
// `sym`: [ký hiệu (TeX), ý nghĩa]. Tên dạng phải khớp DANG trong data/build_questions.py.
//
// Phần "Phân loại đòn bẩy" lấy từ câu 1 bài 2 trong file trắc nghiệm.

export const FORMULAS = [
  {
    num: 1,
    title: 'Đòn bẩy & momen lực',
    icon: 'svg:don-bay',
    formulas: [
      { label: 'Momen lực cân bằng', tex: 'OA \\cdot P = OB \\cdot F' },
      { label: 'Trọng lượng', tex: 'P = m \\cdot g' },
    ],
    notes: [
      { title: 'Đòn bẩy loại 1', body: 'Điểm tựa nằm giữa lực tác dụng và tải.' },
      { title: 'Đòn bẩy loại 2', body: 'Điểm tựa ở một đầu, lực tác dụng ở đầu kia, tải đặt ở khoảng giữa (nhón gót chân, xe cút kít).' },
      { title: 'Đòn bẩy loại 3', body: 'Điểm tựa ở một đầu, tải ở đầu kia, lực tác dụng ở khoảng giữa.' },
    ],
    sym: [
      ['O', 'Điểm tựa (điểm quay) của đòn bẩy'],
      ['OA', 'Cánh tay đòn của tải — khoảng cách từ O đến giá của trọng lực P (m)'],
      ['OB', 'Cánh tay đòn của lực tác dụng — khoảng cách từ O đến giá của lực F (m)'],
      ['P', 'Trọng lượng của vật / tải (N)'],
      ['F', 'Độ lớn của lực tác dụng vào đòn bẩy (N)'],
      ['m', 'Khối lượng của vật (kg)'],
      ['g', 'Gia tốc trọng trường (m/s²)'],
    ],
  },
  {
    num: 2,
    title: 'Áp suất chất lỏng',
    full: 'Phương trình cơ bản của chất lỏng & huyết áp thủy tĩnh',
    icon: 'svg:ap-suat',
    formulas: [
      { label: 'Áp suất & tiết diện tròn', tex: 'p = \\dfrac{F}{S} = \\dfrac{F}{\\pi R^2}\\,;\\qquad S = \\pi R^2 = \\pi\\dfrac{d^2}{4}' },
      { label: 'Áp suất chất lỏng ở độ sâu h', tex: 'p_h = p_0 + \\rho g h \\;\\Rightarrow\\; \\Delta p = p_h - p_0 = \\rho g h' },
      { label: 'Huyết áp tại đầu (trên tim)', tex: 'p_{\\text{đ}} = p_t - \\rho g h_{\\text{đ}}' },
      { label: 'Huyết áp tại chân (dưới tim)', tex: 'p_{ch} = p_t + \\rho g h_{ch}' },
    ],
    units: [
      '1\\ \\text{Torr} = 1\\ \\text{mmHg} = 133\\ \\text{N/m}^2 = 133\\ \\text{Pa}',
      '1\\ \\text{at} = 9{,}81 \\times 10^4\\ \\text{N/m}^2',
      '1\\ \\text{atm} = 1{,}01 \\times 10^5\\ \\text{N/m}^2',
      '1\\ \\text{ml} = 1\\ \\text{cm}^3 = 10^{-6}\\ \\text{m}^3',
      '1\\ \\text{l} = 1\\ \\text{dm}^3 = 10^{-3}\\ \\text{m}^3',
      '1\\ \\text{cm}^2 = 10^{-4}\\ \\text{m}^2',
    ],
    sym: [
      ['p,\\ p_0,\\ p_h', 'Áp suất, áp suất khí quyển và áp suất ở độ sâu h (Pa hoặc N/m²)'],
      ['\\Delta p', 'Độ chênh lệch áp suất / áp suất thủy tĩnh (Pa)'],
      ['F', 'Áp lực — lực tác dụng vuông góc lên bề mặt (N)'],
      ['S,\\ R,\\ d', 'Diện tích tiết diện (m²), bán kính (m) và đường kính (m)'],
      ['\\rho', 'Khối lượng riêng của chất lỏng hoặc máu (kg/m³)'],
      ['h', 'Độ sâu hoặc độ cao cột chất lỏng (m)'],
      ['p_t,\\ p_{\\text{đ}},\\ p_{ch}', 'Huyết áp trung bình tại tim, tại động mạch đầu và động mạch chân (Pa hoặc Torr)'],
      ['h_{\\text{đ}},\\ h_{ch}', 'Khoảng cách theo phương thẳng đứng từ tim đến đầu và từ tim đến chân (m)'],
    ],
  },
  {
    num: 3,
    title: 'Phương trình liên tục',
    full: 'Phương trình liên tục (lưu lượng dòng chảy)',
    icon: 'svg:luu-luong',
    formulas: [
      { label: 'Lưu lượng máu trong hệ mạch', tex: 'A_{\\text{đm}} = A_{mm} \\;\\Rightarrow\\; s_{\\text{đm}} \\cdot v_{\\text{đm}} = n \\cdot s_{1mm} \\cdot v_{1mm}' },
      { label: 'Lưu lượng chất lỏng trong ống', tex: 's_1 v_1 = n \\cdot s_2 v_2 \\qquad (\\text{1 ống: } s_1 v_1 = s_2 v_2)' },
      { label: 'Lưu lượng qua một tiết diện tròn', tex: 'A = s \\cdot v = \\pi r^2 v' },
    ],
    sym: [
      ['A_{\\text{đm}},\\ A_{mm}', 'Lưu lượng máu qua động mạch chủ và tổng lưu lượng qua hệ mao mạch (cm³/s hoặc m³/s)'],
      ['s_{\\text{đm}},\\ v_{\\text{đm}}', 'Tiết diện (cm²) và tốc độ máu chảy (cm/s) tại động mạch chủ'],
      ['n', 'Tổng số nhánh mao mạch (hoặc số nhánh ống nhỏ)'],
      ['s_{1mm},\\ v_{1mm}', 'Tiết diện (cm²) và tốc độ máu chảy (cm/s) trong 1 mao mạch điển hình'],
      ['s_1,\\ s_2', 'Tiết diện của đoạn ống thứ nhất và thứ hai (m² hoặc cm²)'],
      ['v_1,\\ v_2', 'Tốc độ chảy tại tiết diện s₁ và s₂ (m/s hoặc cm/s)'],
    ],
  },
  {
    num: 4,
    title: 'Phương trình Bernoulli',
    full: 'Phương trình Bernoulli (chất lưu lý tưởng)',
    icon: 'svg:bernoulli',
    formulas: [
      { label: 'Phương trình tổng quát', tex: 'P_1 + \\rho g h_1 + \\tfrac{1}{2}\\rho v_1^2 = P_2 + \\rho g h_2 + \\tfrac{1}{2}\\rho v_2^2' },
      { label: 'Ống nằm ngang (h₁ = h₂)', tex: 'p + \\tfrac{1}{2}\\rho v^2 = \\text{const}' },
      { label: 'Áp dụng cho bài toán ống tiêm', tex: 'p_0 + \\dfrac{F}{S_1} + \\tfrac{1}{2}\\rho v_1^2 = p_0 + \\tfrac{1}{2}\\rho v_2^2' },
      { label: 'Suy ra vận tốc thuốc ra khỏi kim', tex: 'v_2 = \\sqrt{\\dfrac{F \\,/\\, (\\pi d_1^2/4)}{\\tfrac{1}{2}\\rho\\left(1 - d_2^4/d_1^4\\right)}}' },
      { label: 'Hay lực ấn pittông (với v₁ = v₂·d₂²/d₁²)', tex: 'F = S_1 \\cdot \\tfrac{1}{2}\\rho\\left(v_2^2 - v_1^2\\right)' },
    ],
    sym: [
      ['P_1,\\ P_2', 'Áp suất tĩnh của chất lưu tại vị trí 1 và 2 (Pa)'],
      ['h_1,\\ h_2', 'Độ cao của vị trí 1 và 2 so với mốc thế năng (m)'],
      ['v_1,\\ v_2', 'Vận tốc dòng chảy tại vị trí 1 (pittông) và 2 (đầu kim tiêm) (m/s)'],
      ['p_0', 'Áp suất khí quyển bên ngoài (Pa) — có ở cả hai vế nên triệt tiêu'],
      ['F', 'Lực ấn của tay lên pittông (N)'],
      ['S_1,\\ d_1,\\ d_2', 'Tiết diện thân ống tiêm (m²), đường kính thân ống d₁ và đường kính kim d₂ (m)'],
      ['\\rho', 'Khối lượng riêng của chất lỏng / thuốc tiêm (kg/m³)'],
    ],
  },
  {
    num: 5,
    title: 'Công thức Poiseuille',
    full: 'Công thức Poiseuille (dòng chảy chất lỏng thực có ma sát)',
    icon: 'svg:poiseuille',
    formulas: [
      { label: 'Lưu lượng dòng chảy', tex: 'Q = \\dfrac{\\pi R^4 (p_1 - p_2)}{8\\eta l} = \\dfrac{\\pi R^4 \\Delta p}{8 \\eta l}' },
      { label: 'Tỉ lệ khi thay đổi kích thước mạch', tex: '\\dfrac{Q_2}{Q_1} = \\left(\\dfrac{R_2}{R_1}\\right)^4 \\cdot \\dfrac{l_1}{l_2} \\cdot \\dfrac{\\Delta P_2}{\\Delta P_1}' },
      { label: 'Giữ lưu lượng không đổi (Q₂ = Q₁)', tex: '\\dfrac{\\Delta P_2}{\\Delta P_1} = \\left(\\dfrac{R_1}{R_2}\\right)^4 \\cdot \\dfrac{l_2}{l_1}' },
    ],
    sym: [
      ['Q\\ (Q_1,\\ Q_2)', 'Lưu lượng máu chảy qua đoạn mạch (m³/s)'],
      ['R\\ (R_1,\\ R_2)', 'Bán kính lòng mạch máu (m)'],
      ['p_1,\\ p_2', 'Áp suất máu tại đầu vào và đầu ra của đoạn mạch (Pa)'],
      ['\\Delta p\\ (\\Delta P_1,\\ \\Delta P_2)', 'Hiệu áp suất giữa hai đầu đoạn mạch (Pa)'],
      ['\\eta', 'Hệ số nhớt (độ nhớt) của máu (Pa·s)'],
      ['l\\ (l_1,\\ l_2)', 'Chiều dài của đoạn mạch máu (m)'],
    ],
  },
  {
    num: 6,
    title: 'Hiện tượng bề mặt chất lỏng',
    full: 'Hiện tượng bề mặt chất lỏng (bài toán truyền dịch / nhỏ giọt)',
    icon: 'svg:giot',
    formulas: [
      { label: 'Lực căng mặt ngoài', tex: 'F_c = \\sigma \\cdot l = \\sigma \\cdot d \\cdot \\pi' },
      { label: 'Điều kiện giọt chất lỏng rơi', tex: 'P = F_c \\Leftrightarrow mg = \\sigma l \\Leftrightarrow \\rho V_1 g = \\sigma d \\pi \\;\\Rightarrow\\; V_1 = \\dfrac{\\sigma d \\pi}{\\rho g}' },
      { label: 'Thời gian truyền dịch', tex: 't = \\dfrac{V}{V_1} \\cdot t_{\\text{1 giọt}}' },
    ],
    sym: [
      ['F_c', 'Lực căng mặt ngoài giữ giọt chất lỏng ở miệng ống (N)'],
      ['P,\\ m', 'Trọng lượng (N) và khối lượng (kg) của 1 giọt'],
      ['\\sigma', 'Hệ số căng mặt ngoài của chất lỏng (N/m)'],
      ['l', 'Chu vi miệng ống nhỏ giọt, l = π·d (m)'],
      ['d', 'Đường kính trong của miệng ống nhỏ giọt (m)'],
      ['V_1,\\ V', 'Thể tích 1 giọt và tổng thể tích chai dịch truyền (m³)'],
      ['\\rho', 'Khối lượng riêng của dịch truyền (kg/m³)'],
      ['t_{\\text{1 giọt}},\\ t', 'Thời gian giữa 2 giọt liên tiếp (s) và tổng thời gian truyền hết dịch (s)'],
    ],
  },
  {
    num: 7,
    title: 'Vận tốc truyền âm',
    full: 'Tính vận tốc, quãng đường, thời gian của sóng âm',
    icon: 'svg:truyen-am',
    formulas: [
      { label: 'Chuyển động truyền âm', tex: 's = v \\cdot t' },
      { label: 'Tiếng vọng (âm đi và phản xạ về)', tex: '2s = v \\cdot t_{\\text{vọng}} \\;\\Rightarrow\\; s = v \\cdot \\dfrac{t_{\\text{vọng}}}{2}' },
      { label: 'Âm truyền trong 2 môi trường khác nhau', tex: 't_{kk} - t_s = \\Delta t \\;\\Leftrightarrow\\; \\dfrac{s}{v_{kk}} - \\dfrac{s}{v_s} = \\Delta t' },
    ],
    sym: [
      ['s', 'Quãng đường truyền âm / khoảng cách từ nguồn đến vật phản xạ hoặc người nghe (m)'],
      ['v,\\ v_{kk},\\ v_s', 'Tốc độ truyền âm nói chung, trong không khí và trong chất rắn (sắt) (m/s)'],
      ['t,\\ t_{\\text{vọng}}', 'Thời gian truyền âm và tổng thời gian từ lúc phát âm đến khi nghe tiếng vọng (s)'],
      ['t_{kk},\\ t_s', 'Thời gian âm truyền trong không khí và trong chất rắn (sắt) (s)'],
      ['\\Delta t', 'Độ chênh lệch thời gian nghe thấy âm giữa hai môi trường (s)'],
    ],
  },
  {
    num: 8,
    title: 'Mức cường độ âm',
    full: 'Cường độ âm (I), mức cường độ âm (L) & khoảng cách (r)',
    icon: 'svg:decibel',
    formulas: [
      { label: 'Mức cường độ âm', tex: 'L = 10 \\cdot \\log\\left(\\dfrac{I}{I_0}\\right)' },
      { label: 'Hiệu mức cường độ âm tại 2 điểm', tex: 'L_1 - L_2 = 10 \\cdot \\log\\left(\\dfrac{I_1}{I_2}\\right) = 20 \\cdot \\log\\left(\\dfrac{r_2}{r_1}\\right)' },
    ],
    sym: [
      ['L,\\ L_1,\\ L_2', 'Mức cường độ âm tại các vị trí khảo sát (dB)'],
      ['I,\\ I_1,\\ I_2', 'Cường độ âm tại các vị trí khảo sát (W/m²)'],
      ['I_0', 'Cường độ âm chuẩn (ngưỡng nghe của tai người), I₀ = 10⁻¹² W/m²'],
      ['r_1,\\ r_2', 'Khoảng cách từ nguồn âm điểm đến vị trí 1 và vị trí 2 (m)'],
    ],
  },
  {
    num: 9,
    title: 'Hiệu ứng Doppler',
    icon: 'svg:doppler',
    formulas: [
      { label: 'Máy thu chuyển động, nguồn đứng yên', tex: "f' = f \\cdot \\dfrac{v \\pm v_D}{v}" },
      { label: 'Nguồn chuyển động, máy thu đứng yên', tex: "f' = f \\cdot \\dfrac{v}{v \\mp v_s}" },
      { label: 'Cả nguồn và máy thu đều chuyển động', tex: "f' = f \\cdot \\dfrac{v \\pm v_D}{v \\mp v_s}" },
    ],
    notes: [
      { title: 'Lại gần nhau', body: "Tần số thu tăng (f' > f): tử số lấy dấu (+), mẫu số lấy dấu (−)." },
      { title: 'Ra xa nhau', body: "Tần số thu giảm (f' < f): tử số lấy dấu (−), mẫu số lấy dấu (+)." },
    ],
    sym: [
      ['f', 'Tần số âm do nguồn phát ra (Hz)'],
      ["f'", 'Tần số âm mà máy thu (người quan sát) nhận được (Hz)'],
      ['v', 'Tốc độ truyền âm trong không khí (m/s)'],
      ['v_D', 'Vận tốc chuyển động của máy thu / người quan sát (m/s)'],
      ['v_s', 'Vận tốc chuyển động của nguồn phát âm (m/s)'],
    ],
  },
  {
    num: 10,
    title: 'Tác dụng nhiệt của Laser',
    full: 'Công suất nhiệt & tác dụng nhiệt (Laser y sinh)',
    icon: 'svg:laser-mo',
    formulas: [
      { label: 'Nhiệt lượng cung cấp & chuyển pha', tex: 'Q = P \\cdot t\\,;\\qquad Q_1 = m \\cdot c \\cdot \\Delta t\\,;\\qquad Q_2 = L \\cdot m' },
      { label: 'Thể tích & diện tích vết cắt laser', tex: 'V = s \\cdot h\\,;\\qquad s = 2r \\cdot v \\cdot t' },
      { label: 'Thể tích & độ sâu mô hóa hơi', tex: 'V = \\dfrac{m}{D} = \\dfrac{P \\cdot t}{D(c\\Delta t + L)}\\,;\\qquad h = \\dfrac{P \\cdot t}{D(c\\Delta t + L) \\cdot 2r \\cdot v \\cdot t}' },
    ],
    notes: [
      { title: 'Mẹo', body: 't ở tử và mẫu của h triệt tiêu: độ sâu vết cắt không phụ thuộc thời gian chiếu, h = P / [D(cΔt + L)·2r·v].' },
    ],
    sym: [
      ['Q', 'Nhiệt lượng tổng cộng cung cấp (J)'],
      ['P', 'Công suất nguồn nhiệt / chùm tia laser (W)'],
      ['t', 'Thời gian chiếu tia / cung cấp nhiệt (s)'],
      ['Q_1,\\ Q_2', 'Nhiệt lượng làm nóng mô đến nhiệt độ sôi và nhiệt lượng làm hóa hơi hoàn toàn mô (J)'],
      ['m,\\ D', 'Khối lượng (kg) và khối lượng riêng (kg/m³) của phần mô bị tác động'],
      ['c,\\ L', 'Nhiệt dung riêng (J/kg·K) và nhiệt hóa hơi riêng (J/kg) của mô / vật chất'],
      ['\\Delta t', 'Độ tăng nhiệt độ của mô (°C hoặc K)'],
      ['V,\\ s,\\ h', 'Thể tích vùng mô bị bốc hơi (m³), diện tích vết cắt (m²) và độ sâu vết cắt (m)'],
      ['r,\\ v', 'Bán kính chùm tia laser (m) và tốc độ di chuyển của chùm tia (m/s)'],
    ],
  },
]

export const formulaId = (num) => `dang-${num}`
export const formulaByNum = (num) => FORMULAS.find((f) => f.num === num)
