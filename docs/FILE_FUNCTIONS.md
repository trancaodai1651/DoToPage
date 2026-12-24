# Chức Năng Chi Tiết Của Từng File — DoToPage

Bảng dưới đây liệt kê nhiệm vụ cụ thể của **từng file** trong kho mã nguồn **DoToPage**.

---

## 1. Cấu hình gốc & CI/CD

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `pnpm-lock.yaml` | Khóa phiên bản và thông tin phụ thuộc đã cài bằng pnpm. |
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
| `src/index.css` | Nạp Tailwind CSS v4; định nghĩa 10 lớp nền đa chủ đề (`.theme-bg-*`), lớp bề mặt cho các trường phái UI (`.style-neubrutalism-*`, `.style-neumorphism-*`, `.style-claymorphism-*`, `.style-luxury-*`, `.style-cyber-surface`, `.glass-specular`), hiệu ứng nghiêng 3D + glare (`.doto-tilt-card`), quét sáng nút (`.doto-btn-fx`) và vòng phản hồi khi nhấp. |
| `src/types.ts` | Tập trung toàn bộ kiểu dữ liệu TypeScript cho dự án: `Language`, `ThemeId`, `DesignStyleId`, `IndustryId`, `LayoutVariant`, `DeviceViewport`, `StudioTemplate`, `CustomizerState`, `RuntimeInfo`. |
| `src/App.tsx` | Bộ điều phối chính của DoToPage: quản lý trạng thái ngôn ngữ, nền mặc định `light-clean`, tìm kiếm có hoặc không dấu, liên kết `?mau=<slug>` / tab (`Tất cả`, `LED & Roadshow`, `Nổi bật`, `Đã lưu`) / 18 phong cách UI / 32 ngành nghề, gắn `ClickFeedback` nếu người dùng bật, truyền cờ `allowHtmlExport={runtime.isTauri}` để ẩn HTML trên Web, và thanh điều hướng đáy cho điện thoại. |
| `src/lib/tauriBridge.ts` | Lớp cầu nối đa môi trường: phát hiện chạy trong Tauri v2 hay trình duyệt Web (`isTauriRuntime`), gọi `invoke` của Tauri để lưu file/yêu thích và tự fallback về `localStorage` khi ở chế độ Web. |
| `src/lib/htmlExporter.ts` | Sinh file `.html` độc lập hoàn chỉnh (kèm CSS đúng theo phong cách UI, nền, màu nhấn, ngôn ngữ và `@media` tối ưu Desktop/Tablet/Phone). Chỉ được kích hoạt ở bản Tauri v2 Desktop. |

---

## 4. Ngôn Ngữ, Ngành Nghề & Giao Diện (`src/data/`)

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `src/data/contact.ts` | Cấu hình kênh liên hệ công khai và tạo URL bản nháp có mã mẫu. |
| `src/data/localized.ts` | Tạo đối tượng văn bản theo bốn ngôn ngữ. |
| `src/data/i18n.ts` | Từ điển toàn bộ nhãn giao diện DoToPage cho 4 ngôn ngữ: Tiếng Việt (`vi`), English (`en`), 日本語 (`ja`), 한국어 (`ko`). |
| `src/data/themes.ts` | Cấu hình chi tiết 9 chế độ Đa Nền (màu swatch, lớp nền, lớp bề mặt, màu chữ, nút, style xuất HTML), bắt đầu bằng `light-clean` làm mặc định. |
| `src/data/designStyles.ts` | Danh mục 18 phong cách UI/UX, gồm các phong cách theo tác vụ như đặt lịch dịch vụ, giới thiệu dự án, danh mục sản phẩm, lưu trú, cộng đồng, báo giá B2B và hình ảnh điện ảnh. |
| `src/data/industries.ts` | Danh mục 32 ngành nghề đa dạng (bao gồm ngành `dooh-media` cho Quảng cáo LED & Fandom) cùng tên 4 ngôn ngữ và màu nhận diện. |

---

