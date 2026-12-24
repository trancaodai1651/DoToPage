# Bộ nhớ tổng dự án DoToPage

## Sản phẩm và vận hành

- DoToPage là thư viện để khách chọn và xem thử landing page theo ngành, sau đó liên hệ đặt làm. GitHub Pages dùng nhánh `main` và workflow `deploy-pages.yml`. [Trang công khai](https://trancaodai1651.github.io/DoToPage/)
- 71 mẫu đăng ký trong `src/templates/index.ts` thuộc 32 ngành. Bộ chọn có 18 phong cách. Giữ ID và slug ổn định cho bộ sưu tập, liên kết `?mau=<slug>` và tên tệp xuất.
- Web hiển thị bản xem trước, lựa chọn mẫu và luồng liên hệ. Các nút xem, sao chép và lưu HTML xuất hiện trong Tauri Desktop.
- Nền mặc định là Sáng Tối Giản. Đã gỡ tuỳ chọn kính mờ và điều khiển độ mờ, giữ con trỏ hệ thống. Phản hồi nhấp chuột là tùy chọn và mặc định tắt.

## Module mẫu và nội dung

- Một thư mục `src/templates/<slug>/` cho mỗi mẫu. Điểm vào `index.ts` xuất `template` hoặc một module chuẩn. Module có thể cung cấp `HeroVisual`, `linkFields` và `page`. Renderer, helper và ảnh minh họa dùng chung nằm trong `src/templates/shared/`.
- Chọn phong cách mặc định dựa trên tác vụ khách cần thực hiện. Ví dụ nha khoa và gara ưu tiên lịch hẹn, nghỉ dưỡng ưu tiên phòng và trải nghiệm, nhà máy ưu tiên thông số và báo giá. Với dịch vụ tính theo lần, trình xem trước hiển thị giá tham khảo thay vì chu kỳ tháng/năm.
- Bộ ảnh minh họa do ImageGen tạo nằm trong `src/templates/shared/media/`. Tệp HTML xuất có ảnh minh họa nhúng. Số liệu, lời chứng thực và giá trong các mô-đun demo dùng để minh họa mẫu.
- CIRCLE M giữ bố cục hồ sơ, thông tin doanh nghiệp và liên hệ từ nguồn. 17 mẫu DoTo còn lại là trang dài độc lập với các nội dung như chọn màn, roadshow, fan project, ra mắt, tuyến quốc tế và nghiệm thu. `shared/doohSource.ts` giữ URL gốc và hàm tạo liên kết theo trang. [Hồ sơ Canva CIRCLE M](https://www.canva.com/design/DAHU-tgm1r4/2s_H4_zvQmUziSnhXUYWAg/view?utlId=hebc98a3b29)
- Mẫu trang dài Quảng cáo LED & Fandom có `campaign.ts` bên cạnh `index.ts`. File này khai báo bố cục phần đầu, tổng quan, nội dung theo chương, FAQ và brief. Khi thêm mẫu cần có đủ thông tin để khách hình dung toàn bộ chiến dịch. Số liệu thực của CIRCLE M chỉ xuất hiện trong hồ sơ tham chiếu của doanh nghiệp.

## Thumbnail, bộ sưu tập và bản nháp

- Thumbnail là bản thu nhỏ bố cục theo yêu cầu của chủ dự án. Trang mẫu hiển thị hình ảnh. Khối nổi bật luân phiên chín mẫu có ngành và phong cách khác nhau, có điều khiển thủ công và hỗ trợ tùy chọn giảm chuyển động.
- Các bộ sưu tập ưu tiên gồm 18 mẫu LED & Fandom, 2 mẫu hồ sơ cá nhân, 9 mẫu TikTok Shop/Shopee/Affiliate và 12 mẫu Portfolio. Bộ lọc Trang cá nhân cũng hiện mẫu bán hàng và affiliate.
- Mỗi mẫu Showcase khai báo thứ tự phần, CTA và cách trình bày nội dung trong thư mục của mẫu. Các kiểu nội dung hỗ trợ lưới thẻ, hàng có ảnh, bảng so sánh, dòng thời gian và hồ sơ mở rộng. Chọn thứ tự theo tác vụ, như lịch LIVE trước sản phẩm, thông tin brief trước phương án DOOH hoặc quy trình đặt bánh trước mẫu trang trí.
- Mẫu trong nhóm Showcase dùng các biến thể cho trang cá nhân, gian hàng, affiliate, portfolio và chiến dịch. Dữ liệu mẫu ghi rõ là minh họa. Trang không lấy giá, tồn kho hoặc sản phẩm từ tài khoản sàn.
- Thông tin hồ sơ và URL khách nhập được lưu theo mẫu trên thiết bị. Mẫu hỗ trợ URL TikTok Shop/Shopee theo tên miền và liên kết sản phẩm riêng cho từng sàn. Sau khi điền, Tauri dùng dữ liệu này trong bản xuất HTML.

## Liên hệ đặt mẫu

- Link Messenger, Zalo, Telegram và email của DoToPage nằm trong `src/data/contact.ts`. Nội dung mặc định mở đầu “Chào anh, tôi muốn đặt hàng landing page.” Khi khách chọn mẫu, lời nhắn kèm tên, mã và link xem mẫu.
- Telegram và email nhận nội dung qua tham số URL. Messenger và Zalo mở khung liên hệ và có thao tác sao chép để khách dán vào chat.
- Tính năng liên hệ để khách tự gửi từ ứng dụng tương ứng. Khi thay đổi tài khoản công khai, cập nhật cấu hình, kiểm tra lại liên kết và chạy lại quy trình triển khai.

## Bàn giao

Sau mỗi lần hoàn tất công việc dự án, cập nhật và gửi đủ [báo cáo bàn giao](HANDOVER.md), bộ nhớ tổng dự án, [cấu trúc thư mục](DIRECTORY_STRUCTURE.md) và [chức năng từng file](FILE_FUNCTIONS.md).
