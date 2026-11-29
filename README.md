# Vật Lý – Lý Sinh 2026

Web **ôn tập trắc nghiệm** và **thi thử** môn Vật Lý – Lý Sinh (YHCT 2026). Cùng khung với web Vi Sinh – Ký Sinh Trùng: React 19, Vite 7, Tailwind CSS v4, deploy lên GitHub Pages.

- **Ôn câu hỏi:** ôn tuần tự, ôn theo bài/đề, ôn câu sai, tìm kiếm không cần gõ dấu. Mỗi câu có giải thích ngắn vì sao chọn đáp án đó; câu bài tập có lời giải từng bước.
- **Thi thử:** tự chọn phạm vi (tất cả / lý thuyết / bài tập ★ / từng bài), số câu và thời gian (hết giờ tự nộp). Kết quả tính thang điểm 10, lưu lịch sử.
- **Công thức:** 10 dạng bài tập theo đúng file công thức, hiển thị bằng KaTeX, kèm chú thích ký hiệu và danh sách câu ★ áp dụng từng dạng.
- **Toàn bộ câu hỏi:** xem trên một trang, tải PDF/Word (không đáp án / có đáp án / có giải thích).
- **Nội dung:** 160 câu.
  - 120 câu lý thuyết từ `VLLS - Trắc nghiệm Ôn thi.docx` (6 bài).
  - 40 câu từ 4 đề "Kiểm tra định kỳ" 261–264 (ảnh chụp). Đề gốc không có phương án: đáp án đúng được **tính** theo công thức, 3 phương án nhiễu lấy từ các lỗi hay gặp. **Dấu ★ = câu bài tập tính toán** (36 câu; câu 1 mỗi đề hỏi loại đòn bẩy nên không gắn ★).

## Chạy

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # ra thư mục dist/
npm run downloads    # (tùy chọn) tạo PDF/Word vào public/downloads/
```

## Cấu trúc

```
docs/source/                       tài liệu gốc: file Word, 4 ảnh đề (de-261…264.jpg), PDF công thức
data/parse_docx.py                 → questions.base.json (đáp án = dòng in đậm hoặc in nghiêng, tự kiểm tra số câu)
data/explanations.json             giải thích + mẹo nhớ cho 120 câu lý thuyết
data/build_exercises.py            → exercises.json (40 câu bài tập: tính đáp án, sinh phương án nhiễu, lời giải)
data/lessons.meta.json             danh mục bài/đề: thứ tự, tên, icon
data/build_questions.py            → questions.json (file web import)
data/review_needed.md              mọi chỗ sửa so với tài liệu gốc
src/lib/formulas.js                10 dạng công thức (KaTeX) cho trang Công thức
src/components/icons.physics.jsx   icon SVG tự vẽ của môn (bài, dạng bài tập, favicon cùng phong cách)
scripts/build_downloads.mjs        sinh PDF (Chrome) và Word cho trang "Toàn bộ câu hỏi"
```

## Sửa / thêm câu hỏi

1. Sửa file nguồn (`docs/source/…docx`, `data/explanations.json`, hoặc số liệu trong `data/build_exercises.py`).
2. Chạy lại cả chuỗi:
   ```bash
   python3 -m pip install python-docx   # lần đầu
   npm run data                         # parse_docx → build_exercises → build_questions
   ```
   Script dừng và báo lỗi nếu số câu lệch, câu thiếu đáp án hoặc thiếu giải thích.
3. Thêm bài/đề mới: thêm một dòng vào `data/lessons.meta.json` — web tự nhận, không cần sửa code.

## Lưu ý

- **localStorage dùng tiền tố `vlls_`.** Các web môn khác (`vskst_`, `shdt_`, `hs_`…) cùng chạy trên `thangvannguyen.github.io`; trùng tiền tố sẽ làm tiến độ đè lên nhau.
- **Xem trước khi chia sẻ link (Zalo, Facebook, Messenger):** thẻ Open Graph trong `index.html`, ảnh `public/og-image.png` (1200×630). Đổi ảnh thì tăng số `?v=` trong các thẻ `og:image`/`twitter:image`, rồi bấm "Scrape Again" ở [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) để Facebook lấy ảnh mới.
- **Google Analytics:** chưa bật. Tạo luồng dữ liệu mới cho web này rồi bỏ chú thích khối gtag trong `index.html` và thay `G-XXXXXXXXXX`.
- **Deploy:** push lên `main` → GitHub Actions (`.github/workflows/deploy.yml`) tạo file tải về, build và đăng lên GitHub Pages (bật Pages với nguồn "GitHub Actions" trong Settings của repo).
