# Bàn Giao Công Việc Dự Án — DoToPage

> **Dự án:** DoToPage (Tauri v2 + React + TypeScript + Tailwind CSS v4)  
> **Phiên bản:** `v2.1.0`  
> **Repository:** https://github.com/trancaodai1651/DoToPage  
> **GitHub Pages (Bản Web):** https://trancaodai1651.github.io/DoToPage/  
> **Ngày bàn giao:** 2026-12-24

---

## 1. Đã làm được gì?

### A. Nền tảng Tauri v2 + Bản Web (GitHub Pages)
- Khởi tạo hoàn chỉnh kiến trúc **Tauri v2** (`src-tauri/` với `tauri = "2"`, `tauri-plugin-opener = "2"`, Capability Security v2, icon ứng dụng `.png`/`.ico`, và 5 lệnh Rust native: `get_runtime_info`, `export_landing_html`, `list_exported_files`, `save_custom_collection`, `load_custom_collection`).
- Thiết lập cơ chế phân tách rõ ràng giữa **Bản Web** và **Bản Tauri v2 Desktop**:
  - **Bản Web (trình duyệt / GitHub Pages)**: **Ẩn hoàn toàn** nút xem mã HTML, trình xem mã nguồn HTML và nút lưu/tải file `.HTML` (bảo vệ mã nguồn mẫu khi chia sẻ link demo cho khách hàng).
  - **Bản Tauri v2 Desktop**: Bật đầy đủ tính năng xem mã HTML, sao chép mã và lưu trực tiếp file `.html` độc lập vào `Documents/DoToPageExports`.

### B. Kho 28 mẫu Landing Page mang thương hiệu `DoTo` phủ 21 ngành nghề
- **Bộ 4 mẫu chuyên biệt bám sát brief Canva `CIRCLE M / CM Media` (ngành Quảng cáo LED – LCD, Roadshow & Fandom Media)**:
  1. `DoToCircle Media` (*Bento Grid* · Xanh lục bảo `#056839` & Vàng chanh `#EAFF45`): Đầy đủ 10 dịch vụ LED Outdoor/Indoor, LCD TTTM, Bus 2 tầng, Xe mui trần, LED Hàn Quốc, Tàu điện ngầm Seoul, LED & TukTuk Thái Lan; chỉ số `500+`, `100+`, `50+`, `40+`; 4 ưu điểm hợp tác; bộ tương tác chuyển kênh DOOH.
  2. `DoToStar LED` (*Neubrutalism*): Chuyên cho FC – Fandom chạy project Sinh nhật Idol, Comeback, MV, Phim, Concert, Fanmeeting, Fancon, góc check-in nghệ sĩ tại Việt – Hàn – Thái.
  3. `DoToRoadshow` (*Glassmorphism*): Chuyên dịch vụ Roadshow Xe buýt 2 tầng, Đoàn xe mui trần luxury và Đoàn TukTuk Bangkok kèm nghiệm thu video 4K/Flycam.
  4. `DoToOOH Agency` (*Enterprise Trust*): Phiên bản B2B cho Nhãn hàng, Công ty giải trí & Agency đối tác triển khai đủ 8 loại chiến dịch (`01`–`08`).
- **24 mẫu `DoTo` cho 20 ngành nghề khác**: `DoToForma Studio`, `DoToCare Clinic`, `DoToFlow AI`, `DoToVolt EV`, `DoToSolar Grid`, `DoToCraft Studio`, `DoToAcademy`, `DoToConf 26`, `DoToSolis`, `DoToGlass OS`, `DoToSpa Botanica`, `DoToCargo Global`, `DoToEstates`, `DoToPay Glass`, `DoToDrop Lab`, `DoToSora Bistro`, `DoToArena GG`, `DoToPaw Club`, `DoToShield Cloud`, `DoToVoyage`, `DoToWave Studio`, `DoToFit Lab`, `DoToVault Pay`, `DoToLex LLP`.

### C. Hệ thống 10 Phong cách UI/UX · 10 Chế độ Đa Nền · 4 Ngôn ngữ
- **Mặc định không phải Glassmorphism**: Mặc định khởi chạy ở nền **Sáng Tối Giản (`light-clean`)** hiện đại, sạch mắt.
- **10 phong cách UI/UX độc lập**: *Minimalist Swiss, Bento Grid, Neubrutalism, Neumorphism, Claymorphism 3D, Glassmorphism, Luxury Editorial, Dark Cyber Tech, Aurora Gradient, Enterprise Trust*. Người dùng có thể lọc ngoài thư viện và **đổi nóng trực tiếp cả 10 phong cách** bên trong bảng `Tùy biến UI`.
- **10 chế độ Đa Nền**: *Sáng Tối Giản, Tối Obsidian, Giấy Kem Tạp Chí, Soft UI & Clay 3D, Kem Pop Brutalist, Lưới Kiến Trúc Tech, Kính Mờ Aurora, Hoàng Hôn Gradient, Đại Dương Sâu, Ngọc Lục Bảo*.
- **4 Ngôn ngữ tích hợp sâu**: Tiếng Việt (`vi`), English (`en`), 日本語 (`ja`), 한국어 (`ko`) cho toàn bộ giao diện ứng dụng lẫn nội dung của tất cả 28 mẫu Landing Page.

