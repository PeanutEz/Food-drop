# Hôm nay ăn gì?

Web app chọn món ăn ngẫu nhiên theo kiểu mở hòm. Chạy hoàn toàn trên trình duyệt, không cần backend.

## Chạy

Cần Node.js 22.12 trở lên.

```sh
npm install
npm run dev      # http://localhost:5173
```

| Lệnh | Việc |
|---|---|
| `npm run lint` | Kiểm tra bằng ESLint |
| `npm run test` | Chạy unit test |
| `npm run build` | Kiểm tra kiểu và build ra `dist/` |
| `npm run preview` | Xem thử bản build |

Nếu gặp lỗi `Cannot find native binding`, chạy lại `npm install`.

## Deploy

Đưa nội dung `dist/` lên bất kỳ static host nào (GitHub Pages, Netlify, Cloudflare Pages...). Đường dẫn trong bản build là tương đối nên đặt ở thư mục con cũng chạy. Phải mở qua HTTP, không mở trực tiếp `index.html` bằng `file://`.

## Thêm món

Thêm một dòng vào `src/data/foods.ts`:

```ts
{ id: 'vn-bun-moc', name: 'Bún mọc', country: 'vn', meals: ['morning'], rarity: 'common', emoji: '🍜' },
```

- `id` không được trùng. `localName` bắt buộc với nước có `localLang`.
- `image` là tuỳ chọn. Đặt ảnh trong `public/` và ghi đường dẫn tương đối, ví dụ `./foods/bun-moc.webp`. Không có ảnh thì hiện emoji.

## Thêm nước

1. Thêm mã nước vào kiểu `Country` trong `src/data/types.ts`.
2. Khai báo nước đó trong `COUNTRIES` ở `src/data/config.ts`.
3. Thêm món vào `src/data/foods.ts`. `npm run test` yêu cầu mỗi buổi có ít nhất 15 món và đủ 4 bậc độ hiếm.

Tỉ lệ độ hiếm nằm trong `RARITIES` ở `src/data/config.ts`.
