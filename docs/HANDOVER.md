# Bàn giao DoToPage

## Bản cập nhật thumbnail và bộ sưu tập

Đã nâng thư viện lên **51 mẫu, 32 ngành và 18 phong cách**. Mỗi mẫu có thư mục riêng tại [src/templates](../src/templates/). Thumbnail toàn thư viện dùng bản thu nhỏ gồm nhận diện, tiêu đề, mô tả và các mục nổi bật. Khối đầu trang luân phiên chín mẫu khác ngành và phong cách, có nút trước/sau, chọn trực tiếp và dừng tự chuyển.

| Bổ sung | Nội dung |
| --- | --- |
| 4 mẫu LED & Fandom | Danh mục vị trí màn hình, đêm fandom, hồ sơ chiến dịch DOOH và kế hoạch fan project. Toàn nhóm hiện có 8 mẫu. |
| 2 mẫu cá nhân | Hồ sơ kèm mạng xã hội và media kit hợp tác UGC. |
| 4 mẫu bán hàng và affiliate | Gian hàng TikTok Shop, danh mục Shopee, review affiliate và so sánh sản phẩm hai sàn. |
| 5 mẫu portfolio | Nhiếp ảnh, lập trình web, thiết kế thương hiệu, kiến trúc/nội thất và dựng video. |

Mở **Tùy biến UI** trong mẫu để điền tên, tên người dùng, giới thiệu và các URL được mẫu hỗ trợ. Dữ liệu lưu trên thiết bị hiện tại. Các nút mạng xã hội, gian hàng và sản phẩm trở thành đường dẫn khi có URL hợp lệ. Sản phẩm và giá dùng dữ liệu mẫu. Kết nối sàn hoạt động bằng liên kết đi ra ngoài.

Hai bộ ảnh mới gồm 18 khung hình tạo bằng ImageGen, dùng cho sản phẩm, chân dung, portfolio và DOOH. Nguồn tệp tối ưu tại [thư mục ảnh](../src/templates/shared/media/).

<details>
<summary>Prompt tạo hai bộ ảnh mới</summary>

- `creator-products.webp` — Create one precise 3 by 3 contact sheet of original, realistic commercial product photography for Vietnamese TikTok Shop and Shopee storefront demo pages. Divide at exactly 1/3 and 2/3 horizontally and vertically, hard edges, no outlines or gaps, no text, no readable logos, no watermark. Each cell is a full independent horizontal 3:2 frame with a centered product, natural soft daylight. Row 1 left: rechargeable small mint desk fan. Row 1 middle: pastel pink insulated drink tumbler with handle. Row 1 right: cream fabric cable organizer pouch with a USB cable. Row 2 left: clear kitchen spice jars and acacia rack. Row 2 middle: sage stackable storage containers. Row 2 right: compact cream travel organizer bags and folded fabric. Row 3 left: golden amber face serum bottle, unbranded. Row 3 middle: mint reusable weekly desk planner with totally blank paper, pen. Row 3 right: small black adjustable creator phone tripod on a walnut desktop. Premium clean subject separation and natural shadow. Overall landscape 3:2; every cell has the same dimensions.
- `creator-portfolio.webp` — Create one precise 3 by 3 contact sheet of nine realistic original marketing photographs for Vietnam personal, portfolio and fan media landing websites. Divide at exactly 1/3 and 2/3 horizontally and vertically, hard edge, no lines or gaps, no labels, no brand marks, no watermarks. Each cell is a complete independent horizontal 3:2 composition, subjects centered within their own cell. Row 1 left: friendly Vietnamese woman digital creator in her late 20s, short black hair, cream shirt, candid shoulder portrait, terracotta studio. Row 1 middle: friendly Vietnamese man developer in his late 20s, charcoal shirt, daylight near modern office windows, authentic portrait. Row 1 right: Vietnamese woman photographer holding a camera in soft workroom daylight, authentic editorial. Row 2 left: editorial brand mockup of a blank cream cosmetics package, colored paper, and artbook, no lettering. Row 2 middle: cinematic travel photograph Vietnam coastline and green cliffs at blue hour. Row 2 right: bright architect-designed interior with natural wood and a model on a drawing table. Row 3 left: computer desk with large screen showing abstract video editing timeline, no legible text, bokeh. Row 3 middle: outdoor LED screen in a Vietnamese city showing abstract cobalt and lime graphics at twilight, no text. Row 3 right: jubilant concert audience lightsticks from behind, lavender and blue lighting, nobody identifiable. Overall landscape 3:2, equal cell sizes.

