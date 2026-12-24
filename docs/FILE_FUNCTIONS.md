# Chức Năng Chi Tiết Của Từng File — DoToPage

Bảng dưới đây liệt kê nhiệm vụ cụ thể của **từng file** trong kho mã nguồn **DoToPage**.

---

## 1. Cấu hình gốc & CI/CD

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `package.json` | Khai báo tên dự án `dotopage`, phiên bản `2.1.0`, các script (`dev`, `build`, `preview`, `tauri`) và dependencies React 19, Lucide, Tailwind v4, Tauri v2 API/CLI. |
| `pnpm-workspace.yaml` | Cho phép chạy postinstall script của `esbuild` trên `pnpm` v12+ mà không bị lỗi `ERR_PNPM_IGNORED_BUILDS`. |
| `vite.config.ts` | Cấu hình bundler Vite 6 với `base: './'` (tương thích cả GitHub Pages `/DoToPage/` lẫn Tauri `dist`), plugin React + Tailwind CSS v4 và cổng cố định `1420`. |
| `tsconfig.json` | Bật TypeScript chế độ `strict`, kiểm tra biến/tham số thừa (`noUnusedLocals`, `noUnusedParameters`) nhằm giữ mã nguồn sạch tuyệt đối. |
| `index.html` | Vỏ HTML gốc của ứng dụng SPA, khai báo tiêu đề `DoToPage`, favicon `./favicon.svg` và nạp Google Fonts (`Be Vietnam Pro`, `Playfair Display`, `JetBrains Mono`). |
| `public/favicon.svg` | Biểu tượng nhận diện dạng vector SVG hiển thị trên tab trình duyệt. |
| `.gitignore` | Loại bỏ thư mục build tạm (`node_modules`, `dist`, `src-tauri/target`, `src-tauri/gen/schemas`). |
| `.github/workflows/deploy-pages.yml` | Pipeline GitHub Actions tự động cài đặt `pnpm`, chạy `pnpm build` và triển khai `dist/` lên GitHub Pages mỗi khi có commit lên nhánh `main`. |
| `README.md` | Tài liệu giới thiệu chính trên GitHub kèm link bản Web live, hướng dẫn chạy nhanh và liên kết tới bộ tài liệu `docs/`. |

---

## 2. Backend Desktop Rust — Tauri v2 (`src-tauri/`)

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `src-tauri/Cargo.toml` | Khai báo gói Rust `dotopage`, thư viện `dotopage_lib` và các crate `tauri = "2"`, `tauri-plugin-opener = "2"`, `serde`, `serde_json`. |
| `src-tauri/build.rs` | Gọi `tauri_build::build()` sinh mã nhúng tài nguyên và kiểm tra cấu hình trong quá trình biên dịch Rust. |
| `src-tauri/tauri.conf.json` | Cấu hình ứng dụng Desktop `DoToPage` (`com.dotopage.studio`), kích thước cửa sổ mặc định `1440×920`, lệnh `beforeDevCommand`/`beforeBuildCommand`, và đường dẫn icon đóng gói. |
| `src-tauri/capabilities/default.json` | Quy định quyền bảo mật theo mô hình Capability của Tauri v2 cho cửa sổ `main` (`core:default`, `opener:default`). |
| `src-tauri/src/main.rs` | Điểm vào chương trình Desktop (ẩn console Windows ở bản release) và gọi `dotopage_lib::run()`. |
| `src-tauri/src/lib.rs` | Triển khai 5 lệnh native Tauri: `get_runtime_info` (nhận diện Desktop & hệ điều hành), `export_landing_html` (lưu file `.html` vào `Documents/DoToPageExports`), `list_exported_files`, `save_custom_collection` và `load_custom_collection`. |
| `src-tauri/icons/*` | Bộ biểu tượng ứng dụng Desktop chuẩn PNG (`32x32`, `128x128`, `128x128@2x`) và Windows ICO (`icon.ico`). |

---

