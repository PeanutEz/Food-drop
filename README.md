# Hôm nay ăn gì?

Web app chọn món ăn, nước uống ngẫu nhiên theo kiểu mở hòm. Chạy hoàn toàn trên trình duyệt, không cần backend.

Dùng thử: https://food-drop.phamlac10.workers.dev

## Chạy

Cần Node.js 22.13 trở lên.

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
{ id: 'vn-bun-moc', name: 'Bún mọc', zhName: '豬肉丸米線', pinyin: 'zhū ròu wán mǐ xiàn', country: 'vn', kind: 'food', meals: ['morning'], rarity: 'common', emoji: '🍜' },
```

- `kind` là `'food'` (món ăn) hoặc `'drink'` (nước uống).
- `id` không được trùng. `zhName` là tên chữ Hán phồn thể, `pinyin` là phiên âm có dấu thanh, mỗi chữ một âm tiết cách nhau bằng dấu cách.
- `image` là tuỳ chọn; không có thì hiện emoji. Đặt ảnh WebP 480×360 ở `public/foods/<id>.webp`, khai báo `image: './foods/<id>.webp'`, rồi thêm nguồn vào `public/nguon-anh.html`. Chỉ dùng ảnh có giấy phép cho phép.

## Thêm nước

1. Thêm mã nước vào kiểu `Country` trong `src/data/types.ts`.
2. Khai báo nước đó (kèm món làm ảnh đại diện) trong `COUNTRIES` ở `src/data/config.ts`.
3. Thêm món vào `src/data/foods.ts`. `npm run test` yêu cầu mỗi buổi có ít nhất 15 món ăn, 8 nước uống và đủ 4 bậc độ hiếm.

Tỉ lệ độ hiếm nằm trong `RARITIES` ở `src/data/config.ts`.
