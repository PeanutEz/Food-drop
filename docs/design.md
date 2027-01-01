# Design: Tiên cảnh ban ngày

UI tiếng Việt, mobile-first, tươi sáng như sảnh chính của game cổ trang Trung Hoa. Bảng màu lấy từ tranh thanh lục sơn thủy: núi xanh lam và xanh lục viền vàng.

## Màu (token trong `src/index.css`)

| Token | Mã | Vai trò |
|---|---|---|
| `sky` | `#8FD8EE` | Trời |
| `azurite` | `#2A78C4` | Núi xa, bậc Ngon |
| `azurite-deep` | `#174A86` | Biển ngạch, viền focus, nền sau popup |
| `malachite` | `#23987F` | Ngói lưu ly, bậc Thường |
| `vermilion` | `#C9283A` | Cột, rương, nút chính, lựa chọn đang chọn |
| `blossom` | `#F58CA6` | Hoa đào, chỉ để trang trí |
| `violet` | `#9447BD` | Bậc Đặc sản |
| `gold` | `#E9B031` | Viền, bậc Huyền thoại |
| `silk` | `#FFFBEE` | Nền nội dung, chữ trên nền đậm |
| `ink` | `#143A47` | Chữ |

- Chữ thường luôn là `ink` trên `silk`, hoặc `silk` trên `vermilion` / `azurite-deep` / `malachite-deep`.
- Không dùng `gold`, `blossom`, `malachite`, `azurite` làm màu chữ nhỏ.
- Độ hiếm luôn kèm nhãn chữ. Chỉ Huyền thoại có tia sáng và thẻ phát sáng.

## Typography

- Tiêu đề, nút chính, tên món trong popup: "Charm"
- Chữ Hán và pinyin: "LXGW WenKai TC" ("Be Vietnam Pro" thiếu `ǎ ǐ ǒ ǔ ǚ`)
- Nội dung: "Be Vietnam Pro"

## Thành phần (tự vẽ bằng CSS/SVG)

- Lầu gác: mái ngói lưu ly đầu đao cong, biển ngạch, cột đỏ, thềm ngọc. Mọi nội dung nằm trong lầu.
- Nút chọn buổi là khung tròn vẽ bầu trời của buổi đó; chốt món rồi thì hiện ảnh món, nước uống ở góc.
- Hòm là rương gỗ sơn mài đỏ, góc bọc đồng, ổ khoá tròn.
- Popup là cuộn thư mở; ảnh món trong khung cửa nguyệt, kèm con dấu triện đỏ.
- Nền: núi, mây lành trôi chậm, cành đào (ẩn trên mobile).

## Chuyển động (`src/motion.css`)

- Cảnh nền luôn động nhẹ: mây hai lớp, cánh đào rơi, hạc bay, chuông gió dưới đầu đao.
- Vào trang: mái hạ xuống, biển ngạch đung đưa rồi đứng yên, hòm rơi xuống nảy nhẹ.
- Điểm nhấn là mở hòm: hòm chờ thì rung và hé sáng; thẻ trúng nảy lên khi dải dừng; popup có cánh hoa và vàng bắn ra (càng hiếm càng nhiều), tên món hiện từ trái sang như đang viết.
- Chất liệu: sơn mài bóng, đồng thau, men ngói, lụa có thớ; mọi khối có bóng đổ. Đèn lồng đỏ đung đưa dưới mái, bụi vàng bay quanh rương, ánh vàng bùng ra khi mở hòm.
- Phản hồi khi bấm: nút nhấc lên và lún xuống, nền chọn loại trượt ngang, món vừa chốt rơi vào ô buổi; đổi buổi, loại hay nước thì hòm nảy một cái.
- Lúc biến mất: popup cuộn lại, món bị xoá trượt ra rồi danh sách khép lại.
- Trạng thái gốc của phần tử là trạng thái cuối, để khi tắt animation vẫn hiện đủ. Chỉ chuyển động `transform`, `opacity`, `clip-path`; không che chữ, không chặn nút.
- Màn hình từ 64rem × 58rem trở lên dùng cỡ lớn (variant `big`).

## Nguyên tắc

- Màn chính vừa một màn hình, không cuộn dọc hay ngang (`useFitHeight` thu nhỏ trang, tối thiểu 0.6). Màn dọc: chỉ danh sách đã chốt được làm trang dài ra. Màn ngang từ 56rem (variant `wide`): hai cột, hòm bên trái, chọn buổi và danh sách đã chốt bên phải; danh sách cuộn trong ô của nó.

- Trang trí ở viền và nền, không che nội dung; tên món luôn dễ đọc.
- `prefers-reduced-motion`: tắt hết chuyển động, bỏ dải chạy, hiện thẳng kết quả.
