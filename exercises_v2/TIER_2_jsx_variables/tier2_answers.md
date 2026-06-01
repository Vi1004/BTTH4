# Trả lời câu hỏi:
## Bài 2.1 — Hiển thị biến đơn giản (8 phút)
1. Hiển thị thông tin cá nhân (tên, tuổi, quê quán)
- Dùng {} để nhúng JavaScript vào JSX.
- Có thể hiển thị biến, tính toán hoặc gọi hàm.
- Ví dụ:
{ten}
{tuoi + 1}
{new Date().getHours()}

2. Hiển thị "Chào buổi sáng/chiều/tối" dựa vào giờ hiện tại
- Dùng toán tử ba ngôi (?) để hiển thị có điều kiện.
- Dùng && để hiện hoặc ẩn phần tử.

3. Tính và hiển thị BMI (cân nặng / chiều cao²)
- Dùng map() để render danh sách.
- Mỗi phần tử cần có key.
- Nên dùng id làm key vì React cần nhận diện phần tử khi cập nhật giao diện.