## 5. Thành Phần Giao Diện (`src/components/`)

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `src/components/OrderDialog.tsx` | Gắn mã và liên kết của mẫu vào lời nhắn, mở Messenger, Zalo, Telegram hoặc email, kèm thao tác sao chép. |
| `src/components/Navbar.tsx` | Thanh header cố định hiển thị thương hiệu `DoToPage`, badge chế độ chạy, nút bật/tắt `Hiệu ứng khi nhấp`, trình chọn 9 chế độ Đa Nền và trình chọn 4 Ngôn ngữ. |
| `src/components/HeroBanner.tsx` | Giới thiệu thư viện và điều khiển carousel mẫu theo ngành, phong cách. |
| `src/components/TemplateCard.tsx` | Thẻ thư viện với thumbnail, lưu yêu thích, xem trực tiếp và đặt mẫu. |
| `src/components/TemplateMiniature.tsx` | Dựng bản thu nhỏ từ tên, headline, tóm tắt và các mục nổi bật của mẫu. |
| `src/components/StudioPreviewModal.tsx` | Trình xem trước toàn màn hình được tối ưu thanh công cụ 1 hàng gọn đẹp: chuyển khung hình Desktop / Tablet (768px) / Phone (390px), đổi nền, đổi ngôn ngữ, mở bảng `Tùy biến UI` (đổi tên thương hiệu, đổi nóng 18 phong cách UI, đổi màu nhấn, nhập hồ sơ và liên kết cho mẫu hỗ trợ, mở liên hệ cho mẫu đang xem). Chỉ hiện `Mã HTML` và `Lưu .HTML` khi chạy trên Tauri Desktop. |
| `src/components/ClickFeedback.tsx` | Hiển thị một vòng phản hồi ngắn khi nhấp nút hoặc liên kết bằng chuột nếu tùy chọn được bật. |

---

## 6. Module Mẫu Landing Page (`src/templates/`)

| Tệp | Chức năng |
| :--- | :--- |
| `src/templates/index.ts` | Đăng ký 71 module, tra cứu module theo ID và sắp xếp chín mẫu nổi bật. |
| `src/templates/shared/CampaignSections.tsx` | Dựng chương nội dung, câu hỏi thường gặp và brief, kèm nút đặt mẫu ở chế độ xem trước có luồng liên hệ. |
| `src/templates/shared/campaign.css` | Bố cục đầu trang, hình ảnh, trình bày chương, cấu trúc hiển thị đáp ứng và định dạng bản HTML độc lập của chiến dịch. |
| `src/templates/shared/media/fan-roadshow.webp` | Chín ảnh minh họa fan project, hai loại xe roadshow, điểm dừng và màn LCD. |
| `src/templates/shared/doohSource.ts` | Giữ URL hồ sơ Canva CIRCLE M, tạo liên kết theo trang và thông báo chung về vị trí, lịch minh họa. |
| `src/templates/shared/industryTemplate.ts` | Tạo cấu hình mẫu từ dữ liệu ngành, lựa chọn, hạng mục dịch vụ và câu hỏi thường gặp. |
| `src/templates/shared/photoData.ts` | Ánh xạ mã ảnh đến tệp, vị trí và mô tả bản địa hóa. |
| `src/templates/shared/TemplatePhoto.tsx` | Hiển thị một ảnh trong bộ ảnh ghép WebP ở hero và các mục nội dung. Có thể nhận nguồn ảnh nhúng từ trình xuất HTML. |
| `src/templates/shared/pricing.ts` | Bật chọn kỳ hạn chỉ cho các ngành có gói thuê bao trong bản demo. |
| `src/templates/shared/media/places.webp` | Ảnh nghỉ dưỡng, nội thất, tiệc cưới và quán cà phê. |
| `src/templates/shared/media/services.webp` | Ảnh nha khoa, gara, nhà xưởng và tủ sách cộng đồng. |
| `src/templates/shared/media/catalog.webp` | Ảnh kho hàng, sản phẩm chăm sóc cá nhân, lớp học và DOOH. |
| `src/templates/shared/media/special.webp` | Ảnh xe điện, phòng tập, phòng thu và thời trang. |
| `src/templates/shared/ShowcasePage.tsx` | Sắp xếp phần trang theo từng mẫu. Dựng bảng, dòng thời gian, hàng có ảnh và hồ sơ mở rộng. Hiển thị trường sản phẩm, thông báo affiliate và liên kết tham khảo theo cấu hình. |
| `src/templates/shared/showcase.css` | Bố cục và kiểu hiển thị cho các biến thể Showcase, dùng trong HTML xuất độc lập. |
| `src/templates/shared/showcaseTemplate.tsx` | Ghép nội dung từng mẫu thành module, liên kết component và ánh xạ trường nhập liên kết. |
| `src/templates/shared/showcaseTypes.ts` | Định nghĩa bố cục, nội dung, mục sản phẩm và bước triển khai của Showcase. |
| `src/templates/shared/showcaseFields.ts` | Khai báo trường mạng xã hội, gian hàng và liên kết từng sản phẩm. |
| `src/templates/shared/showcaseLinks.ts` | Kiểm tra URL HTTPS, địa chỉ email và tên miền TikTok Shop hoặc Shopee trước khi tạo liên kết. |
| `src/templates/shared/showcaseDraft.ts` | Đọc, lưu và đặt lại bản nháp theo mã mẫu trên thiết bị. |
| `src/templates/shared/media/creator-portfolio.webp` | Chín ảnh minh họa chân dung, dự án và sự kiện LED/Fandom. |
| `src/templates/shared/media/creator-products.webp` | Chín ảnh minh họa sản phẩm cho mẫu TikTok Shop, Shopee và affiliate. |
| `src/templates/shared/media/dooh-expansion.webp` | Chín ảnh minh họa màn LED/LCD, xe roadshow, fandom và nghiệm thu. |
| `src/templates/shared/media/people-expansion.webp` | Chín ảnh minh họa chủ shop, phụ kiện, môi giới, makeup, thợ mộc, giảng viên và thợ bánh. |
| `src/templates/shared/types.ts` | Quy định dữ liệu đầu vào cho renderer và các phần tùy chọn của module gồm trang riêng, hình thu nhỏ và hero tương tác. |
| `src/templates/shared/LandingPageRenderer.tsx` | Hiển thị trang riêng của module nếu có. Với mẫu dùng bố cục chung, dựng navbar, hero, nội dung, giá, FAQ, CTA và footer theo cấu hình. |
| `src/templates/shared/HeroVisualShowcase.tsx` | Cung cấp hero dùng chung cho nhóm DOOH, tài chính và chăm sóc sức khỏe, cùng hero mặc định dựa trên dữ liệu từng mẫu. |