### D. Tối ưu Thanh Xem Trước, Đa Thiết Bị & Hiệu Ứng Chuột/Hover/Click Độc Đáo
- **Tối ưu thanh công cụ Live Preview (`StudioPreviewModal`)**: Thiết kế lại gọn gàng đúng **1 hàng duy nhất** trên Desktop (trái: quay lại + thương hiệu + badge phong cách; giữa: Desktop/Tablet/Phone; phải: nền + ngôn ngữ + nút `Tùy biến UI`).
- **Hiệu ứng con trỏ chuột & chuyển động tương tác (`InteractiveCursorFX`)**:
  - Thay thế con trỏ chuột mặc định trên máy tính (`pointer: fine`), **tự biến hình theo 10 phong cách giao diện** (khung vuông đổ bóng cứng cho Neubrutalism, thấu kính mờ phát sáng cho Glassmorphism, tâm ngắm neon cho Dark Cyber, khối tròn 3D cho Claymorphism, hình thoi vàng cho Luxury Editorial...).
  - Hiệu ứng nổ hạt / vòng sóng theo phong cách khi click chuột.
  - Hiệu ứng nghiêng 3D + đèn chiếu spotlight bám chuột khi rê vào thẻ mẫu (`doto-tilt-card`) và hiệu ứng quét sáng shimmer trên nút (`doto-btn-fx`).
  - Có nút bật/tắt `Hiệu ứng chuột` ngay trên Navbar; tự động tắt trên màn hình cảm ứng điện thoại/tablet.
- **Tối ưu đa thiết bị thực thụ**: Thư viện tự chuyển lưới 1/2/3/4 cột + Bottom Navigation Bar cho điện thoại; trình xem trước chuyển đổi thật bố cục Desktop / Tablet (768px) / Phone (390px có thanh trạng thái & menu hamburger đóng mở thật).

---

## 2. Đang làm tới đâu? (Trạng thái hiện tại)

| Hạng mục | Trạng thái | Ghi chú kiểm chứng |
| :--- | :---: | :--- |
| Đổi tên toàn bộ sang `DoToPage` & `DoTo*` | Hoàn thành 100% | Đã đồng bộ Frontend, Tauri v2 & 28 mẫu |
| 4 mẫu theo brief Canva LED – Roadshow – Fandom | Hoàn thành 100% | Đã tạo ngành `dooh-media` + bộ widget tương tác |
| Ẩn xem/lưu HTML trên bản Web | Hoàn thành 100% | Chỉ bật trong Tauri Desktop (`runtime.isTauri`) |
| Tối ưu UI thanh xem trước + Hiệu ứng chuột/hover/click | Hoàn thành 100% | 1 hàng gọn đẹp, con trỏ biến hình 10 style |
| Kiểm thử TypeScript (`pnpm build`) & Rust (`cargo check`) | Đạt 0 lỗi | Biên dịch sạch |
| Kiểm thử giao diện Desktop / Tablet / Phone | Đạt 0 lỗi console | Không tràn ngang, menu mobile hoạt động tốt |
| Tài liệu bàn giao (`docs/`) & CI GitHub Pages | Hoàn thành 100% | Sẵn sàng đẩy lên GitHub & kích hoạt Pages |

---

## 3. Nên làm gì tiếp theo? (Đề xuất Roadmap)

### Ngắn hạn (1–2 tuần tới)
1. **Thay ảnh dự án thực tế cho bộ 4 mẫu LED / Roadshow (`DoToCircle Media`, `DoToStar LED`, `DoToRoadshow`, `DoToOOH Agency`)**: Chèn hình ảnh/video thật các màn LED Outdoor, LED Indoor, Bus 2 tầng, Xe mui trần, nghệ sĩ check-in, LED Hàn Quốc & Thái Lan vào mục Showcase & Testimonials (giống slide 6–18 trong bộ Canva).
2. **Tích hợp Form nhận báo giá trực tiếp**: Kết nối nút CTA trên các mẫu `DoTo*` (hoặc trang giới thiệu DoToPage) với form gửi tin nhắn Zalo / Messenger (`FB.com/shop.circleM`), Email hoặc Webhook Google Sheets / Telegram.
3. **Code-splitting dữ liệu mẫu**: Tách các file dữ liệu mẫu (`templates*.ts`) bằng dynamic `import()` theo ngành nghề để giảm kích thước bundle JS ban đầu xuống dưới 300KB.

### Trung hạn (1–2 tháng tới)
4. **Trình chỉnh sửa nội dung trực tiếp (Inline Content Editor)**: Cho phép người dùng bấm trực tiếp vào tiêu đề, mô tả, bảng giá trên trang xem trước để sửa chữ tại chỗ (bên cạnh sửa tên thương hiệu, màu sắc và phong cách hiện có).
5. **Tạo bộ cài đặt Desktop chính thức (`.exe` / `.msi` / `.dmg`)**: Chạy `pnpm tauri build` (hoặc thêm GitHub Actions Release workflow) để phát hành bản Tauri v2 Desktop cho khách hàng nội bộ sử dụng tính năng xuất file `.html`.
6. **Thêm biến thể trang phụ (Subpages)**: Bổ sung tab xem thử trang **Bảng giá chi tiết**, **Chi tiết dự án (Case Study)** và **Trang Liên hệ** cho từng mẫu DoTo.

### Dài hạn
7. **Đồng bộ Cloud & Chia sẻ Link cấu hình**: Mã hóa cấu hình `(templateId, style, theme, lang, brandName, accent)` lên URL query params để gửi link xem trước tùy biến riêng cho từng khách hàng chỉ bằng 1 đường dẫn.