## 3. Lõi Ứng Dụng & Thư Viện Hỗ Trợ (`src/` & `src/lib/`)

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `src/main.tsx` | Khởi tạo React Root và gắn component `<App />` cùng stylesheet `index.css` vào `#root`. |
| `src/index.css` | Nạp Tailwind CSS v4; định nghĩa 10 lớp nền đa chủ đề (`.theme-bg-*`), lớp bề mặt cho các trường phái UI (`.style-neubrutalism-*`, `.style-neumorphism-*`, `.style-claymorphism-*`, `.style-luxury-*`, `.style-cyber-surface`, `.glass-specular`), quy tắc thay thế con trỏ chuột (`.doto-cursor-active`), hiệu ứng nghiêng 3D + glare (`.doto-tilt-card`), quét sáng nút (`.doto-btn-fx`) và hoạt ảnh nổ hạt khi click. |
| `src/types.ts` | Tập trung toàn bộ kiểu dữ liệu TypeScript cho dự án: `Language`, `ThemeId`, `DesignStyleId`, `IndustryId`, `LayoutVariant`, `DeviceViewport`, `StudioTemplate`, `CustomizerState`, `RuntimeInfo`. |
| `src/App.tsx` | Bộ điều phối chính của DoToPage: quản lý trạng thái ngôn ngữ, nền mặc định `light-clean`, bộ lọc tìm kiếm / tab (`Tất cả`, `LED & Roadshow`, `Nổi bật`, `Đã lưu`) / 10 phong cách UI / 21 ngành nghề, gắn `InteractiveCursorFX`, truyền cờ `allowHtmlExport={runtime.isTauri}` để ẩn HTML trên Web, và thanh điều hướng đáy cho điện thoại. |
| `src/lib/tauriBridge.ts` | Lớp cầu nối đa môi trường: phát hiện chạy trong Tauri v2 hay trình duyệt Web (`isTauriRuntime`), gọi `invoke` của Tauri để lưu file/yêu thích và tự fallback về `localStorage` khi ở chế độ Web. |
| `src/lib/htmlExporter.ts` | Sinh file `.html` độc lập hoàn chỉnh (kèm CSS đúng theo phong cách UI, nền, màu nhấn, ngôn ngữ và `@media` tối ưu Desktop/Tablet/Phone). Chỉ được kích hoạt ở bản Tauri v2 Desktop. |

---

## 4. Dữ Liệu Thư Viện, Ngôn Ngữ & Giao Diện (`src/data/`)

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `src/data/i18n.ts` | Từ điển toàn bộ nhãn giao diện DoToPage cho 4 ngôn ngữ: Tiếng Việt (`vi`), English (`en`), 日本語 (`ja`), 한국어 (`ko`). |
| `src/data/themes.ts` | Cấu hình chi tiết 10 chế độ Đa Nền (màu swatch, lớp nền, lớp bề mặt, màu chữ, nút, style xuất HTML), bắt đầu bằng `light-clean` làm mặc định. |
| `src/data/designStyles.ts` | Danh mục 10 phong cách UI/UX (`Minimalist Swiss`, `Bento Grid`, `Neubrutalism`, `Neumorphism`, `Claymorphism 3D`, `Glassmorphism`, `Luxury Editorial`, `Dark Cyber Tech`, `Aurora Gradient`, `Enterprise Trust`). |
| `src/data/industries.ts` | Danh mục 21 ngành nghề đa dạng (bao gồm ngành `dooh-media` cho Quảng cáo LED & Fandom) cùng tên 4 ngôn ngữ và màu nhận diện. |
| `src/data/studioTemplates.ts` | Gộp và sắp xếp thứ tự hiển thị 28 mẫu `DoTo` trong thư viện chính (ưu tiên nhóm LED/Roadshow theo brief Canva và các phong cách đa dạng lên đầu). |
| `src/data/templatesCanvaDooh.ts` | Chứa 4 mẫu `DoTo` thiết kế riêng theo brief Canva `CIRCLE M / CM Media`: `DoToCircle Media`, `DoToStar LED`, `DoToRoadshow`, `DoToOOH Agency`. |
| `src/data/templatesCore.ts` | Chứa 7 mẫu `DoTo`: `DoToGlass OS`, `DoToPay Glass`, `DoToFlow AI`, `DoToSolis`, `DoToCare Clinic`, `DoToEstates`, `DoToVault Pay`. |
| `src/data/templatesMore.ts` | Chứa 6 mẫu `DoTo`: `DoToAcademy`, `DoToSora Bistro`, `DoToVoyage`, `DoToForma Studio`, `DoToFit Lab`, `DoToLex LLP`. |
| `src/data/templatesExtra1.ts` | Chứa 5 mẫu `DoTo`: `DoToVolt EV`, `DoToCargo Global`, `DoToSolar Grid`, `DoToArena GG`, `DoToPaw Club`, `DoToConf 26` (6 mẫu — tổng nhóm Extra1 là 6 mẫu!). |
| `src/data/templatesExtra2.ts` | Chứa 5 mẫu `DoTo`: `DoToShield Cloud`, `DoToSpa Botanica`, `DoToWave Studio`, `DoToDrop Lab`, `DoToCraft Studio`. |

