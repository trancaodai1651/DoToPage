# Bộ nhớ tổng dự án DoToPage

## Sản phẩm và vận hành

- DoToPage là thư viện để khách chọn và xem thử landing page theo ngành, sau đó liên hệ đặt làm. GitHub Pages dùng nhánh `main` và workflow `deploy-pages.yml`. [Trang công khai](https://trancaodai1651.github.io/DoToPage/)
- 36 mẫu đăng ký trong `src/templates/index.ts`, thuộc 29 ngành và 16 phong cách. Giữ ID và slug ổn định cho bộ sưu tập, liên kết `?mau=<slug>` và tên tệp xuất.
- Web hiển thị bản xem trước, lựa chọn mẫu và luồng liên hệ. Các nút xem, sao chép và lưu HTML xuất hiện trong Tauri Desktop.
- Nền mặc định là Sáng Tối Giản. Đã gỡ tuỳ chọn kính mờ và điều khiển độ mờ, giữ con trỏ hệ thống. Phản hồi nhấp chuột là tùy chọn và mặc định tắt.

## Module mẫu và nội dung

- Một thư mục `src/templates/<slug>/` cho mỗi mẫu. Điểm vào `index.ts` xuất `template` và có thể xuất `HeroVisual`, `Thumbnail` hoặc `page`. Renderer, helper và ảnh minh họa dùng chung nằm trong `src/templates/shared/`.
- Chọn phong cách mặc định dựa trên tác vụ khách cần thực hiện. Ví dụ nha khoa và gara ưu tiên lịch hẹn, nghỉ dưỡng ưu tiên phòng và trải nghiệm, nhà máy ưu tiên thông số và báo giá. Với dịch vụ tính theo lần, trình xem trước hiển thị giá tham khảo thay vì chu kỳ tháng/năm.
- Bộ ảnh minh họa do ImageGen tạo nằm trong `src/templates/shared/media/`. Tệp HTML xuất có ảnh minh họa nhúng. Số liệu, lời chứng thực và giá trong các mô-đun demo dùng để minh họa mẫu.
- CIRCLE M có layout và thông tin doanh nghiệp riêng từ hồ sơ Canva. Các kênh của CIRCLE M thuộc mẫu tham chiếu. Luồng đặt làm DoToPage sử dụng địa chỉ công khai do chủ dự án cung cấp.

## Liên hệ đặt mẫu

- Link Messenger, Zalo, Telegram và email của DoToPage nằm trong `src/data/contact.ts`. Nội dung mặc định mở đầu “Chào anh, tôi muốn đặt hàng landing page.” Khi khách chọn mẫu, lời nhắn kèm tên, mã và link xem mẫu.
- Telegram và email nhận nội dung qua tham số URL. Messenger và Zalo mở khung liên hệ và có thao tác sao chép để khách dán vào chat.
- Tính năng liên hệ để khách tự gửi từ ứng dụng tương ứng. Khi thay đổi tài khoản công khai, cập nhật cấu hình, kiểm tra lại liên kết và chạy lại quy trình triển khai.

## Bàn giao

Sau mỗi lần hoàn tất công việc dự án, cập nhật và gửi đủ [báo cáo bàn giao](HANDOVER.md), bộ nhớ tổng dự án, [cấu trúc thư mục](DIRECTORY_STRUCTURE.md) và [chức năng từng file](FILE_FUNCTIONS.md).