### Điểm vào từng mẫu

Mỗi `index.ts` khai báo nội dung bốn ngôn ngữ của mẫu cùng ID, chủ đề, màu nhấn và bố cục. Những mẫu có giao diện riêng xuất thêm thành phần đó từ cùng điểm vào.

| Tệp | Mẫu |
| :--- | :--- |
| `src/templates/atelier-noir-ecommerce/index.ts` | DoToSolis |
| `src/templates/auraglass-spatial-ai/index.ts` | DoToWorkspace |
| `src/templates/aurelia-real-estate/index.ts` | DoToEstates |
| `src/templates/cargopulse-logistics/index.ts` | DoToCargo Global |
| `src/templates/doto-fan-birthday-hub/index.ts` | DoToBirthday Project. Cùng lên đèn cho ngày sinh nhật. |
| `src/templates/doto-fan-comeback/index.ts` | DoToComeback Edition. Từ đếm ngược đến khung hình đầu tiên. |
| `src/templates/doto-bus-roadshow/index.ts` | DoToBus Route. Xe buýt hai tầng qua từng điểm chạm. |
| `src/templates/doto-convertible-showcase/index.ts` | DoToConvertible Studio. Chiếc xe trở thành khung hình ra mắt. |
| `src/templates/doto-aff-desk/index.ts` | DoToDesk Check. Bảng kiểm theo sản phẩm. |
| `src/templates/doto-aff-editor/index.ts` | DoToEveryday Edit. Danh sách theo người nhận. |
| `src/templates/doto-agent-portfolio/index.ts` | DoToProperty Cases. Vì sao mỗi căn được chọn. |
| `src/templates/doto-baker-portfolio/index.ts` | DoToBaker Atelier. Mẫu bánh đặt riêng. |
| `src/templates/doto-city-led-network/index.ts` | DoToCity LED. Bản phân bổ theo thành phố. |
| `src/templates/doto-dooh-premiere/index.ts` | DoToPremiere. Ba mốc của chiến dịch ra mắt. |
| `src/templates/doto-fan-checkin/index.ts` | DoToFan Check-in. Hai kiểu ảnh cho album. |
| `src/templates/doto-live-shop/index.ts` | DoToLive Shop. Sản phẩm ghim trong phiên live. |
| `src/templates/doto-maker-shop/index.ts` | DoToMai Canvas. Mẻ mới trong xưởng. |
| `src/templates/doto-makeup-portfolio/index.ts` | DoToMakeup Editorial. Lookbook theo bối cảnh. |
| `src/templates/doto-mall-lcd/index.ts` | DoToMall LCD. Danh mục vị trí trong trung tâm. |
| `src/templates/doto-media-proof/index.ts` | DoToMedia Proof. Sổ bàn giao tư liệu mẫu. |
| `src/templates/doto-overseas-dooh/index.ts` | DoToOverseas Media. So sánh theo thị trường. |
| `src/templates/doto-shopee-bundles/index.ts` | DoToShopee Bundles. Ba bộ theo mục đích sử dụng. |
| `src/templates/doto-teacher-portfolio/index.ts` | DoToTeacher Studio. Chương trình và bài tập mẫu. |
| `src/templates/doto-woodwork-portfolio/index.ts` | DoToWoodwork Journal. Hồ sơ từ xưởng. |
| `src/templates/doto-aff-compare/index.ts` | DoToCompare |
| `src/templates/doto-aff-review/index.ts` | DoToReview Links |
| `src/templates/doto-arch-work/index.ts` | DoToArch Works |
| `src/templates/doto-bio-links/index.ts` | DoToBio Links |
| `src/templates/doto-brand-design/index.ts` | DoToBrand Design |
| `src/templates/doto-circle-led/index.ts` | DoToCircle Media |
| `src/templates/doto-coast-resort/index.ts` | DoToCoast Resort |
| `src/templates/doto-community-books/index.ts` | DoToCommunity |
| `src/templates/doto-creator-media/index.ts` | DoToCreator Media |
| `src/templates/doto-dev-cases/index.ts` | DoToDev Cases |
| `src/templates/doto-dooh-stories/index.ts` | DoToDOOH Stories |
| `src/templates/doto-fan-night/index.ts` | DoToFan Night |
| `src/templates/doto-fan-planner/index.ts` | DoToFan Planner |
| `src/templates/doto-garage-service/index.ts` | DoToGarage |
| `src/templates/doto-led-network/index.ts` | DoToLED Network |
| `src/templates/doto-lens-portfolio/index.ts` | DoToLens Portfolio |
| `src/templates/doto-ooh-agency/index.ts` | DoToOOH Agency |
| `src/templates/doto-phin-cafe/index.ts` | DoToPhin Café |
| `src/templates/doto-precision-manufacturing/index.ts` | DoToPrecision |
| `src/templates/doto-roadshow-pro/index.ts` | DoToRoadshow |
| `src/templates/doto-shopee-home/index.ts` | DoToShopee Home |
| `src/templates/doto-smile-dental/index.ts` | DoToSmile Dental |
| `src/templates/doto-space-interiors/index.ts` | DoToSpace Interiors |
| `src/templates/doto-star-fandom/index.ts` | DoToStar LED |
| `src/templates/doto-tiktok-picks/index.ts` | DoToTikTok Shop |
| `src/templates/doto-video-reel/index.ts` | DoToReel Portfolio |
| `src/templates/doto-vow-weddings/index.ts` | DoToVow Wedding |
| `src/templates/forma-creative-agency/index.ts` | DoToForma Studio |
| `src/templates/heliogrid-solar/index.ts` | DoToSolar Grid |
| `src/templates/horizon-travel-expeditions/index.ts` | DoToVoyage |
| `src/templates/kinetix-fitness-wellness/index.ts` | DoToFit Lab |
| `src/templates/kodo-edtech-academy/index.ts` | DoToAcademy |
| `src/templates/lexguard-legal-corporate/index.ts` | DoToLex LLP |
| `src/templates/medipulse-healthcare/index.ts` | DoToCare Clinic |
| `src/templates/monocraft-portfolio/index.ts` | DoToCraft Studio |
| `src/templates/nexusflow-saas-ai/index.ts` | DoToFlow AI |
| `src/templates/pawcloud-petcare/index.ts` | DoToPaw Club |
| `src/templates/popdrop-streetwear/index.ts` | DoToDrop Lab |
| `src/templates/prismglass-wealth/index.ts` | DoToPay |
| `src/templates/sentinelzero-cyber/index.ts` | DoToShield Cloud |
| `src/templates/sora-artisan-restaurant/index.ts` | DoToSora Bistro |
| `src/templates/soundwave-media-creator/index.ts` | DoToWave Studio |
| `src/templates/synthconf-events/index.ts` | DoToConf 26 |
| `src/templates/valkyrie-gaming-esports/index.ts` | DoToArena GG |
| `src/templates/vaultbridge-fintech/index.ts` | DoToVault Pay |
| `src/templates/velvet-botanica-spa/index.ts` | DoToSpa Botanica |
| `src/templates/voltura-ev-motors/index.ts` | DoToVolt EV |

