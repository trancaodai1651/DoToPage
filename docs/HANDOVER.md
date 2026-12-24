# Bàn giao DoToPage

## Thư viện và luồng đặt mẫu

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
