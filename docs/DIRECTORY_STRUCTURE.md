# Cấu Trúc Thư Mục Dự Án — DoToPage

```text
DoToPage/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml          # GitHub Actions tự động build & deploy lên GitHub Pages
├── docs/                             # Bộ tài liệu bàn giao & quản trị dự án
│   ├── HANDOVER.md                   # Báo cáo bàn giao công việc & Roadmap tiếp theo
│   ├── PROJECT_MEMORY.md             # Bộ nhớ dự án, quy tắc nghiệp vụ & ngữ cảnh Canva
│   ├── DIRECTORY_STRUCTURE.md        # Sơ đồ cấu trúc thư mục toàn dự án
│   └── FILE_FUNCTIONS.md             # Mô tả chi tiết chức năng của từng file
├── public/
│   └── favicon.svg                   # Biểu tượng favicon SVG cho trình duyệt & GitHub Pages
├── src/                              # Mã nguồn Frontend (React 19 + TypeScript + Tailwind v4)
│   ├── components/
│   │   ├── templates/
│   │   │   ├── GlassmorphismShowcase.tsx  # Widget Hero tương tác chuyên biệt (DOOH, EV, Ticket, Audio, Glass, Fintech, Clinic)
│   │   │   └── LandingPageRenderer.tsx    # Engine dựng trang Landing Page hoàn chỉnh hỗ trợ 10 UI Styles & Desktop/Tablet/Phone
│   │   ├── HeroBanner.tsx                 # Banner mở đầu DoToPage, thống kê, chọn nhanh 10 nền & 10 phong cách UI
│   │   ├── InteractiveCursorFX.tsx        # Hệ thống con trỏ chuột tùy biến theo phong cách & hiệu ứng click hạt nổ
│   │   ├── Navbar.tsx                     # Thanh điều hướng cố định (Logo, bật/tắt Hiệu ứng chuột, 10 nền, 4 ngôn ngữ)
│   │   ├── StudioPreviewModal.tsx         # Trình xem trước toàn màn hình (1 hàng gọn, Desktop/Tablet/Phone, Tùy biến UI)
│   │   └── TemplateCard.tsx               # Thẻ hiển thị mẫu DoTo kèm bản thu nhỏ thật, nghiêng 3D & glare bám chuột
│   ├── data/
│   │   ├── designStyles.ts                # Danh mục 10 phong cách UI/UX (tên 4 ngôn ngữ, mô tả, màu nhấn, badge)
│   │   ├── i18n.ts                        # Từ điển đa ngôn ngữ giao diện hệ thống (vi, en, ja, ko)
│   │   ├── industries.ts                  # Danh mục 21 ngành nghề (gồm ngành dooh-media từ brief Canva)
│   │   ├── studioTemplates.ts             # Tổng hợp & sắp xếp thứ tự 28 mẫu Landing Page DoTo
│   │   ├── templatesCanvaDooh.ts          # 4 mẫu DoTo chuyên biệt theo brief Canva (LED, LCD, Roadshow, Fandom, B2B)
│   │   ├── templatesCore.ts               # 7 mẫu DoTo cốt lõi (AI, Fintech, E-Commerce, Healthcare, Real Estate...)
│   │   ├── templatesMore.ts               # 6 mẫu DoTo mở rộng (EdTech, Nhà hàng, Du lịch, Agency, Fitness, Luật)
│   │   ├── templatesExtra1.ts             # 5 mẫu DoTo bổ sung 1 (Xe điện EV, Logistics, Solar, Gaming, Pet Care, Events)
│   │   ├── templatesExtra2.ts             # 5 mẫu DoTo bổ sung 2 (An ninh mạng, Beauty Spa, Podcast, Streetwear, Portfolio)
│   │   └── themes.ts                      # Cấu hình 10 chế độ Đa Nền (mặc định light-clean)
│   ├── lib/
│   │   ├── htmlExporter.ts                # Trình sinh file HTML độc lập đa thiết bị (chỉ gọi trong Tauri Desktop)
│   │   └── tauriBridge.ts                 # Cầu nối an toàn giữa React và Rust Tauri v2 (tự fallback cho Web)
│   ├── App.tsx                            # Component gốc điều phối trạng thái, bộ lọc, yêu thích, con trỏ & Mobile Bottom Bar
│   ├── index.css                          # Tailwind CSS v4, 10 nền, class 10 UI Styles, hiệu ứng cursor/tilt/click/shimmer
│   ├── main.tsx                           # Điểm khởi chạy React DOM
│   └── types.ts                           # Toàn bộ định nghĩa TypeScript (Template, Theme, Style, Industry, Viewport...)
├── src-tauri/                        # Mã nguồn Backend Desktop (Rust + Tauri v2)
│   ├── capabilities/
│   │   └── default.json                   # Khai báo quyền truy cập Capability Security của Tauri v2
│   ├── icons/                             # Bộ icon Desktop (32x32.png, 128x128.png, 128x128@2x.png, icon.ico)
│   ├── src/
│   │   ├── lib.rs                         # Định nghĩa các #[tauri::command] native (xuất HTML, lưu yêu thích, runtime info)
│   │   └── main.rs                        # Điểm khởi chạy tiến trình Windows/macOS/Linux của Tauri v2
│   ├── build.rs                           # Script biên dịch tauri-build
│   ├── Cargo.toml                         # Khai báo Rust crate `dotopage` & phụ thuộc Tauri v2
│   ├── Cargo.lock                         # Khóa phiên bản crate Rust
│   └── tauri.conf.json                    # Cấu hình cửa sổ, bundle, devUrl, frontendDist của DoToPage
├── .gitignore                        # Loại trừ node_modules, dist, src-tauri/target...
├── index.html                        # Trang HTML gốc, tải font Be Vietnam Pro, Playfair Display & JetBrains Mono
├── package.json                      # Metadata dự án `dotopage`, script dev/build/tauri & thư viện npm
├── pnpm-lock.yaml                    # Khóa phiên bản gói Node (pnpm)
├── pnpm-workspace.yaml               # Cấu hình phê duyệt build script cho `esbuild` trên pnpm v12+
├── README.md                         # Tài liệu tổng quan dự án trên GitHub
├── tsconfig.json                     # Cấu hình trình biên dịch TypeScript strict mode
└── vite.config.ts                    # Cấu hình Vite 6 (base './', Tailwind v4 plugin, cổng 1420 chuẩn Tauri)
```