### Tệp giao diện riêng

| Tệp | Chức năng |
| :--- | :--- |
| `src/templates/doto-circle-led/content.ts` | Định nghĩa dịch vụ, chiến dịch, dự án, checklist tư vấn và nhãn bản địa hóa của CIRCLE M. |
| `src/templates/doto-circle-led/Landing.tsx` | Dựng trang hồ sơ CIRCLE M và điều hướng trong trang ở chế độ xem trước. Trình xuất HTML dùng cùng component. |
| `src/templates/doto-circle-led/styles.css` | Định dạng màu sắc, bố cục đáp ứng và biến thể kiểu của CIRCLE M, dùng cho cả xem trước và HTML xuất ra. |
| `src/templates/auraglass-spatial-ai/HeroVisual.tsx` | Dựng bảng điều khiển AI của DoToWorkspace. |
| `src/templates/soundwave-media-creator/HeroVisual.tsx` | Dựng hero dạng trình phát podcast và các nút mô phỏng của DoToWave Studio. |
| `src/templates/synthconf-events/HeroVisual.tsx` | Dựng vé hội nghị minh họa cho DoToConf 26. |
| `src/templates/voltura-ev-motors/HeroVisual.tsx` | Dựng bảng điều khiển DoToVolt EV và chuyển chế độ lái mô phỏng. |

