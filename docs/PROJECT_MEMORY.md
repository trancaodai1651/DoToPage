# Bộ Nhớ Dự Án — DoToPage (`PROJECT_MEMORY.md`)

Tài liệu này lưu giữ toàn bộ quyết định kiến trúc, quy ước nghiệp vụ và ngữ cảnh quan trọng để bất kỳ lập trình viên hoặc trợ lý AI nào tiếp quản dự án đều nắm rõ ngay mà không phá vỡ yêu cầu đã thống nhất.

---

## 1. Quy ước thương hiệu & Đặt tên
- **Tên sản phẩm chính thức:** `DoToPage` (thay thế hoàn toàn tên cũ `LuminaPages`).
- **Tauri Identifier:** `com.dotopage.studio` · Rust crate: `dotopage` (`dotopage_lib`).
- **Quy ước đặt tên mẫu Landing Page:** **Mọi web mẫu trong thư viện bắt buộc phải có tiền tố/thành tố `DoTo`** trong cả `brandName` lẫn `title` (ví dụ: `DoToCircle Media`, `DoToStar LED`, `DoToRoadshow`, `DoToOOH Agency`, `DoToForma Studio`, `DoToGlass OS`, `DoToVolt EV`...).
- **Không dùng kho thu thập link web miễn phí bên ngoài**: Đã loại bỏ hoàn toàn phần "Thu thập web miễn phí" / "Thu thập thêm URL" theo yêu cầu của chủ dự án. Toàn bộ thư viện là các mẫu `DoTo` tự thiết kế, xem tương tác trực tiếp.

---

## 2. Quy tắc nghiệp vụ bắt buộc (Critical Constraints)

### A. Bảo vệ mã nguồn HTML trên Bản Web
- Biến kiểm soát: `const allowHtmlExport = runtime.isTauri;` (xác định qua `isTauriRuntime()` kiểm tra `'__TAURI_INTERNALS__' in window`).
- **Trên Bản Web (trình duyệt / GitHub Pages):**
  - Không hiển thị nút `HTML` trên `TemplateCard`.
  - Không hiển thị nút `Mã HTML` và `Lưu .HTML` trên thanh công cụ `StudioPreviewModal`.
  - Không khởi tạo chuỗi `generatedHtml` và không mở drawer xem mã nguồn.
- **Trên Bản Tauri v2 Desktop:**
  - Cho phép xem mã nguồn HTML, sao chép clipboard và xuất file `.html` độc lập về `Documents/DoToPageExports`.

### B. Giao diện mặc định & Đa phong cách UI/UX
- **Theme mặc định của ứng dụng:** `light-clean` (**Sáng Tối Giản**), **KHÔNG** đặt `glass-aurora` / Glassmorphism làm mặc định.
- **10 phong cách UI/UX (`DesignStyleId`):**
  - `minimal-editorial`, `bento-modern`, `neubrutalism`, `neumorphism`, `claymorphism`, `glassmorphism`, `luxury-serif`, `dark-futuristic`, `aurora-gradient`, `corporate-trust`.
- **10 chế độ Đa Nền (`ThemeId`):**
  - `light-clean`, `dark-obsidian`, `paper-warm`, `soft-clay`, `brutalist-cream`, `cyber-grid`, `glass-aurora`, `mesh-sunset`, `ocean-depth`, `emerald-forest`.
- **Không dùng `transition-colors duration-300`** trên khung gốc đổi nền (`App.tsx`, `LandingPageRenderer.tsx`) vì CSS đổi `background-image` ngay lập tức trong khi `color` chuyển chậm 300ms sẽ gây chớp mất tương phản chữ thoáng qua.

### C. Tối ưu Thanh Xem Trước & Đa thiết bị
- Thanh công cụ đầu trang `StudioPreviewModal` luôn giữ bố cục **1 hàng duy nhất** trên Desktop (3 vùng trái / giữa / phải rõ ràng, không rớt 2 dòng).
- `LandingPageRenderer` nhận prop `viewport: 'desktop' | 'tablet' | 'mobile'` để render đúng lưới 1 cột + menu hamburger hoạt động thật khi người dùng chọn chế độ **Phone**, thay vì chỉ phụ thuộc breakpoint cửa sổ trình duyệt.

### D. Hiệu ứng Chuột, Hover & Click (`InteractiveCursorFX`)
- Chỉ kích hoạt thay thế con trỏ (`html.doto-cursor-active * { cursor: none !important; }`) trên thiết bị có chuột thực (`(pointer: fine) and (hover: hover)`). Trên điện thoại/tablet cảm ứng tự động vô hiệu hóa để không ảnh hưởng thao tác chạm.
- Con trỏ tự đọc thuộc tính `data-cursor-style` và `data-cursor-accent` của phần tử đang rê qua để biến hình khớp với phong cách UI/UX của từng mẫu.

---

## 3. Ngữ cảnh Brief Canva (`CIRCLE M / CM Media`)
- Liên kết nguồn tham chiếu: Canva presentation `CIRCLE` (22 slide).
- Lĩnh vực trọng tâm: **Quảng cáo DOOH (LED outdoor/indoor, LCD TTTM toàn quốc), Roadshow xe buýt 2 tầng, Roadshow xe mui trần, và quảng cáo tại Hàn Quốc (LED, tàu điện ngầm) & Thái Lan (LED, Roadshow xe TukTuk)**.
- Hai tệp khách hàng chính: (1) **FC – Fandom / Idol / Nghệ sĩ** (sinh nhật, comeback, MV, phim, concert, FM, Fancon, check-in) và (2) **Doanh nghiệp / Nhãn hàng / Agency** (8 dạng chiến dịch từ ngắn ngày tối ưu chi phí đến dài ngày phủ sóng).
- Bảng màu nhận diện cốt lõi: Xanh lục bảo đậm (`#056839`), Trắng (`#FFFFFF`), Vàng chanh nổi bật (`#EAFF45`).
- Đã hiện thực hóa thành ngành `dooh-media` với 4 mẫu DoTo tương ứng 4 phong cách khác nhau: `DoToCircle Media` (Bento), `DoToStar LED` (Neubrutalism), `DoToRoadshow` (Glassmorphism) và `DoToOOH Agency` (Enterprise Trust).

---

## 4. Quy ước Build & Triển khai
- Package manager: **pnpm** (lưu ý `pnpm-workspace.yaml` đã khai báo `onlyBuiltDependencies: [esbuild]` để tương thích pnpm v12+).
- Vite `base: './'` để asset hoạt động đồng nhất trên `http://localhost:1420`, Tauri Desktop `../dist`, và GitHub Pages `https://trancaodai1651.github.io/DoToPage/`.
- Triển khai web tự động qua `.github/workflows/deploy-pages.yml` mỗi lần push vào nhánh `main`.
