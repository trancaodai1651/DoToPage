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
│   │   ├── HeroBanner.tsx                 # Giới thiệu, chuyển 9 mẫu nổi bật và mở liên hệ
│   │   ├── ClickFeedback.tsx              # Vòng phản hồi nhấp tùy chọn, giữ con trỏ hệ thống
│   │   ├── OrderDialog.tsx                # Luồng đặt mẫu và mở kênh liên hệ
│   │   ├── Navbar.tsx                     # Thanh điều hướng cố định (Logo, bật/tắt Hiệu ứng chuột, 9 nền, 4 ngôn ngữ)
│   │   ├── StudioPreviewModal.tsx         # Trình xem trước toàn màn hình (1 hàng gọn, Desktop/Tablet/Phone, Tùy biến UI)
│   │   ├── TemplateCard.tsx               # Thẻ thư viện, lưu mẫu và đặt mẫu
│   │   └── TemplateMiniature.tsx          # Thumbnail bố cục dùng cho thư viện và carousel
│   ├── data/
│   │   ├── contact.ts                     # Tài khoản công khai và liên kết đặt mẫu
│   │   ├── localized.ts                   # Hàm tạo dữ liệu cho bốn ngôn ngữ
│   │   ├── designStyles.ts                # Danh mục 18 phong cách UI/UX (tên 4 ngôn ngữ, mô tả, màu nhấn, badge)
│   │   ├── i18n.ts                        # Từ điển đa ngôn ngữ giao diện hệ thống (vi, en, ja, ko)
│   │   ├── industries.ts                  # Danh mục 32 ngành nghề (gồm ngành dooh-media từ brief Canva)
│   │   └── themes.ts                      # Cấu hình 9 chế độ Đa Nền (mặc định light-clean)
│   ├── templates/                        # Các module landing page
│   │   ├── index.ts                      # Registry 71 mẫu và khối nổi bật
│   │   ├── doto-fan-birthday-hub/    # DoToBirthday Project
│   │   │   ├── index.ts
│   │   │   └── campaign.ts
│   │   ├── doto-fan-comeback/    # DoToComeback Edition
│   │   │   ├── index.ts
│   │   │   └── campaign.ts
│   │   ├── doto-bus-roadshow/    # DoToBus Route
│   │   │   ├── index.ts
│   │   │   └── campaign.ts
│   │   ├── doto-convertible-showcase/    # DoToConvertible Studio
│   │   │   ├── index.ts
│   │   │   └── campaign.ts
│   │   ├── doto-aff-desk/index.ts    # DoToDesk Check
│   │   ├── doto-aff-editor/index.ts    # DoToEveryday Edit
│   │   ├── doto-agent-portfolio/index.ts    # DoToProperty Cases
│   │   ├── doto-baker-portfolio/index.ts    # DoToBaker Atelier
│   │   ├── doto-city-led-network/index.ts    # DoToCity LED
│   │   ├── doto-dooh-premiere/index.ts    # DoToPremiere
│   │   ├── doto-fan-checkin/index.ts    # DoToFan Check-in
│   │   ├── doto-live-shop/index.ts    # DoToLive Shop
│   │   ├── doto-maker-shop/index.ts    # DoToMai Canvas
│   │   ├── doto-makeup-portfolio/index.ts    # DoToMakeup Editorial
│   │   ├── doto-mall-lcd/index.ts    # DoToMall LCD
│   │   ├── doto-media-proof/index.ts    # DoToMedia Proof
│   │   ├── doto-overseas-dooh/index.ts    # DoToOverseas Media
│   │   ├── doto-shopee-bundles/index.ts    # DoToShopee Bundles
│   │   ├── doto-teacher-portfolio/index.ts    # DoToTeacher Studio
│   │   ├── doto-woodwork-portfolio/index.ts    # DoToWoodwork Journal
│   │   ├── doto-aff-compare/index.ts    # DoToCompare
│   │   ├── doto-aff-review/index.ts    # DoToReview Links
│   │   ├── doto-arch-work/index.ts    # DoToArch Works
│   │   ├── doto-bio-links/index.ts    # DoToBio Links
│   │   ├── doto-brand-design/index.ts    # DoToBrand Design
│   │   ├── doto-creator-media/index.ts    # DoToCreator Media
│   │   ├── doto-dev-cases/index.ts    # DoToDev Cases
│   │   ├── doto-dooh-stories/index.ts    # DoToDOOH Stories
│   │   ├── doto-fan-night/index.ts    # DoToFan Night
│   │   ├── doto-fan-planner/index.ts    # DoToFan Planner
│   │   ├── doto-led-network/index.ts    # DoToLED Network
│   │   ├── doto-lens-portfolio/index.ts    # DoToLens Portfolio
│   │   ├── doto-shopee-home/index.ts    # DoToShopee Home
│   │   ├── doto-tiktok-picks/index.ts    # DoToTikTok Shop
│   │   ├── doto-video-reel/index.ts    # DoToReel Portfolio
│   │   ├── shared/                       # Renderer, helper và ảnh minh họa dùng chung
│   │   │   ├── CampaignSections.tsx
│   │   │   ├── campaign.css
│   │   │   ├── doohSource.ts
│   │   │   ├── HeroVisualShowcase.tsx
│   │   │   ├── industryTemplate.ts
│   │   │   ├── LandingPageRenderer.tsx
│   │   │   ├── media/
│   │   │   │   ├── catalog.webp
│   │   │   │   ├── creator-portfolio.webp
│   │   │   │   ├── creator-products.webp
│   │   │   │   ├── dooh-expansion.webp
│   │   │   │   ├── fan-roadshow.webp
│   │   │   │   ├── people-expansion.webp
│   │   │   │   ├── places.webp
│   │   │   │   ├── services.webp
│   │   │   │   └── special.webp
│   │   │   ├── photoData.ts
│   │   │   ├── pricing.ts
│   │   │   ├── ShowcasePage.tsx
│   │   │   ├── showcase.css
│   │   │   ├── showcaseDraft.ts
│   │   │   ├── showcaseFields.ts
│   │   │   ├── showcaseLinks.ts
│   │   │   ├── showcaseTemplate.tsx
│   │   │   ├── showcaseTypes.ts
│   │   │   ├── TemplatePhoto.tsx
│   │   │   └── types.ts
│   │   ├── atelier-noir-ecommerce/index.ts    # DoToSolis
│   │   ├── auraglass-spatial-ai/    # DoToWorkspace
│   │   │   ├── HeroVisual.tsx
│   │   │   └── index.ts
│   │   ├── aurelia-real-estate/index.ts    # DoToEstates
│   │   ├── cargopulse-logistics/index.ts    # DoToCargo Global
│   │   ├── doto-circle-led/    # DoToCircle Media
│   │   │   ├── content.ts
│   │   │   ├── index.ts
│   │   │   ├── Landing.tsx
│   │   │   └── styles.css
│   │   ├── doto-coast-resort/index.ts    # DoToCoast Resort
│   │   ├── doto-community-books/index.ts    # DoToCommunity
│   │   ├── doto-garage-service/index.ts    # DoToGarage
│   │   ├── doto-ooh-agency/index.ts    # DoToOOH Agency
│   │   ├── doto-phin-cafe/index.ts    # DoToPhin Café
│   │   ├── doto-precision-manufacturing/index.ts    # DoToPrecision
│   │   ├── doto-roadshow-pro/index.ts    # DoToRoadshow
│   │   ├── doto-smile-dental/index.ts    # DoToSmile Dental
│   │   ├── doto-space-interiors/index.ts    # DoToSpace Interiors
│   │   ├── doto-star-fandom/index.ts    # DoToStar LED
│   │   ├── doto-vow-weddings/index.ts    # DoToVow Wedding
│   │   ├── forma-creative-agency/index.ts    # DoToForma Studio
│   │   ├── heliogrid-solar/index.ts    # DoToSolar Grid
│   │   ├── horizon-travel-expeditions/index.ts    # DoToVoyage
│   │   ├── kinetix-fitness-wellness/index.ts    # DoToFit Lab
│   │   ├── kodo-edtech-academy/index.ts    # DoToAcademy
│   │   ├── lexguard-legal-corporate/index.ts    # DoToLex LLP
│   │   ├── medipulse-healthcare/index.ts    # DoToCare Clinic
│   │   ├── monocraft-portfolio/index.ts    # DoToCraft Studio
│   │   ├── nexusflow-saas-ai/index.ts    # DoToFlow AI
│   │   ├── pawcloud-petcare/index.ts    # DoToPaw Club
│   │   ├── popdrop-streetwear/index.ts    # DoToDrop Lab
│   │   ├── prismglass-wealth/index.ts    # DoToPay
│   │   ├── sentinelzero-cyber/index.ts    # DoToShield Cloud
│   │   ├── sora-artisan-restaurant/index.ts    # DoToSora Bistro
│   │   ├── soundwave-media-creator/    # DoToWave Studio
│   │   │   ├── HeroVisual.tsx
│   │   │   └── index.ts
│   │   ├── synthconf-events/    # DoToConf 26
│   │   │   ├── HeroVisual.tsx
│   │   │   └── index.ts
│   │   ├── valkyrie-gaming-esports/index.ts    # DoToArena GG
│   │   ├── vaultbridge-fintech/index.ts    # DoToVault Pay
│   │   ├── velvet-botanica-spa/index.ts    # DoToSpa Botanica
│   │   └── voltura-ev-motors/    # DoToVolt EV
│   │       ├── HeroVisual.tsx
│   │       └── index.ts
│   ├── lib/
│   │   ├── htmlExporter.ts                # Trình sinh file HTML độc lập đa thiết bị (chỉ gọi trong Tauri Desktop)
│   │   └── tauriBridge.ts                 # Cầu nối an toàn giữa React và Rust Tauri v2 (tự fallback cho Web)
│   ├── App.tsx                            # Component gốc điều phối trạng thái, bộ lọc, yêu thích, phản hồi nhấp & Mobile Bottom Bar
│   ├── index.css                          # Tailwind CSS v4, 9 nền, class 18 UI Styles, hiệu ứng tilt/click/shimmer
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

## Vị trí lấy mẫu

Mỗi mẫu có một thư mục theo `slug` trong [src/templates](../src/templates/). Mở `index.ts` của thư mục đó để lấy nội dung, cấu hình và các phần giao diện riêng mà mẫu khai báo. Các mẫu có cùng bố cục dùng chung renderer trong `src/templates/shared/`.

13 mẫu LED & Fandom đã có cũng có thêm `campaign.ts` trong chính thư mục của mẫu. [Danh mục nội dung chiến dịch](FILE_FUNCTIONS.md#nội-dung-trang-dài-led--fandom)

Để lấy trọn trang dưới dạng một tệp, mở mẫu trong DoToPage Desktop và chọn **Lưu .HTML**. Bản xuất dùng bố cục và mức tương tác mà tính năng xuất HTML của DoToPage hỗ trợ.
