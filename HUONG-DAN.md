# Triển khai Mầm Học trên máy chủ riêng

Gói chạy được với Node.js 24 và ổ đĩa cho phép ghi. Phù hợp cho VPS hoặc hosting hỗ trợ ứng dụng Node dài hạn. Đặt thư mục đã giải nén bên ngoài thư mục web công khai. Ứng dụng tự phục vụ các tệp trong public.

1. Tải ZIP lên máy chủ, giải nén và mở terminal tại thư mục có server.mjs.
2. Chạy `node server.mjs`. Bản đã biên dịch chạy trực tiếp, không cần npm install. Địa chỉ mặc định là http://127.0.0.1:3000.
3. Trỏ tên miền về máy chủ. Dùng reverse proxy HTTPS chuyển tiếp đến cổng 3000, giữ nguyên Host. Ví dụ với Caddy, đặt dòng sau trong Caddyfile (thay tên miền bằng tên miền của bạn).

       hoc.example.com {
           reverse_proxy 127.0.0.1:3000
       }

4. Chạy ứng dụng bằng trình quản lý tiến trình của hosting hoặc systemd, đặt COOKIE_SECURE=1 khi sử dụng HTTPS. PORT, HOST và DATA_DIR có thể cấu hình theo môi trường. Tài khoản chạy ứng dụng cần quyền ghi vào DATA_DIR. Đặt thư mục dữ liệu trên ổ đĩa bền vững.
5. Phụ huynh chọn đăng nhập ở mục hồ sơ rồi đăng ký tên và mật khẩu. Để cấp quyền quản trị sau khi đăng ký tài khoản của bạn, chạy `node server.mjs admin ten_dang_nhap` trong cùng môi trường DATA_DIR. Đăng xuất trong cửa sổ chỉnh sửa hồ sơ.
6. Kiểm tra danh mục bằng bộ lọc Đã duyệt, tạo hồ sơ học sinh, nộp một đề rồi đăng nhập lại để xem lịch sử.

## Nội dung và sao lưu

- public/ chứa giao diện và tài nguyên đã biên dịch. server.mjs cung cấp đăng nhập, lưu hồ sơ, chấm bài và quản trị đề. grading.mjs chứa kho đề cùng logic chấm điểm.
- de-kiem-tra.json là bản xuất đầy đủ có câu hỏi, đáp án, hướng dẫn và trạng thái ban đầu của 1.500 đề. Tệp này dùng để tra cứu hoặc nhập sang hệ thống khác.
- source/ chứa mã nguồn giao diện, ngân hàng, cấu trúc từng đề và các migration. Muốn sửa nội dung, sửa dữ liệu trong source/db hoặc logic trong source/lib rồi cài các gói phát triển theo package-lock trong source và chạy sh build-standalone.sh tại đó. Giữ server.mjs khi cập nhật giao diện.
- data/ được tạo lúc chạy lần đầu. Khi sao lưu hoặc chuyển máy, dừng ứng dụng rồi sao chép toàn bộ thư mục dữ liệu. Bản xuất khởi tạo tài khoản và lịch sử mới. Dữ liệu cá nhân của website đang hoạt động không nằm trong gói.