</details>

Kiểm thử build, 51 thumbnail và bản xem trước Phone, 204 bản xuất HTML. Đã kiểm tra ảnh nhúng, URL sản phẩm hợp lệ, từ chối URL sai tên miền và xuất hồ sơ sau khi tùy biến. Trên Chrome đã kiểm tra nút chuyển ngành và phong cách, bộ lọc 7 mẫu Portfolio, màn tùy biến thông tin sản phẩm và khung Phone của mẫu TikTok Shop.

## Đợt trước · Thư viện và luồng đặt mẫu

- 36 mẫu trong 36 thư mục, thuộc 29 ngành và 16 phong cách. Đợt này thêm tám ngành gồm nghỉ dưỡng, nội thất, cưới hỏi, nha khoa, bảo dưỡng ô tô, gia công, phi lợi nhuận và cà phê/bánh.
- Đã bỏ phong cách kính mờ, nền tương ứng và điều khiển độ mờ. Các mẫu chuyển sang phong cách phù hợp với mục tiêu, gồm bảng điều khiển sản phẩm cho phần mềm, hình ảnh điện ảnh cho EV và roadshow, đặt lịch cho phòng khám, thông số và báo giá cho B2B.
- Màn hình thư viện ưu tiên tìm mẫu, lọc theo ngành và phong cách, xem trực tiếp, lưu yêu thích và đặt mẫu. Tìm kiếm hỗ trợ tiếng Việt có dấu và không dấu.
- Ảnh minh họa được dùng ở thẻ thư viện và trang xem trước có ảnh. Bố cục trình bày giá cố định, mức tham khảo hoặc cấu phần dịch vụ theo ngành. Các mẫu thương hiệu giả định có ghi chú nội dung minh họa.
- Các nút đặt mẫu mở cùng một hộp liên hệ. Khách giữ nguyên tên, mã và link khi sao chép lời nhắn. Telegram và email điền bản nháp. Messenger và Zalo mở kênh chat và dùng lời nhắn đã sao chép để dán.
- Mở [trang công khai](https://trancaodai1651.github.io/DoToPage/) để xem thư viện. Dùng [danh sách mã nguồn](FILE_FUNCTIONS.md#điểm-vào-từng-mẫu) để lấy từng module. Bản Tauri Desktop vẫn có xuất HTML, gồm ảnh nhúng ở các mẫu có ảnh.

## Đối chiếu website theo ngành

| Nhóm | Website tham khảo | Cách áp dụng trong mẫu |
| --- | --- | --- |
| Khách sạn, nghỉ dưỡng và du lịch | [Vinpearl](https://vinpearl.com/vi), [Aman](https://www.aman.com/) | Tách loại phòng, số khách, giờ nhận phòng và hành động hỏi ngày trống. Dùng ảnh không gian ở phần đầu. |
| Kiến trúc và nội thất | [Nhà Xinh](https://nhaxinh.com/), [Houzz](https://www.houzz.com/) | Phân loại theo loại công trình, diện tích và phạm vi. Cho khách biết cần gửi mặt bằng hoặc ảnh hiện trạng. |
| Cưới hỏi | [White Palace](https://whitepalace.com.vn/), [Zola](https://www.zola.com/) | Làm rõ quy mô khách, địa điểm, hạng mục trang trí và yêu cầu báo ngày. |
| Y tế và nha khoa | [Vinmec](https://www.vinmec.com/vie/), [Nha khoa Kim](https://nhakhoakim.com/dat-lich-hen) | Đưa loại dịch vụ, yêu cầu lịch và bước xác nhận lên trước. Ghi giá mẫu, tránh đưa lời hứa điều trị vào nội dung mới. |
| Ô tô và dịch vụ | [Toyota Việt Nam](https://www.toyota.com.vn/) | Phân biệt xem xe với đặt lịch bảo dưỡng. Đưa model, mốc km, thời lượng, phụ tùng và báo giá vào quy trình gara. |
| Sản xuất và logistics | [GHTK](https://ghtk.vn/), [DHL](https://www.dhl.com/vn-en/home.html), [Protolabs](https://www.protolabs.com/services/cnc-machining/), [Xometry](https://www.xometry.com/capabilities/cnc-machining-service/) | Đưa năng lực, vật liệu, loại lô, thông tin báo giá và kiểm tra giao nhận lên trước nội dung giới thiệu thương hiệu. |
| Phi lợi nhuận | [Saigonchildren](https://www.saigonchildren.com/), [charity: water](https://www.charitywater.org/) | Tách các cách tham gia, nêu hạng mục tài trợ và cách báo cáo tiến độ. Mẫu minh họa có hướng dẫn thay bằng kênh đơn vị thật. |
| Cà phê và thương mại | [Highlands Coffee](https://www.highlandscoffee.com.vn/), [Aesop](https://www.aesop.com/) | Cho khách thấy món hoặc nhóm sản phẩm, mức giá, lựa chọn và cách đặt hàng. |
| SaaS và tài chính | [Getfly](https://getfly.vn/en/features.html), [Linear](https://linear.app/), [Stripe](https://stripe.com/en-my) | Đưa trải nghiệm sản phẩm, chức năng và CTA dùng thử hoặc liên hệ bán hàng lên trước hiệu ứng trang trí. |
| Quảng cáo ngoài trời | [Hồ sơ Canva CIRCLE M](https://www.canva.com/design/DAHU-tgm1r4/2s_H4_zvQmUziSnhXUYWAg/view?utlId=hebc98a3b29) | Giữ bố cục riêng cho hồ sơ gốc. Dùng ảnh minh họa quảng cáo ngoài trời ở các mẫu LED và roadshow khác. |

## Kiểm chứng và triển khai

- `pnpm build` kiểm tra TypeScript và tạo bản dựng `dist/`. Workflow GitHub Actions triển khai Pages sau khi đẩy lên `main`.
- Đã chạy kiểm tra cho 36 module, 29 ngành, 16 phong cách đang sử dụng, 23 mẫu có ảnh, 36 bản dựng xem trước Phone và 144 bản xuất HTML.
- Đã kiểm tra bản build dưới đường dẫn con `/DoToPage/` gồm tìm kiếm không dấu, bộ lọc ngành/phong cách, ảnh hero, đặt mẫu, bốn liên kết có đúng người nhận và lời nhắn, thao tác sao chép, liên kết trực tiếp và khung điện thoại 360 px.
- Vite báo cảnh báo kích thước chunk. Mô-đun xuất HTML tải theo nhu cầu trên Tauri vì có ảnh WebP nhúng.
- Kiểm tra liên kết nhắn tin dựa trên URL được cấu hình và lời nhắn tạo ra từ mẫu. Khả năng mở ứng dụng còn phụ thuộc vào tài khoản, thiết bị và ứng dụng đích. [Telegram deep links](https://core.telegram.org/api/links#public-username-links), [Meta m.me links](https://developers.facebook.com/documentation/business-messaging/messenger-platform/discovery/m-me-links)

## Bộ ảnh minh họa

16 khung hình do ImageGen tạo, lưu trong [src/templates/shared/media](../src/templates/shared/media/). Mỗi tệp WebP có bốn ảnh cảnh mẫu. Không dẫn ảnh từ các trang tham chiếu vào template.

<details>
<summary>Prompt tạo ảnh</summary>

- `places.webp` — Create a single 2 by 2 photo contact sheet for a Vietnamese web design template catalog, four landscape photos perfectly divided at exactly 50% horizontal and 50% vertical, straight hard edges, zero margins, no separators, no text, no logos, no collaged objects across quadrants, each quadrant is a complete independent clean editorial landscape photograph. TOP LEFT: boutique resort beside a tropical coastal pool at golden hour, modern timber cabanas and sea. TOP RIGHT: architect-designed modern Vietnamese townhouse interior with timber shelving, limestone and a broad sunny window. BOTTOM LEFT: elegant indoor wedding long table with ivory flowers and slender candles in natural daylight, tasteful. BOTTOM RIGHT: Vietnamese specialty coffee and breakfast in a warm urban café, iced phin coffee and a light brunch plate. Premium authentic commercial interior and lifestyle photography. Overall landscape 3:2. Place main subjects near the center of their own panel.
- `services.webp` — Create one 2x2 landscape photo contact sheet for website templates, strictly divided at the exact horizontal and vertical midlines with no borders/margins/text/logos. Each quadrant is an independent editorial commercial photograph, keep subjects centered inside their own quadrant and never cross edges. TOP LEFT: bright Vietnamese modern dental clinic chair and equipment with luminous white and desaturated mint interior, no patient. TOP RIGHT: small contemporary auto service garage in Vietnam, silver crossover being inspected, friendly technician uniform, candid professional scene. BOTTOM LEFT: modern industrial parts fabrication shop with clean CNC workstations and unbranded metal components, safe believable lighting. BOTTOM RIGHT: nonprofit community education volunteers at a small Vietnamese community library organizing books in an inviting daylight-filled room, warm and candid. Overall 3:2 landscape.
- `catalog.webp` — Generate a single 2 by 2 editorial photography contact sheet. Hard boundary at 50% horizontally and vertically. No gutters, rounded corners, typography, text, or logos. Each quadrant independently usable as a full 3:2 website hero photo. TOP LEFT: Vietnamese logistics distribution center, long view through clean warehouse shelving and packing station, warm-blue industrial light. TOP RIGHT: online retail product photo of modern earth-tone personal care products and amber bottles arranged on stone backdrop, clearly unbranded, beautiful daylight. BOTTOM LEFT: professional training classroom in Vietnam, a small group of adult students learning together with laptops, friendly daylight. BOTTOM RIGHT: evening outdoor digital billboard and double decker roadshow bus at a bright Vietnamese downtown intersection, screen with abstract purple graphics, no legible text or trademarks. Show each main subject centered within its respective quadrant, high-end natural editorial photography. Overall landscape 3:2.
- `special.webp` — Generate one 2 by 2 landscape contact sheet for an original website template library. At exactly the 50% width and 50% height boundaries put hard rectangular joins with no gutters, margins or borders. Four separate full-bleed realistic photographs, centered subjects in each quadrant, no text or logos. TOP LEFT: premium unbranded electric crossover in deep moss green on a winding coast road at dawn, automotive editorial photo. TOP RIGHT: contemporary strength training gym with dark rubber floor, warm practical lights, trainer helping an adult with a dumbbell in mid-ground, athlete fully dressed, editorial fitness. BOTTOM LEFT: an intimate podcast production studio, black metal microphones in sharp focus on warm walnut table, softly lit colorful acoustic panels behind, no people. BOTTOM RIGHT: fashion e-commerce header photo of two adult Vietnamese models wearing minimalist contemporary sand and charcoal streetwear in soft natural daylight against concrete architectural backdrop, authentic textile. Overall landscape 3:2.

</details>
