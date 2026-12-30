# Design: Chợ đêm Trung Hoa

UI tiếng Việt, mobile-first. Cảm giác hồi hộp như mở hòm: viền sáng theo màu độ hiếm.

## Màu (khai báo thành design token)

| Vai trò | Mã |
|---|---|
| Nền: nâu đen sơn mài | `#1A0F0D` |
| Bề mặt: đỏ rượu | `#3A1412` |
| Chủ đạo: đỏ son | `#C8102E` |
| Nhấn: vàng kim | `#D4A437` |
| Chữ: trắng ngà | `#F5E9D3` |
| Thường: ngọc bích | `#3FA37C` |
| Ngon: lam sứ | `#3B7DD8` |
| Đặc sản: tím | `#9B59B6` |
| Huyền thoại | vàng kim phát sáng |

### Tương phản (đã đo theo WCAG)

| Màu chữ | trên Nền | trên Bề mặt | trên Đỏ son |
|---|---|---|---|
| Trắng ngà | 15.6 | 13.6 | 4.9 |
| Vàng kim | 8.2 | 7.1 | 2.6 |
| Ngọc bích | 6.0 | 5.2 | 1.9 |
| Lam sứ | 4.6 | 4.0 | 1.4 |
| Tím | 4.0 | 3.5 | 1.3 |
| Đỏ son | 3.2 | 2.8 | - |

- Chữ thường cần từ 4.5: tên món và nội dung luôn dùng trắng ngà.
- Màu độ hiếm dùng cho viền, glow, nền nhãn; không dùng lam sứ, tím, đỏ son làm chữ nhỏ.
- Trên nút đỏ son dùng chữ trắng ngà, không dùng vàng kim.
- Độ hiếm luôn kèm nhãn chữ, không chỉ phân biệt bằng màu.
- Huyền thoại trùng màu với vàng nhấn và vạch kết quả: phân biệt bằng glow, vạch kết quả không phát sáng.

## Typography

- Tiêu đề: "Noto Serif"
- Chữ Hán: "Noto Serif TC"
- Nội dung: "Be Vietnam Pro"

## Trang trí (tự vẽ bằng CSS/SVG)

- Hòm là rương gỗ sơn mài đỏ, góc bọc đồng, ổ khoá tròn.
- Đèn lồng đỏ đung đưa nhẹ ở hai góc trên.
- Viền hoa văn hồi văn, nền có hoạ tiết mây mờ.
- Vạch chỉ kết quả màu vàng kim.
- Kết quả hiện ra như cuộn thư mở, kèm con dấu triện đỏ.

## Nguyên tắc

- Trang trí ở viền và nền, không che nội dung; tên món luôn dễ đọc.
- Mobile ẩn bớt hoạ tiết.
- `prefers-reduced-motion`: đèn lồng đứng yên, bỏ dải chạy, hiện thẳng kết quả.
