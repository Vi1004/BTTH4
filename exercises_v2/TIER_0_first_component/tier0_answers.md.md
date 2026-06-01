# Trả lời câu hỏi
## Bài 0.1 — Chạy React đầu tiên (5 phút)
1. File .jsx khác gì file .js?
- .js là file JavaScript tiêu chuẩn, chỉ chứa logic (vòng lặp, biến, hàm...). Nếu bạn viết thẻ HTML <p></p> vào đây, JavaScript sẽ báo lỗi cú pháp ngay.
- .jsx (JavaScript XML) là file JavaScript "mở rộng". Nó cho phép bạn viết trực tiếp các thẻ giống y như HTML vào trong code JS.
2. Tại sao phải export default App?
- Trong hệ thống ES Modules của JavaScript, mỗi file là một "hộp kín". Để các file khác (như file main.jsx) có thể lấy và sử dụng Component App, chúng ta bắt buộc phải "xuất" nó ra bằng lệnh export default.
3. Thử xóa export default → chuyện gì xảy ra?
- Ứng dụng sẽ lập tức bị lỗi đen màn hình (Compile Error). File main.jsx sẽ báo lỗi đại loại như: "App is not exported from src/App.jsx". Vì không tìm thấy gốc để render nên toàn bộ ứng dụng sẽ dừng hoạt động.

## Bài 0.2 — JSX là HTML "xịn hơn" (10 phút)
Mặc dù JSX trông rất giống HTML, nhưng bản chất nó vẫn là JavaScript. Do đó, có 3 quy tắc vàng bạn buộc phải nhớ để không bị "sốc" cú pháp:
| Đặc điểm | Trong HTML thuần |	Trong React (JSX) | Lý do |
|----------|------------------|-------------------|-------|
| Class	| class="card" | className="card" | class là từ khóa bị trùng của JavaScript. |
| Label For | for="email" | htmlFor="email" | for là từ khóa trùng với vòng lặp for.
| Đóng thẻ | <img src="..."> (Không cần đóng) | <img src="..." /> (Bắt buộc đóng) | Tất cả các thẻ đơn (img, input, br) đều phải có dấu / ở cuối.
