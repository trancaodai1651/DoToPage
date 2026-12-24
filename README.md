# DoToPage — Kho Thư Viện Landing Page Đa Ngành & Đa Phong Cách (Tauri v2)

[![Deploy to GitHub Pages](https://github.com/trancaodai1651/DoToPage/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/trancaodai1651/DoToPage/actions/workflows/deploy-pages.yml)

**DoToPage** là nền tảng trưng bày, trải nghiệm và tùy biến Landing Page xây dựng trên **Tauri v2 + React 19 + TypeScript + Tailwind CSS v4**, chạy mượt mà cả trên **Desktop App** lẫn **Web (GitHub Pages)**.

- **Demo Web trực tuyến (GitHub Pages):** https://trancaodai1651.github.io/DoToPage/
- **Repository:** https://github.com/trancaodai1651/DoToPage

---

## Chọn và đặt mẫu

- **71 mẫu** cho **32 ngành**, với bộ chọn **18 phong cách** và bốn ngôn ngữ. Mỗi mẫu nằm trong thư mục riêng theo slug. Nhóm Quảng cáo LED & Fandom có 18 landing page nhiều phần.
- Tìm theo tên, ngành hoặc phong cách. Mở chế độ Desktop, Tablet hoặc Phone trước khi chọn **Đặt mẫu**.
- Khám phá các bộ sưu tập LED & Fandom, trang cá nhân, TikTok Shop/Shopee/Affiliate và portfolio. Mẫu hỗ trợ có thể nhập thông tin hồ sơ và liên kết trong Tùy biến UI.
- Luồng liên hệ hỗ trợ Facebook Messenger, Zalo, Telegram và email. Lời nhắn gắn mã và link của mẫu đã chọn.
- DoToPage Desktop có **Lưu .HTML** để lấy trang dưới dạng một tệp. Bản web tập trung vào việc xem và chọn mẫu.

---

## Khởi chạy nhanh

```bash
# Cài đặt thư viện
pnpm install

# Chạy bản Web phát triển (http://localhost:1420)
pnpm dev

# Chạy ứng dụng Desktop Tauri v2 (bật đầy đủ xuất HTML native)
pnpm tauri dev

# Build bản Web tĩnh (dist/)
pnpm build

# Đóng gói ứng dụng Desktop (.exe / .msi)
pnpm tauri build
```

---

## Lấy một mẫu Landing Page

Mỗi mẫu có một module trong [src/templates](./src/templates/). Mở `index.ts` trong thư mục theo slug để lấy nội dung và cấu hình. Danh sách tên mẫu và đường dẫn nằm trong [Chức năng của từng file](./docs/FILE_FUNCTIONS.md#điểm-vào-từng-mẫu).

Để lấy trang dưới dạng một tệp HTML, mở mẫu trên DoToPage Desktop và chọn **Lưu .HTML**.

---

## Bộ tài liệu dự án

- [Bàn giao công việc & Lộ trình tiếp theo (`docs/HANDOVER.md`)](./docs/HANDOVER.md)
- [Bộ nhớ dự án (`docs/PROJECT_MEMORY.md`)](./docs/PROJECT_MEMORY.md)
- [Cấu trúc thư mục (`docs/DIRECTORY_STRUCTURE.md`)](./docs/DIRECTORY_STRUCTURE.md)
- [Chức năng của từng file (`docs/FILE_FUNCTIONS.md`)](./docs/FILE_FUNCTIONS.md)
