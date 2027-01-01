# Spec: Hôm nay ăn gì?

Web app chọn món ăn, nước uống ngẫu nhiên theo phong cách mở hòm trong game. Giao diện: xem `docs/design.md`.

## Luồng chính (một màn hình)

1. Lần đầu mở app: popup chọn nước Việt Nam / Đài Loan, nhớ bằng localStorage. Lần sau vào thẳng, đổi bằng nút "Đổi nước".
2. Chọn buổi: Sáng / Trưa / Chiều / Tối (mặc định theo giờ hiện tại).
3. Chọn loại: Món ăn / Nước uống.
4. Bấm "Mở hòm" → dải thẻ chạy ngang, chậm dần và dừng ở vạch giữa.
5. Popup kết quả: tên món, ảnh, độ hiếm, nút "Quay lại" và "Chốt món này".

## Thực đơn hôm nay

- Chỉ món bấm "Chốt món này" mới được ghi (localStorage). Bấm "Quay lại" hoặc đóng popup (nút X, Esc) thì không ghi.
- Quay và chốt bao nhiêu lần cũng được. Nút chọn buổi hiện món ăn và nước uống chốt gần nhất của buổi đó.
- Danh sách "Đã chốt hôm nay" chia Món ăn / Nước uống, mới nhất ở trên, xoá được từng dòng. Chốt lại cùng món trong cùng buổi thì chỉ giữ một dòng.
- Ngày mới bắt đầu lúc 5 giờ sáng (khớp giờ hết buổi Tối), danh sách trống lại.

## Logic quay

- Chỉ lấy món khớp cả buổi, nước và loại đã chọn.
- Chọn món trúng TRƯỚC (weighted random), rồi mới dựng dải khoảng 70 thẻ, món trúng ở vị trí cố định gần cuối.
- Animation bằng CSS transform + cubic-bezier, dài 8-10 giây, có nút bỏ qua.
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

- File `foods.ts`, kiểu: `{ id, name, enName, zhName, pinyin, country, kind, meals[], rarity, emoji, image? }`.
- Mỗi tổ hợp buổi + nước có tối thiểu 15 món ăn và 8 nước uống, đủ 4 bậc (một món dùng được cho nhiều buổi).
- Món nào cũng có tên tiếng Việt, `enName` tiếng Anh, `zhName` chữ Hán phồn thể và `pinyin` có dấu thanh, mỗi chữ Hán một âm tiết. Âm đọc theo tiếng Hoa ở Đài Loan.
- Món phải đúng thói quen ăn thực tế của từng nước theo từng buổi.
- Thêm nước hoặc món mới chỉ cần sửa file dữ liệu và kiểu `Country`.

## Âm thanh

- Tiếng "tick" và tiếng trúng món tạo bằng Web Audio API, có nút tắt tiếng. Mỗi độ hiếm một âm sắc riêng; nước uống có thêm tiếng rót sủi bọt ở đầu.

## Quy ước bổ sung (chi tiết spec gốc chưa nói rõ)

Đây là mặc định do Claude đề xuất, đổi được.

- Giờ mặc định: Sáng 05:00-10:29, Trưa 10:30-13:59, Chiều 14:00-17:29, Tối các giờ còn lại.
- Loại món vừa trúng khỏi danh sách trước, rồi mới chia lại tỉ lệ các bậc. Nếu danh sách chỉ còn đúng món đó thì cho phép lặp.
- Chia lại tỉ lệ theo tỉ trọng: `weight / tổng weight các bậc còn món`. Trong một bậc, các món có xác suất bằng nhau.
- Khi đang quay chỉ còn bấm được "Bỏ qua" và nút tắt tiếng.
- "Chốt món này" đóng popup và lưu vào thực đơn hôm nay; "Quay lại" nghĩa là quay thêm lượt nữa.
- Nút tắt tiếng cũng nhớ bằng localStorage. localStorage lỗi hoặc có giá trị lạ thì dùng mặc định.
- `AudioContext` chỉ tạo/resume sau thao tác bấm của người dùng (chính sách autoplay của trình duyệt).

## Nghiệm thu

- Unit test cho logic random: lọc món, chia lại tỉ lệ, không lặp món, món trúng đúng vị trí trong dải.
- Test dữ liệu: đủ số món tối thiểu mỗi tổ hợp, ảnh khai báo đều có file, `id` không trùng, món nào cũng có `zhName` toàn chữ Hán và `pinyin` khớp số chữ.
- Build ra static site, chạy được khi host ở thư mục con.
