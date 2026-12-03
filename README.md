# thiep-cuoi-online

Thiệp cưới Ju Won & Trà My. Chạy local bằng `python -m http.server 8000 --bind 127.0.0.1`, mở http://127.0.0.1:8000.

## Nhận xác nhận tham dự vào Google Sheets

Sheet nhận dữ liệu: https://docs.google.com/spreadsheets/d/1Qd5rSELk8aAlZcQSMTqvQ_Lb-9sqOCD2Kr8mLBEKxW8/edit

1. Đăng nhập tài khoản có quyền chỉnh sửa Sheet. Mở **Tiện ích mở rộng → Apps Script** (hoặc tạo dự án mới tại https://script.google.com).
2. Dán toàn bộ nội dung `google-apps-script/Code.gs` vào tệp `Code.gs`, lưu dự án. Chọn hàm `setup` rồi **Run / Chạy** và cấp quyền Google yêu cầu. Hàm tạo tab **RSVP** riêng, không ghi đè các tab khác.
3. Chọn **Deploy / Triển khai → New deployment / Lần triển khai mới → Web app / Ứng dụng web**. Đặt **Execute as / Thực thi bằng: Me / Tôi**, **Who has access / Ai có quyền truy cập: Anyone / Bất kỳ ai** để khách không cần đăng nhập Google. Triển khai và sao chép **Web app URL** kết thúc bằng `/exec`.
4. Điền URL đó vào `window.WEDDING_RSVP_URL` trong `rsvp-config.js`. URL Sheet và URL `/dev` không dùng để nhận form. Nếu tài khoản công ty không cho phép Anyone, cần chủ tài khoản bật quyền này hoặc triển khai bằng tài khoản phù hợp.
5. Tải lại thiệp, gửi một phản hồi thử. Kiểm tra tab **RSVP** xuất hiện một dòng tương ứng. Thử cả tham dự và không tham dự. Khi đã cấu hình, đưa `index.html`, `rsvp-api.js`, `rsvp-config.js` lên cùng website.

Mỗi khách gửi một phản hồi cho cả hai buổi. Cột G ghi số người dự lễ ngày 12/12 tại Hưng Yên, cột H ghi số người dự tiệc ngày 20/12 tại Đà Nẵng. Cột D giữ số người từ form cũ. Khi nâng cấp tab RSVP cũ, chạy lại `setup` để thêm hai tiêu đề, rồi triển khai phiên bản Apps Script mới. Các dòng cũ để trống G/H vì chưa rõ khách dự buổi nào. Trường **5+** giữ nguyên nghĩa “từ 5 người trở lên”; khách không tham dự được ghi **0** người.

Sheet vẫn để riêng tư. Web app chỉ nhận phản hồi và có endpoint GET kiểm tra hoạt động, không cung cấp danh sách khách. Không đặt OAuth token, mật khẩu hoặc khóa tài khoản Google vào JavaScript phía khách.

Form chỉ báo thành công sau khi nhận JSON xác nhận đã ghi dữ liệu. Khi lỗi mạng hoặc quá 30 giây, form giữ nội dung; gửi lại cùng nội dung trên trang hiện tại dùng cùng mã để tránh ghi trùng nếu lần trước đã được lưu. Tải lại trang hoặc sửa nội dung tạo lượt gửi mới. Không có chế độ báo thành công giả bằng `no-cors`.

Khi cập nhật mã Apps Script, dùng **Manage deployments → Edit → New version → Deploy** để URL `/exec` chạy phiên bản mới.

## Kiểm tra logic

Chạy `node --test tests/rsvp.test.cjs`. Bộ kiểm tra dùng dịch vụ Google giả lập, không ghi dữ liệu vào Sheet thật. Vẫn cần một lượt gửi thử từ trình duyệt tới bản Apps Script đã triển khai để kiểm tra quyền và kết nối thực tế.
