# DoToPage — Kho Thư Viện Landing Page Đa Ngành & Đa Phong Cách (Tauri v2)

[![Deploy to GitHub Pages](https://github.com/trancaodai1651/DoToPage/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/trancaodai1651/DoToPage/actions/workflows/deploy-pages.yml)

**DoToPage** là nền tảng trưng bày, trải nghiệm và tùy biến Landing Page xây dựng trên **Tauri v2 + React 19 + TypeScript + Tailwind CSS v4**, chạy mượt mà cả trên **Desktop App** lẫn **Web (GitHub Pages)**.

- **Demo Web trực tuyến (GitHub Pages):** https://trancaodai1651.github.io/DoToPage/
- **Repository:** https://github.com/trancaodai1651/DoToPage

---

## Điểm nổi bật

- **28 mẫu Landing Page mang thương hiệu `DoTo`** phủ khắp **21 ngành nghề**, nổi bật với **bộ 4 mẫu Quảng cáo LED – LCD, Roadshow & Fandom Media** (`DoToCircle Media`, `DoToStar LED`, `DoToRoadshow`, `DoToOOH Agency`).
- **10 phong cách UI/UX thực thụ**: Minimalist Swiss, Bento Grid, Neubrutalism, Neumorphism, Claymorphism 3D, Luxury Editorial, Dark Cyber Tech, Aurora Gradient, Enterprise Trust và Glassmorphism (mặc định là **Sáng Tối Giản**, không phải Glassmorphism).
- **10 chế độ Đa Nền** & **4 Ngôn ngữ** (`Tiếng Việt`, `English`, `日本語`, `한국어`).
- **Hiệu ứng con trỏ chuột thích ứng theo phong cách (`InteractiveCursorFX`)**: Thay thế con trỏ mặc định trên Desktop, tự biến đổi hình dạng theo từng phong cách UI/UX, kèm hiệu ứng nghiêng 3D + đèn chiếu glare khi rê chuột và hiệu ứng nổ hạt khi click.
- **Tối ưu đa thiết bị (Desktop · Tablet · Phone)**: Bố cục đáp ứng chuẩn trên mọi kích thước màn hình cùng trình xem trước mô phỏng khung thiết bị thật (bao gồm menu di động hamburger trên Phone).
- **Phân tách Bản Web & Tauri v2 Desktop**: Bản Web ẩn hoàn toàn tính năng xem mã HTML và tải file `.HTML`; bản Desktop Tauri v2 hỗ trợ đầy đủ xem/sao chép/lưu file `.html` độc lập về máy.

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

## Bộ tài liệu dự án

- [Bàn giao công việc & Lộ trình tiếp theo (`docs/HANDOVER.md`)](./docs/HANDOVER.md)
- [Bộ nhớ dự án (`docs/PROJECT_MEMORY.md`)](./docs/PROJECT_MEMORY.md)
- [Cấu trúc thư mục (`docs/DIRECTORY_STRUCTURE.md`)](./docs/DIRECTORY_STRUCTURE.md)
- [Chức năng của từng file (`docs/FILE_FUNCTIONS.md`)](./docs/FILE_FUNCTIONS.md)
