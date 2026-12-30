# FoodDrop: "Hôm nay ăn gì?"

Web app một màn hình, chọn món ăn, nước uống ngẫu nhiên kiểu mở hòm.
Stack: React + Vite + TypeScript + Tailwind CSS, test bằng Vitest.

## Ràng buộc

- Không backend. Build ra static site.
- Không thêm thư viện animation; chỉ dùng CSS transform/transition.
- Không dùng tên, logo, hình hay âm thanh của CS2 hoặc game khác. Hình tự vẽ bằng CSS/SVG, âm thanh tạo bằng Web Audio API.
- Chọn món trúng TRƯỚC, rồi mới dựng dải thẻ. Không suy ra kết quả từ vị trí dừng của animation.
- UI tiếng Việt. Chữ Hán luôn là phồn thể.

## Cấu trúc

- `src/data/`: `foods.ts`, kiểu `Country`, nhãn và danh sách nước/buổi/loại/độ hiếm.
- `src/logic/`: hàm thuần, không import React hay DOM; nhận `rng: () => number` làm tham số để test được. Test đặt cạnh file: `*.test.ts`.
- `src/components/`: chỉ hiển thị, không chứa logic random.
- Component không hardcode tên nước hay món: thêm nước/món chỉ sửa `src/data/`.
- Màu lấy từ design token, không viết mã hex trong component.
- Ảnh món chỉ dùng ảnh có giấy phép tự do, đặt ở `public/foods/<id>.webp` và ghi nguồn trong `public/nguon-anh.html`.

## Đọc khi cần

- Khi làm luồng quay, tỉ lệ, dữ liệu món hoặc âm thanh: đọc `docs/spec.md`.
- Khi làm giao diện, màu, font hoặc animation: đọc `docs/design.md`.

## Skill

- Trước khi dựng hoặc đổi giao diện: `frontend-design:frontend-design`. `docs/design.md` thắng nếu mâu thuẫn.
- Khi viết hoặc sửa React component: `vercel-react-best-practices`. Bỏ qua phần Next.js/server.
- Khi xong một phần giao diện: `design:accessibility-review`.
- Khi xong một tính năng: `code-review`.

## Trước khi báo xong

- Chạy `npm run lint`, `npm run test`, `npm run build`.
- Đổi giao diện: mở app trong trình duyệt, xem ở 375px và desktop, thử cả `prefers-reduced-motion`.
