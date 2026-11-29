import { cx } from './ui.jsx'
import { PHYSICS_ICONS, Shape } from './icons.physics.jsx'

// Icon giao diện dùng chung với web Vi Sinh – Ký Sinh Trùng (cùng một bộ hình
// để các web môn học trông đồng bộ). Icon riêng của môn nằm ở icons.physics.jsx.
const UI_ICONS = {
  // ---- Icon chế độ học (trang chủ, nút) — cùng phong cách với icon bài ----
  // Học tập: quyển sách mở — tối giản, nét đậm như các icon bài.
  'hoc-tap': (
    <>
      <Shape d="M32 15 C 24 9, 13 9, 5 12 L 5 52 C 13 49, 24 49, 32 55 Z" fill="#bfdbfe" edge="#1e3a8a" w={3.4} />
      <Shape d="M32 15 C 40 9, 51 9, 59 12 L 59 52 C 51 49, 40 49, 32 55 Z" fill="#93c5fd" edge="#1e3a8a" w={3.4} />
      <path d="M11 19 C 16 16.5, 22 16.5, 26 18" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
      <Shape d="M44 10.5 L 52 10.5 L 52 30 L 48 26.5 L 44 30 Z" fill="#ef4444" edge="#7f1d1d" w={2.4} />
    </>
  ),
  // Kiểm tra thử: bảng kẹp giấy với một dấu tích lớn.
  'kiem-tra': (
    <>
      <Shape d="M13 9 L 51 9 Q 56 9, 56 14 L 56 56 Q 56 61, 51 61 L 13 61 Q 8 61, 8 56 L 8 14 Q 8 9, 13 9 Z" fill="#fde68a" edge="#92400e" w={3.4} />
      <Shape d="M23 4 L 41 4 Q 43 4, 43 6 L 43 14 L 21 14 L 21 6 Q 21 4, 23 4 Z" fill="#94a3b8" edge="#334155" w={3} />
      <path d="M19 37 L 28 46 L 46 26" fill="none" stroke="#14532d" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 37 L 28 46 L 46 26" fill="none" stroke="#4ade80" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Ôn tuần tự: chồng thẻ câu hỏi, lật lần lượt.
  'on-tuan-tu': (
    <>
      <Shape d="M16 6 L 50 6 Q 54 6, 54 10 L 54 40 Q 54 44, 50 44 L 16 44 Q 12 44, 12 40 L 12 10 Q 12 6, 16 6 Z" fill="#bfdbfe" edge="#1e3a8a" w={2.6} />
      <Shape d="M10 14 L 44 14 Q 48 14, 48 18 L 48 50 Q 48 54, 44 54 L 10 54 Q 6 54, 6 50 L 6 18 Q 6 14, 10 14 Z" fill="#ffffff" edge="#1e3a8a" />
      <path d="M20 27 C 20 21, 34 21, 34 27 C 34 32, 27 32, 27 37" fill="none" stroke="#2563eb" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="27" cy="44" r="2.2" fill="#2563eb" />
      <path d="M36 54 L 55 54 M 49.5 48.5 L 55 54 L 49.5 59.5" fill="none" stroke="#14532d" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 54 L 55 54 M 49.5 48.5 L 55 54 L 49.5 59.5" fill="none" stroke="#4ade80" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Toàn bộ câu hỏi / tải về: tờ giấy có dòng chữ và mũi tên tải xuống.
  'tai-ve': (
    <>
      <Shape d="M14 5 L 40 5 L 52 17 L 52 55 Q 52 59, 48 59 L 14 59 Q 10 59, 10 55 L 10 9 Q 10 5, 14 5 Z" fill="#ffffff" edge="#1e3a8a" w={3.2} />
      <Shape d="M40 5 L 40 17 L 52 17 Z" fill="#bfdbfe" edge="#1e3a8a" w={2.6} />
      <path d="M18 18 L 32 18 M 18 26 L 40 26 M 18 34 L 30 34" fill="none" stroke="#93c5fd" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M44 34 L 44 56 M 35 47 L 44 56 L 53 47" fill="none" stroke="#14532d" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 34 L 44 56 M 35 47 L 44 56 L 53 47" fill="none" stroke="#4ade80" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Ôn câu sai: vòng mũi tên ôn lại quanh dấu sai.
  'on-cau-sai': (
    <>
      <path d="M44.9 16.7 A 20 20 0 1 0 50.8 38.8" fill="none" stroke="#1e3a8a" strokeWidth="8" strokeLinecap="round" />
      <path d="M44.9 16.7 A 20 20 0 1 0 50.8 38.8" fill="none" stroke="#60a5fa" strokeWidth="3.8" strokeLinecap="round" />
      <Shape d="M53.5 31 L 57.5 45 L 44.5 41 Z" fill="#60a5fa" edge="#1e3a8a" w={2.6} />
      <circle cx="32" cy="32" r="11" fill="#fecaca" stroke="#991b1b" strokeWidth="2.8" />
      <path d="M27.5 27.5 L 36.5 36.5 M 36.5 27.5 L 27.5 36.5" stroke="#dc2626" strokeWidth="3.2" strokeLinecap="round" />
    </>
  ),
  // Chúc mừng (thay 🎉): pháo giấy hình nón bắn hoa giấy.
  'chuc-mung': (
    <>
      <Shape d="M6 58 L 20 22 L 42 44 Z" fill="#facc15" edge="#854d0e" />
      <path d="M11.5 44 L 26 52 M 15.5 33.5 L 34 48" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
      <Shape d="M20 22 C 26 19, 40 33, 42 44 C 36 44, 22 30, 20 22 Z" fill="#fde68a" edge="#854d0e" w={2.6} />
      <g strokeLinecap="round" strokeWidth="3.4" fill="none">
        <path d="M30 14 C 32 9, 28 6, 31 2" stroke="#3b82f6" />
        <path d="M46 26 C 51 24, 54 28, 59 26" stroke="#ec4899" />
        <path d="M40 16 L 46 8" stroke="#22c55e" />
      </g>
      <circle cx="52" cy="14" r="3" fill="#a855f7" />
      <circle cx="56" cy="40" r="2.6" fill="#f97316" />
      <circle cx="22" cy="8" r="2.4" fill="#22c55e" />
      <Shape d="M47 46 l 2 4 l 4.4 0.6 l -3.2 3 l 0.8 4.4 l -4 -2.1 l -4 2.1 l 0.8 -4.4 l -3.2 -3 l 4.4 -0.6 Z" fill="#3b82f6" edge="#1e3a8a" w={1.8} />
    </>
  ),
  // ---- Icon giao diện (thay emoji) ----
  // Giải thích (💡): bóng đèn.
  'y-tuong': (
    <>
      <g stroke="#b45309" strokeWidth="3.2" strokeLinecap="round">
        <line x1="32" y1="2.5" x2="32" y2="7.5" />
        <line x1="10" y1="12" x2="13.6" y2="15.6" />
        <line x1="54" y1="12" x2="50.4" y2="15.6" />
        <line x1="3.5" y1="31" x2="8.5" y2="31" />
        <line x1="60.5" y1="31" x2="55.5" y2="31" />
      </g>
      <Shape d="M32 11 C 20 11, 13 21, 15 31 C 16.5 38, 22 41, 23 47 L 41 47 C 42 41, 47.5 38, 49 31 C 51 21, 44 11, 32 11 Z" fill="#fde047" edge="#a16207" />
      <path d="M22 26 C 22 21, 26 18, 30 17.5" fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 47 L 27 38 C 27 34, 37 34, 37 38 L 37 47" fill="none" stroke="#a16207" strokeWidth="2.2" />
      <Shape d="M22.5 47 L 41.5 47 L 41.5 53 Q 41.5 56, 38.5 56 L 25.5 56 Q 22.5 56, 22.5 53 Z" fill="#94a3b8" edge="#334155" w={2.6} />
      <path d="M27 60 L 37 60" stroke="#334155" strokeWidth="3.4" strokeLinecap="round" />
    </>
  ),
  // Giao diện sáng (☀️).
  'mat-troi': (
    <>
      <g stroke="#b45309" strokeWidth="4" strokeLinecap="round">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2
          return <line key={i} x1={32 + Math.cos(a) * 21} y1={32 + Math.sin(a) * 21} x2={32 + Math.cos(a) * 28} y2={32 + Math.sin(a) * 28} />
        })}
      </g>
      <circle cx="32" cy="32" r="14" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
      <path d="M24 28 A 9 9 0 0 1 30 22.5" fill="none" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  // Giao diện tối (🌙).
  'mat-trang': (
    <>
      <Shape d="M40 6 C 24 8, 12 21, 13 36 C 14 51, 28 60, 42 57 C 49 55.5, 54 51, 57 45 C 44 49, 30 41, 30 27 C 30 18, 34 10, 40 6 Z" fill="#fde68a" edge="#a16207" />
      <circle cx="24" cy="38" r="3" fill="#fbbf24" />
      <circle cx="33" cy="49" r="2.2" fill="#fbbf24" />
      <path d="M50 14 l 1.6 3.4 l 3.4 1.6 l -3.4 1.6 l -1.6 3.4 l -1.6 -3.4 l -3.4 -1.6 l 3.4 -1.6 Z" fill="#facc15" stroke="#a16207" strokeWidth="1.4" strokeLinejoin="round" />
    </>
  ),
  // Trộn câu hỏi (🔀): hai mũi tên bắt chéo.
  tron: (
    <>
      {['M6 18 L 18 18 C 30 18, 34 46, 46 46 L 54 46', 'M6 46 L 18 46 C 30 46, 34 18, 46 18 L 54 18'].map((d) => (
        <g key={d}>
          <path d={d} fill="none" stroke="#1e3a8a" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke="#60a5fa" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <Shape d="M50 9 L 61 18 L 50 27 Z" fill="#60a5fa" edge="#1e3a8a" w={2.6} />
      <Shape d="M50 37 L 61 46 L 50 55 Z" fill="#60a5fa" edge="#1e3a8a" w={2.6} />
    </>
  ),
  // Tìm kiếm (🔎): kính lúp.
  'tim-kiem': (
    <>
      <path d="M38 38 L 56 56" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
      <path d="M38 38 L 56 56" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="26" cy="26" r="18" fill="#bfdbfe" stroke="#1e3a8a" strokeWidth="4" />
      <path d="M16 22 A 11 11 0 0 1 24 14.5" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
    </>
  ),
  // Mẹo ghi nhớ (🧠): bộ não.
  nao: (
    <>
      <Shape d="M32 9 C 26 4, 16 6, 15 14 C 7 15, 4 24, 9 30 C 4 36, 7 46, 15 47 C 17 55, 27 58, 32 52 C 37 58, 47 55, 49 47 C 57 46, 60 36, 55 30 C 60 24, 57 15, 49 14 C 48 6, 38 4, 32 9 Z" fill="#f9a8d4" edge="#9d174d" />
      <g fill="none" stroke="#9d174d" strokeWidth="2.4" strokeLinecap="round">
        <path d="M32 10 L 32 51" />
        <path d="M16 22 C 21 21, 24 25, 23 29 M 13 36 C 18 34, 22 37, 23 41" />
        <path d="M48 22 C 43 21, 40 25, 41 29 M 51 36 C 46 34, 42 37, 41 41" />
      </g>
    </>
  ),
  // Dễ nhầm / cảnh báo (⚠️): tam giác vàng có dấu chấm than.
  'canh-bao': (
    <>
      <Shape d="M32 5 C 34 5, 35.5 6, 36.5 8 L 60 52 C 61.6 55, 59.6 58, 56.4 58 L 7.6 58 C 4.4 58, 2.4 55, 4 52 L 27.5 8 C 28.5 6, 30 5, 32 5 Z" fill="#facc15" edge="#92400e" />
      <path d="M32 22 L 32 39" stroke="#451a03" strokeWidth="6" strokeLinecap="round" />
      <circle cx="32" cy="48.5" r="3.6" fill="#451a03" />
    </>
  ),
  // Ghi chú (ℹ️): vòng tròn xanh chữ i.
  'thong-tin': (
    <>
      <circle cx="32" cy="32" r="26" fill="#60a5fa" stroke="#1e3a8a" strokeWidth="3.4" />
      <circle cx="32" cy="19" r="4" fill="#ffffff" />
      <path d="M32 29 L 32 47" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  // Khá (thay 👍): huy chương có dải ruy băng.
  'khen': (
    <>
      <Shape d="M18 4 L 30 4 L 36 24 L 26 28 Z" fill="#3b82f6" edge="#1e3a8a" w={2.6} />
      <Shape d="M46 4 L 34 4 L 28 24 L 38 28 Z" fill="#60a5fa" edge="#1e3a8a" w={2.6} />
      <circle cx="32" cy="40" r="17" fill="#fbbf24" stroke="#92400e" strokeWidth="3" />
      <circle cx="32" cy="40" r="11.5" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
      <path d="M32 31.5 l 2.6 5.3 l 5.8 0.8 l -4.2 4.1 l 1 5.8 l -5.2 -2.7 l -5.2 2.7 l 1 -5.8 l -4.2 -4.1 l 5.8 -0.8 Z" fill="#f59e0b" stroke="#92400e" strokeWidth="1.8" strokeLinejoin="round" />
    </>
  ),
}

const ICONS = { ...UI_ICONS, ...PHYSICS_ICONS }

/**
 * Icon: "svg:<tên>" → hình vẽ trong ICONS, còn lại hiện nguyên văn (emoji).
 * Kích thước theo cỡ chữ (1em) nên đặt thẳng vào giữa dòng chữ.
 */
export default function LessonIcon({ icon, className }) {
  if (typeof icon === 'string' && icon.startsWith('svg:')) {
    const art = ICONS[icon.slice(4)]
    if (art) {
      return (
        <svg
          viewBox="0 0 64 64"
          width="1.45em"
          height="1.45em"
          aria-hidden
          className={cx('inline-block flex-shrink-0 align-[-0.35em]', className)}
        >
          {art}
        </svg>
      )
    }
  }
  return <span className={className}>{icon}</span>
}

export const ICON_NAMES = Object.keys(ICONS)