---

## 7. Tài Liệu Bàn Giao (`docs/`)

| Đường dẫn File | Chức năng chính |
| :--- | :--- |
| `docs/HANDOVER.md` | Báo cáo bàn giao công việc chi tiết: những gì đã hoàn thành, tiến độ hiện tại và lộ trình đề xuất tiếp theo. |
| `docs/PROJECT_MEMORY.md` | Bộ nhớ dự án ghi lại các quy chuẩn thiết kế, giới hạn nghiệp vụ (Web vs Tauri Desktop) và bối cảnh brief Canva. |
| `docs/DIRECTORY_STRUCTURE.md` | Cây thư mục tổng thể giúp nắm bắt vị trí tệp tin trong vài giây. |
| `docs/FILE_FUNCTIONS.md` | Bảng giải thích chức năng của từng file (chính là tài liệu này). |

### Nội dung trang dài LED & Fandom

| Tệp | Chức năng |
| --- | --- |
| `src/templates/doto-fan-birthday-hub/campaign.ts` | Nội dung trang dài cho `doto-fan-birthday-hub`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-fan-comeback/campaign.ts` | Nội dung trang dài cho `doto-fan-comeback`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-bus-roadshow/campaign.ts` | Nội dung trang dài cho `doto-bus-roadshow`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-convertible-showcase/campaign.ts` | Nội dung trang dài cho `doto-convertible-showcase`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-star-fandom/campaign.ts` | Nội dung trang dài cho `doto-star-fandom`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-roadshow-pro/campaign.ts` | Nội dung trang dài cho `doto-roadshow-pro`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-fan-planner/campaign.ts` | Nội dung trang dài cho `doto-fan-planner`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-fan-night/campaign.ts` | Nội dung trang dài cho `doto-fan-night`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-fan-checkin/campaign.ts` | Nội dung trang dài cho `doto-fan-checkin`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-mall-lcd/campaign.ts` | Nội dung trang dài cho `doto-mall-lcd`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-overseas-dooh/campaign.ts` | Nội dung trang dài cho `doto-overseas-dooh`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-dooh-premiere/campaign.ts` | Nội dung trang dài cho `doto-dooh-premiere`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-media-proof/campaign.ts` | Nội dung trang dài cho `doto-media-proof`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-led-network/campaign.ts` | Nội dung trang dài cho `doto-led-network`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-city-led-network/campaign.ts` | Nội dung trang dài cho `doto-city-led-network`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-dooh-stories/campaign.ts` | Nội dung trang dài cho `doto-dooh-stories`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
| `src/templates/doto-ooh-agency/campaign.ts` | Nội dung trang dài cho `doto-ooh-agency`, gồm tổng quan, các phần chuyên sâu, FAQ và brief. |
