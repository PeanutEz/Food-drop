# Spec: Hôm nay ăn gì?

Web app chọn món ăn ngẫu nhiên theo phong cách mở hòm trong game. Giao diện: xem `docs/design.md`.

## Luồng chính (một màn hình)

1. Chọn buổi: Sáng / Trưa / Chiều / Tối (mặc định theo giờ hiện tại).
2. Chọn nước: Việt Nam / Đài Loan (nhớ bằng localStorage).
3. Bấm "Mở hòm" → dải thẻ món ăn chạy ngang, chậm dần và dừng ở vạch giữa.
4. Popup kết quả: tên món, ảnh/emoji, độ hiếm, nút "Quay lại" và "Chốt món này".

## Logic quay

- Chỉ lấy món khớp cả buổi và nước đã chọn.
- Chọn món trúng TRƯỚC (weighted random), rồi mới dựng dải khoảng 50 thẻ, món trúng ở vị trí cố định gần cuối.
- Animation bằng CSS transform + cubic-bezier, dài 5-6 giây, có nút bỏ qua.
- Khoá các nút trong lúc đang quay.
- Vị trí dừng lệch ngẫu nhiên trong phạm vi thẻ trúng.
- Không lặp lại món vừa trúng ở lượt ngay trước.

## Độ hiếm

| Bậc | Tỉ lệ |
|---|---|
| Thường | 60% |
| Ngon | 25% |
| Đặc sản | 12% |
| Huyền thoại | 3% |

Buổi/nước nào thiếu bậc thì chia lại tỉ lệ cho các bậc còn lại.

## Dữ liệu

- File `foods.ts`, kiểu: `{ id, name, localName?, country, meals[], rarity, emoji, image? }`.
- Tối thiểu 15 món cho mỗi tổ hợp buổi + nước (một món dùng được cho nhiều buổi).
- Món Đài Loan có tên tiếng Việt kèm `localName` chữ Hán phồn thể để gọi món.
- Món phải đúng thói quen ăn thực tế của từng nước theo từng buổi.
- Thêm nước hoặc món mới chỉ cần sửa file dữ liệu và kiểu `Country`.

## Âm thanh

- Tiếng "tick" tạo bằng Web Audio API, có nút tắt tiếng.

## Quy ước bổ sung (chi tiết spec gốc chưa nói rõ)

Đây là mặc định do Claude đề xuất, đổi được.

- Giờ mặc định: Sáng 05:00-10:29, Trưa 10:30-13:59, Chiều 14:00-17:29, Tối các giờ còn lại.
- Loại món vừa trúng khỏi danh sách trước, rồi mới chia lại tỉ lệ các bậc. Nếu danh sách chỉ còn đúng món đó thì cho phép lặp.
- Chia lại tỉ lệ theo tỉ trọng: `weight / tổng weight các bậc còn món`. Trong một bậc, các món có xác suất bằng nhau.
- Khi đang quay chỉ còn bấm được "Bỏ qua" và nút tắt tiếng.
- "Chốt món này" đóng popup và hiện món đã chốt trên màn hình chính; "Quay lại" nghĩa là quay thêm lượt nữa.
- Nút tắt tiếng cũng nhớ bằng localStorage. localStorage lỗi hoặc có giá trị lạ thì dùng mặc định.
- `AudioContext` chỉ tạo/resume sau thao tác bấm của người dùng (chính sách autoplay của trình duyệt).

## Nghiệm thu

- Unit test cho logic random: lọc món, chia lại tỉ lệ, không lặp món, món trúng đúng vị trí trong dải.
- Test dữ liệu: mỗi tổ hợp buổi + nước có từ 15 món, `id` không trùng, món Đài Loan nào cũng có `localName`.
- Build ra static site, chạy được khi host ở thư mục con.