---

## 5. Thành Phần Giao Diện (`src/components/`)

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `src/components/Navbar.tsx` | Thanh header cố định hiển thị thương hiệu `DoToPage`, badge chế độ chạy, nút bật/tắt `Hiệu ứng chuột`, trình chọn 10 chế độ Đa Nền và trình chọn 4 Ngôn ngữ. |
| `src/components/HeroBanner.tsx` | Khu vực giới thiệu đầu trang với thông số (`28` mẫu, `21` ngành, `10` phong cách, `10` nền), nút mở nhanh gói `LED & Roadshow`, dải chọn nền nhanh và lưới 10 nút chọn phong cách UI có tương tác con trỏ chuột. |
| `src/components/TemplateCard.tsx` | Thẻ hiển thị từng mẫu `DoTo`: render bản thu nhỏ trực quan theo đúng phong cách UI của mẫu đó, hỗ trợ nghiêng 3D + glare spotlight theo vị trí chuột, nút yêu thích, nút `Xem trực tiếp` (và ẩn nút `HTML` khi ở bản Web). |
| `src/components/StudioPreviewModal.tsx` | Trình xem trước toàn màn hình được tối ưu thanh công cụ 1 hàng gọn đẹp: chuyển khung hình Desktop / Tablet (768px) / Phone (390px), đổi nền, đổi ngôn ngữ, mở bảng `Tùy biến UI` (đổi tên thương hiệu, đổi nóng 10 phong cách UI, đổi màu nhấn, tinh chỉnh Glass Blur). Chỉ hiện `Mã HTML` và `Lưu .HTML` khi chạy trên Tauri Desktop. |
| `src/components/InteractiveCursorFX.tsx` | Hệ thống con trỏ chuột tương tác 60fps thay thế con trỏ mặc định trên máy tính: tự động đổi hình dạng/viền/đổ bóng theo 10 phong cách UI/UX khi di chuột qua từng thẻ hoặc trong trình xem trước, kèm hiệu ứng vòng sóng + hạt nổ khi click chuột. |
| `src/components/templates/LandingPageRenderer.tsx` | Engine hiển thị hoàn chỉnh từng Landing Page gồm Sticky Header (có menu hamburger thật trên Phone), Hero, Metrics, Features, Showcase, Pricing đổi Tháng/Năm, Testimonials, FAQ Accordion, CTA và Footer; áp dụng token giao diện thật cho đủ 10 phong cách UI/UX. |
| `src/components/templates/GlassmorphismShowcase.tsx` | Cung cấp các khối Hero tương tác chuyên sâu theo từng loại layout: Bộ chuyển đổi 4 kênh DOOH LED/Bus/Car/Hàn-Thái (`dooh-media`), Bảng điều khiển EV (`ev-showcase`), Vé hội nghị Neubrutalism (`event-ticket`), Trình phát sóng âm Podcast (`media-audio`), Cockpit AI (`glass-spatial`), Thẻ Fintech 3D đa tiền tệ (`glass-fintech`) và Bảng chọn giờ đặt lịch (`healthcare-clinic`). |

---

## 6. Tài Liệu Bàn Giao (`docs/`)

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `docs/HANDOVER.md` | Báo cáo bàn giao công việc chi tiết: những gì đã hoàn thành, tiến độ hiện tại và lộ trình đề xuất tiếp theo. |
| `docs/PROJECT_MEMORY.md` | Bộ nhớ dự án ghi lại các quy chuẩn thiết kế, giới hạn nghiệp vụ (Web vs Tauri Desktop) và bối cảnh brief Canva. |
| `docs/DIRECTORY_STRUCTURE.md` | Cây thư mục tổng thể giúp nắm bắt vị trí tệp tin trong vài giây. |
| `docs/FILE_FUNCTIONS.md` | Bảng giải thích chức năng của từng file (chính là tài liệu này). |
