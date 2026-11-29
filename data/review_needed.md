# Các chỗ khác hoặc cần lưu ý so với tài liệu gốc

## File Word "VLLS - Trắc nghiệm Ôn thi.docx" (120 câu)

Đáp án lấy đúng theo tài liệu: Bài 1 → Bài 5 câu 10 đáp án **in đậm**, Bài 5 câu 11 → Bài 6 đáp án *in nghiêng*. Mọi câu đều có đúng một phương án được đánh dấu.

Sửa trình bày (không đổi đáp án) — xem `FIXES` / `TEXT_FIXES` trong `parse_docx.py`:

| Câu | Sửa |
|---|---|
| Bài 1 câu 1, phương án A | Tài liệu bị cắt cụt "…chỉ ra được vị trí của" → thêm "các cơ quan". |
| Bài 2 câu 1 | "đòn bẫy" → "đòn bẩy". |
| Bài 2 câu 8, phương án C | Công thức ρv²/2 là hình chèn trong tài liệu → viết thành chữ. |
| Bài 4 câu 16, phương án B | Bỏ dấu "\\" thừa cuối dòng. |
| Bài 5 câu 29 | Hình 4 phương pháp phẫu thuật cận thị lấy từ tài liệu → `public/images/phau-thuat-can-thi.png`, hiện ngay dưới đề. |
| Bài 5, Bài 6 | Dòng chủ đề ("Định nghĩa Laser", "(X-quang – …)") được nối với câu hỏi ở dòng sau. |

Cần xem lại:

- **Bài 5 câu 13** ("Tương tác Laser vào mô"): tài liệu chọn **C** (bước sóng càng lớn, xuyên sâu càng mạnh). Ý A (da càng dày, hấp thụ càng mạnh) nghe cũng hợp lý về vật lý — nếu giáo trình coi A đúng thì đáp án phải là **D**. Web giữ đáp án C theo tài liệu và ghi rõ trong giải thích.
- **Bài 1 câu 11** (chọn câu SAI, đáp án D theo tài liệu): giải thích dựa trên định nghĩa "sự sống là sự tồn tại của vật chất, năng lượng và **thông tin**" — nên đối chiếu lại với giáo trình.

## 4 đề "Kiểm tra định kỳ" 261–264 (40 câu, ảnh chụp)

- Đề gốc chỉ có câu hỏi. Đáp án đúng do `build_exercises.py` **tính** theo đúng công thức trong `Tong_Hop_Cong_Thuc_Va_Chu_Thich_Ky_Hieu.pdf`; lời giải cũng sinh từ cùng số liệu nên luôn khớp đáp án.
- 3 phương án nhiễu mỗi câu lấy từ các lỗi hay gặp (quên ½, nhầm bán kính/đường kính, quên π, sai dấu Doppler, dùng 10·log thay 20·log…). Lỗi tương ứng của từng phương án được ghi trong trường `distractors` của `exercises.json`.
- Phương án số xếp tăng dần; script chọn phương án nhiễu sao cho vị trí đáp án đúng xoay vòng A/B/C/D giữa các đề.
- Câu 1 mỗi đề hỏi loại đòn bẩy (lý thuyết) → đáp án "Đòn bẩy loại 2", **không** gắn ★. 36 câu còn lại là bài tập tính toán, có ★.
- Câu chữ trong đề được chép lại cho gọn, giữ nguyên mọi số liệu. Đề 261 câu 10 cho c = 4,18 kJ/kg·độ và nhiệt độ cơ thể 37,5 °C — giữ đúng như đề.
- Bài laser: độ sâu h = P / [D(cΔt + L)·2r·v] — thời gian chiếu t triệt tiêu, nên số giây trong đề không ảnh hưởng kết quả.
