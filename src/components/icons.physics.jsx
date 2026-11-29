// Icon vẽ riêng cho môn Vật Lý – Lý Sinh. Cùng phong cách với bộ icon của web
// Vi Sinh – Ký Sinh Trùng: khung 64×64, nét viền tối dày + mảng màu sáng, góc bo
// tròn, một vệt sáng trắng cho có khối. Mỗi hình nói lên nội dung của bài/dạng.

/** Hình khối có viền tối. */
export function Shape({ d, fill, edge, w = 3, ...rest }) {
  return <path d={d} fill={fill} stroke={edge} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" {...rest} />
}

/** Mũi tên dày hai lớp (viền tối + lõi sáng), giống các icon trộn / ôn tập. */
function Arrow({ d, edge = '#1e3a8a', core = '#60a5fa', w = 4 }) {
  return (
    <>
      <path d={d} fill="none" stroke={edge} strokeWidth={w * 2} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={core} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

const HEART = 'M32 56 C 14 44, 5 34, 7 22 C 9 11, 23 8, 32 19 C 41 8, 55 11, 57 22 C 59 34, 50 44, 32 56 Z'

export const PHYSICS_ICONS = {
  // ---- Bài lý thuyết ----
  // Bài 1 · Năng lượng: tia sét (năng lượng) trước ngọn lửa (nhiệt năng tỏa ra khi chuyển hóa).
  'nang-luong': (
    <>
      <Shape d="M46 60 C 34 60, 28 51, 31 42 C 33 36, 38 33, 37 26 C 44 30, 47 36, 46 41 C 49 39, 50 36, 50 33 C 56 39, 58 47, 55 53 C 53 57, 50 60, 46 60 Z" fill="#fb923c" edge="#9a3412" />
      <path d="M44 56 C 39 55, 37 50, 40 46 C 41 48, 43 49, 44 48 C 45 51, 47 53, 44 56 Z" fill="#fde68a" />
      <Shape d="M30 3 L 9 35 L 24 35 L 18 61 L 43 23 L 28 23 L 35 3 Z" fill="#fde047" edge="#a16207" />
      <path d="M28 9 L 17 27" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
  // Bài 2 · Tuần hoàn – hô hấp: hai lá phổi + giọt máu ở giữa.
  'tuan-hoan': (
    <>
      <Shape d="M27 20 C 20 14, 8 22, 6 36 C 4 48, 8 56, 15 56 C 22 56, 27 52, 27 44 Z" fill="#f9a8d4" edge="#9d174d" />
      <Shape d="M37 20 C 44 14, 56 22, 58 36 C 60 48, 56 56, 49 56 C 42 56, 37 52, 37 44 Z" fill="#f9a8d4" edge="#9d174d" />
      <path d="M32 4 L 32 22 M 32 22 C 30 25, 27 26, 24 28 M 32 22 C 34 25, 37 26, 40 28" fill="none" stroke="#9d174d" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M32 4 L 32 22" fill="none" stroke="#fbcfe8" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M11 34 C 12 28, 15 25, 19 24" fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2.6" strokeLinecap="round" />
      <Shape d="M32 30 C 32 30, 42 42, 42 49 A 10 10 0 0 1 22 49 C 22 42, 32 30, 32 30 Z" fill="#ef4444" edge="#7f1d1d" />
      <path d="M27 48 A 5 5 0 0 0 31 53" fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  // Bài 3 · Điện sinh học: trái tim với đường điện tim (ECG) chạy ngang.
  'dien-tim': (
    <>
      <Shape d={HEART} fill="#f87171" edge="#7f1d1d" />
      <path d="M15 22 C 15 17, 19 14, 23 14" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" />
      <path d="M2 34 L 17 34 L 21 28 L 25 34 L 29 34 L 33 14 L 38 48 L 42 30 L 45 34 L 62 34" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 34 L 17 34 L 21 28 L 25 34 L 29 34 L 33 14 L 38 48 L 42 30 L 45 34 L 62 34" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Bài 4 · Âm – Siêu âm: đầu dò siêu âm phát chùm sóng hình quạt.
  'sieu-am': (
    <>
      <g fill="none" strokeLinecap="round">
        {['M16 44 Q 32 52, 48 44', 'M11 52 Q 32 62, 53 52'].map((d) => (
          <g key={d}>
            <path d={d} stroke="#1e3a8a" strokeWidth="7" />
            <path d={d} stroke="#60a5fa" strokeWidth="3.2" />
          </g>
        ))}
      </g>
      <Shape d="M25 3 L 39 3 Q 42 3, 42 6 L 42 24 L 22 24 L 22 6 Q 22 3, 25 3 Z" fill="#cbd5e1" edge="#334155" />
      <Shape d="M18 24 L 46 24 L 46 31 Q 32 38, 18 31 Z" fill="#475569" edge="#1e293b" />
      <path d="M27 8 L 27 19" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M21 31.5 Q 32 36.5, 43 31.5" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  // Bài 5 · Laser: máy phát laser bắn tia đỏ vào mục tiêu, lóe sáng ở điểm chạm.
  laser: (
    <>
      <path d="M30 33 L 52 21" stroke="#7f1d1d" strokeWidth="8" strokeLinecap="round" />
      <path d="M30 33 L 52 21" stroke="#f87171" strokeWidth="4" strokeLinecap="round" />
      <path d="M30 33 L 52 21" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.4" strokeLinecap="round" />
      <Shape d="M53 9 l 2.8 7 l 7 2.8 l -7 2.8 l -2.8 7 l -2.8 -7 l -7 -2.8 l 7 -2.8 Z" fill="#fde047" edge="#a16207" w={2.2} />
      <g transform="rotate(-29 18 40)">
        <Shape d="M3 33 Q 3 30, 6 30 L 30 30 L 34 34 L 34 46 L 30 50 L 6 50 Q 3 50, 3 47 Z" fill="#94a3b8" edge="#1e293b" />
        <rect x="34" y="36.5" width="5" height="7" rx="1.2" fill="#1e293b" />
        <path d="M8 35 L 26 35" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="10" y="40.5" width="8" height="5" rx="1.5" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.6" />
      </g>
    </>
  ),
  // Bài 6 · Bức xạ ion hóa: biển cảnh báo phóng xạ (ba cánh quạt).
  'phong-xa': (
    <>
      <circle cx="32" cy="32" r="27" fill="#facc15" stroke="#854d0e" strokeWidth="3.4" />
      <g fill="#1c1917">
        {[60, 180, 300].map((a) => (
          <path
            key={a}
            transform={`rotate(${a} 32 32)`}
            d="M28.25 25.5 L 22.25 15.11 A 19.5 19.5 0 0 1 41.75 15.11 L 35.75 25.5 A 7.5 7.5 0 0 0 28.25 25.5 Z"
          />
        ))}
      </g>
      <circle cx="32" cy="32" r="4.4" fill="#1c1917" />
      <path d="M14 20 A 21 21 0 0 1 22 12.5" fill="none" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" />
    </>
  ),

  // ---- Hai phần ----
  // Lý thuyết: nguyên tử — ba quỹ đạo quanh hạt nhân.
  'nguyen-tu': (
    <>
      <g fill="none">
        {[0, 60, 120].map((a) => (
          <g key={a} transform={`rotate(${a} 32 32)`}>
            <ellipse cx="32" cy="32" rx="27" ry="10.5" stroke="#1e3a8a" strokeWidth="6.4" />
            <ellipse cx="32" cy="32" rx="27" ry="10.5" stroke="#60a5fa" strokeWidth="2.8" />
          </g>
        ))}
      </g>
      <circle cx="32" cy="32" r="7" fill="#f87171" stroke="#7f1d1d" strokeWidth="2.8" />
      <circle cx="30" cy="30" r="2" fill="#ffffff" fillOpacity="0.85" />
      <circle cx="59" cy="32" r="3.6" fill="#fde047" stroke="#a16207" strokeWidth="2" />
      <circle cx="18.5" cy="8.6" r="3.6" fill="#fde047" stroke="#a16207" strokeWidth="2" />
      <circle cx="18.5" cy="55.4" r="3.6" fill="#fde047" stroke="#a16207" strokeWidth="2" />
    </>
  ),
  // Bài tập tính toán: máy tính bỏ túi.
  'may-tinh': (
    <>
      <Shape d="M15 3 L 49 3 Q 54 3, 54 8 L 54 56 Q 54 61, 49 61 L 15 61 Q 10 61, 10 56 L 10 8 Q 10 3, 15 3 Z" fill="#64748b" edge="#1e293b" />
      <rect x="16" y="9" width="32" height="13" rx="2.5" fill="#bbf7d0" stroke="#14532d" strokeWidth="2.4" />
      <path d="M34 15.5 L 43 15.5" stroke="#14532d" strokeWidth="3" strokeLinecap="round" />
      <g stroke="#1e293b" strokeWidth="1.8">
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}${c}`} x={16 + c * 11} y={28 + r * 10} width="8" height="7" rx="1.8" fill={c === 2 && r === 2 ? '#fb923c' : '#e2e8f0'} />
          ))
        )}
      </g>
    </>
  ),
  // Đề kiểm tra: tờ đề có công thức và cây bút chì.
  'de-thi': (
    <>
      <Shape d="M12 4 L 40 4 L 50 14 L 50 58 Q 50 61, 47 61 L 12 61 Q 9 61, 9 58 L 9 7 Q 9 4, 12 4 Z" fill="#ffffff" edge="#1e3a8a" />
      <Shape d="M40 4 L 40 14 L 50 14 Z" fill="#bfdbfe" edge="#1e3a8a" w={2.4} />
      <path d="M15 20 L 19 18 L 23 28 L 28 13 L 38 13" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 36 L 36 36 M 16 44 L 30 44 M 16 52 L 33 52" stroke="#93c5fd" strokeWidth="3.2" strokeLinecap="round" />
      <g transform="rotate(38 48 40)">
        <Shape d="M44 22 L 52 22 L 52 52 L 48 59 L 44 52 Z" fill="#fbbf24" edge="#92400e" w={2.6} />
        <path d="M44 52 L 52 52" stroke="#92400e" strokeWidth="2.4" />
        <Shape d="M44 22 L 52 22 L 52 18 Q 52 15, 49 15 L 47 15 Q 44 15, 44 18 Z" fill="#f472b6" edge="#9d174d" w={2.4} />
      </g>
    </>
  ),

  // ---- Giao diện riêng của môn ----
  // Công thức: tờ công thức có dấu căn và phân số.
  'cong-thuc': (
    <>
      <Shape d="M13 4 L 51 4 Q 56 4, 56 9 L 56 55 Q 56 60, 51 60 L 13 60 Q 8 60, 8 55 L 8 9 Q 8 4, 13 4 Z" fill="#bfdbfe" edge="#1e3a8a" />
      <path d="M14 23 L 19 21 L 25 33 L 31 11 L 49 11" fill="none" stroke="#1e3a8a" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 23 L 19 21 L 25 33 L 31 11 L 49 11" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 44 L 47 44" stroke="#1e3a8a" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="32" cy="38" r="3" fill="#2563eb" />
      <circle cx="32" cy="51" r="3" fill="#2563eb" />
    </>
  ),
  // Thi thử có tính giờ: đồng hồ bấm giờ.
  'dong-ho': (
    <>
      <Shape d="M27 3 L 37 3 L 37 10 L 27 10 Z" fill="#94a3b8" edge="#334155" w={2.6} />
      <path d="M48 13 L 53 8" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <circle cx="32" cy="36" r="24" fill="#ffffff" stroke="#1e3a8a" strokeWidth="3.4" />
      <path d="M32 36 L 32 12 A 24 24 0 0 1 54.8 28.6 Z" fill="#fde68a" />
      <circle cx="32" cy="36" r="24" fill="none" stroke="#1e3a8a" strokeWidth="3.4" />
      <path d="M32 36 L 32 20 M 32 36 L 42 42" stroke="#1e293b" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="32" cy="36" r="3.2" fill="#ef4444" />
    </>
  ),

  // ---- 10 dạng bài tập (trang Công thức) ----
  // Dạng 1: đòn bẩy — thanh trên điểm tựa, vật nặng một đầu, lực ấn đầu kia.
  'don-bay': (
    <>
      <Shape d="M32 36 L 42 56 L 22 56 Z" fill="#fbbf24" edge="#92400e" />
      <Shape d="M4 34 L 60 26 L 60 31 L 4 39 Z" fill="#a16207" edge="#422006" w={2.6} />
      <Shape d="M6 18 L 22 18 L 22 34 L 6 34 Z" fill="#60a5fa" edge="#1e3a8a" />
      <path d="M10 22 L 15 22" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <Arrow d="M53 6 L 53 19" edge="#7f1d1d" core="#f87171" w={3.6} />
      <Shape d="M47 15 L 59 15 L 53 23 Z" fill="#f87171" edge="#7f1d1d" w={2.4} />
      <path d="M4 60 L 60 60" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  // Dạng 2: áp suất — ống tiêm, pittông bị ấn.
  'ap-suat': (
    <g transform="rotate(-35 32 32)">
      <path d="M53 32 L 63 32" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <Shape d="M14 24 L 48 24 L 48 40 L 14 40 Z" fill="#e0f2fe" edge="#0c4a6e" />
      <rect x="27" y="27" width="20" height="10" rx="1" fill="#38bdf8" />
      <Shape d="M48 28 L 53 30 L 53 34 L 48 36 Z" fill="#94a3b8" edge="#334155" w={2.4} />
      <path d="M14 20 L 14 44" stroke="#0c4a6e" strokeWidth="3.4" strokeLinecap="round" />
      <Shape d="M3 30 L 27 30 L 27 34 L 3 34 Z" fill="#cbd5e1" edge="#334155" w={2.4} />
      <Shape d="M1 24 L 4 24 L 4 40 L 1 40 Z" fill="#cbd5e1" edge="#334155" w={2.4} />
      <path d="M20 29 L 20 35 M 25 29 L 25 35" stroke="#0c4a6e" strokeWidth="1.6" />
    </g>
  ),
  // Dạng 3: phương trình liên tục — ống to nối ống nhỏ, dòng chảy đi qua.
  'luu-luong': (
    <>
      <Shape d="M3 16 L 26 16 C 32 16, 34 25, 40 25 L 61 25 L 61 39 L 40 39 C 34 39, 32 48, 26 48 L 3 48 Z" fill="#bae6fd" edge="#0c4a6e" />
      <path d="M7 22 L 24 22" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <Arrow d="M8 33 L 20 33" edge="#7f1d1d" core="#f87171" w={3} />
      <Shape d="M18 28 L 25 33 L 18 38 Z" fill="#f87171" edge="#7f1d1d" w={2} />
      <Arrow d="M40 32 L 54 32" edge="#7f1d1d" core="#f87171" w={3} />
      <Shape d="M52 27 L 59 32 L 52 37 Z" fill="#f87171" edge="#7f1d1d" w={2} />
    </>
  ),
  // Dạng 4: Bernoulli — ống thắt hẹp, hai cột áp kế: chỗ hẹp áp suất thấp hơn.
  bernoulli: (
    <>
      <Shape d="M3 34 L 18 34 C 26 34, 26 42, 32 42 C 38 42, 38 34, 46 34 L 61 34 L 61 60 L 46 60 C 38 60, 38 52, 32 52 C 26 52, 26 60, 18 60 L 3 60 Z" fill="#bae6fd" edge="#0c4a6e" />
      <Shape d="M8 6 L 14 6 L 14 34 L 8 34 Z" fill="#ffffff" edge="#0c4a6e" w={2.4} />
      <rect x="9.5" y="12" width="3" height="21" fill="#38bdf8" />
      <Shape d="M29 20 L 35 20 L 35 42 L 29 42 Z" fill="#ffffff" edge="#0c4a6e" w={2.4} />
      <rect x="30.5" y="31" width="3" height="10" fill="#38bdf8" />
      <Shape d="M50 6 L 56 6 L 56 34 L 50 34 Z" fill="#ffffff" edge="#0c4a6e" w={2.4} />
      <rect x="51.5" y="12" width="3" height="21" fill="#38bdf8" />
      <path d="M24 47 L 40 47" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 44 L 40 47 L 36 50" fill="none" stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Dạng 5: Poiseuille — đoạn mạch máu, vận tốc phân bố hình parabol (giữa nhanh nhất).
  poiseuille: (
    <>
      <Shape d="M2 10 L 62 10 L 62 54 L 2 54 Z" fill="#fee2e2" edge="#7f1d1d" />
      <path d="M2 16 L 62 16 M 2 48 L 62 48" stroke="#f87171" strokeWidth="3" />
      <path d="M11 20 L 11 44" stroke="#7f1d1d" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M11 20 C 30 21, 48 26, 48 32 C 48 38, 30 43, 11 44" fill="none" stroke="#7f1d1d" strokeWidth="2.6" strokeLinecap="round" />
      {[
        [23, 13],
        [27.5, 28],
        [32, 33],
        [36.5, 28],
        [41, 13],
      ].map(([y, len]) => (
        <g key={y}>
          <path d={`M11 ${y} L ${11 + len} ${y}`} stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
          <path d={`M${11 + len - 3} ${y - 2.6} L ${11 + len + 1} ${y} L ${11 + len - 3} ${y + 2.6}`} fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </>
  ),
  // Dạng 6: hiện tượng bề mặt — chai truyền dịch nhỏ giọt.
  giot: (
    <>
      <path d="M32 2 L 32 6" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      <Shape d="M19 6 L 45 6 Q 50 6, 50 11 L 50 25 Q 50 32, 43 32 L 21 32 Q 14 32, 14 25 L 14 11 Q 14 6, 19 6 Z" fill="#e0f2fe" edge="#0c4a6e" />
      <path d="M17 16 L 47 16 L 47 25 Q 47 29, 43 29 L 21 29 Q 17 29, 17 25 Z" fill="#7dd3fc" />
      <path d="M19 10 L 19 13" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M32 32 L 32 36" stroke="#0c4a6e" strokeWidth="3.4" />
      <Shape d="M26 36 L 38 36 L 38 46 L 26 46 Z" fill="#ffffff" edge="#0c4a6e" w={2.6} />
      <path d="M28 43 L 36 43" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 46 L 32 49" stroke="#0c4a6e" strokeWidth="3.4" />
      <Shape d="M32 49 C 32 49, 39 56, 39 59 A 7 7 0 0 1 25 59 C 25 56, 32 49, 32 49 Z" fill="#38bdf8" edge="#0c4a6e" w={2.6} />
      <path d="M28.5 58.5 A 3.5 3.5 0 0 0 31 61" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  // Dạng 7: vận tốc truyền âm — búa gõ đường ray, sóng âm lan đi.
  'truyen-am': (
    <>
      <path d="M2 56 L 62 56" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <path d="M2 56 L 62 56" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
      <g stroke="#78350f" strokeWidth="3" strokeLinecap="round">
        <path d="M8 60 L 8 62 M 20 60 L 20 62 M 32 60 L 32 62 M 44 60 L 44 62 M 56 60 L 56 62" />
      </g>
      <g transform="rotate(-30 14 30)">
        <Shape d="M12 26 L 16 26 L 16 52 L 12 52 Z" fill="#d97706" edge="#78350f" w={2.4} />
        <Shape d="M4 18 L 24 18 Q 26 18, 26 20 L 26 26 Q 26 28, 24 28 L 4 28 Q 2 28, 2 26 L 2 20 Q 2 18, 4 18 Z" fill="#94a3b8" edge="#1e293b" w={2.6} />
      </g>
      <g fill="none" strokeLinecap="round">
        {['M32 30 Q 37 40, 32 50', 'M41 24 Q 48 38, 41 52', 'M50 18 Q 59 36, 50 54'].map((d) => (
          <g key={d}>
            <path d={d} stroke="#1e3a8a" strokeWidth="6.5" />
            <path d={d} stroke="#60a5fa" strokeWidth="2.8" />
          </g>
        ))}
      </g>
    </>
  ),
  // Dạng 8: mức cường độ âm — loa phát sóng nhỏ dần theo khoảng cách.
  decibel: (
    <>
      <Shape d="M5 24 L 15 24 L 29 11 L 29 53 L 15 40 L 5 40 Z" fill="#94a3b8" edge="#1e293b" />
      <path d="M9 29 L 9 35" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <g fill="none" strokeLinecap="round">
        <path d="M37 22 Q 44 32, 37 42" stroke="#1e3a8a" strokeWidth="8" />
        <path d="M37 22 Q 44 32, 37 42" stroke="#60a5fa" strokeWidth="4" />
        <path d="M46 15 Q 56 32, 46 49" stroke="#1e3a8a" strokeWidth="6" />
        <path d="M46 15 Q 56 32, 46 49" stroke="#60a5fa" strokeWidth="2.6" />
        <path d="M55 9 Q 67 32, 55 55" stroke="#1e3a8a" strokeWidth="4" />
        <path d="M55 9 Q 67 32, 55 55" stroke="#93c5fd" strokeWidth="1.6" />
      </g>
    </>
  ),
  // Dạng 9: hiệu ứng Doppler — nguồn chuyển động, mặt sóng dồn lại phía trước.
  doppler: (
    <>
      <g fill="none" strokeWidth="3">
        <circle cx="26" cy="32" r="24" stroke="#1e3a8a" strokeOpacity="0.35" />
        <circle cx="32" cy="32" r="17" stroke="#1e3a8a" strokeOpacity="0.6" />
        <circle cx="38" cy="32" r="10" stroke="#1e3a8a" />
      </g>
      <circle cx="43" cy="32" r="6" fill="#f87171" stroke="#7f1d1d" strokeWidth="2.6" />
      <Arrow d="M51 32 L 58 32" edge="#7f1d1d" core="#f87171" w={2.6} />
      <Shape d="M56 28 L 62 32 L 56 36 Z" fill="#f87171" edge="#7f1d1d" w={2} />
    </>
  ),
  // Dạng 10: tác dụng nhiệt của laser — tia laser cắt vào mô, hơi nước bốc lên.
  'laser-mo': (
    <>
      <Shape d="M3 34 L 26 34 L 30 50 L 34 34 L 61 34 L 61 61 L 3 61 Z" fill="#fca5a5" edge="#7f1d1d" />
      <path d="M3 42 L 61 42" stroke="#fecaca" strokeWidth="2" />
      <path d="M30 4 L 30 48" stroke="#7f1d1d" strokeWidth="7" strokeLinecap="round" />
      <path d="M30 4 L 30 48" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M30 4 L 30 48" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.2" strokeLinecap="round" />
      <g fill="none" stroke="#64748b" strokeWidth="2.6" strokeLinecap="round">
        <path d="M40 30 C 37 26, 43 23, 40 18 C 38 15, 42 12, 41 9" />
        <path d="M49 30 C 46 26, 52 23, 49 18" />
        <path d="M20 30 C 23 26, 17 23, 20 18" />
      </g>
    </>
  ),
}
