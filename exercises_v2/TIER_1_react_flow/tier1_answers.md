# Trả lời câu hỏi
## Bài 1.1 — Component render lần đầu (8 phút)
1. Tại sao component chỉ render 1 lần?
- Vì từ lúc trang web tải xong, giao diện và dữ liệu bên trong component này là cố định, không có bất kỳ yếu tố hay hành động nào kích hoạt làm thay đổi nó.
2. Khi nào nó sẽ render lại?
- Nó chỉ render lại khi và chỉ khi: State (Trạng thái) của chính nó thay đổi, hoặc Props từ component cha truyền vào thay đổi.

## Bài 1.2 — Biến "bình thường" vs useState (12 phút)
1. Chạy BadCounter → nhấn nút → thấy gì?
- Giá trị count trong Console tăng lên: 1, 2, 3...
- Nhưng số hiển thị trên màn hình vẫn là 0.
- UI không cập nhật vì count chỉ là biến bình thường.

2. Chạy GoodCounter → nhấn nút → thấy gì?
- Mỗi lần nhấn nút, số trên màn hình tăng lên: 0 → 1 → 2 → 3...
- UI được cập nhật ngay.
- Vì setCount() làm React re-render component.

3. Mở Console → thấy log "render"几次?
- BadCounter:
    - Log "render" chỉ xuất hiện 1 lần khi component được tải.
    - Nhấn nút không làm render lại.
- GoodCounter:
    - Lần đầu mở trang: render 1 lần.
    - Mỗi lần nhấn nút: render thêm 1 lần.
    - Ví dụ nhấn 3 lần:
    ```
    Render lần 1 (mở trang)
    Render lần 2 (nhấn lần 1)
    Render lần 3 (nhấn lần 2)
    Render lần 4 (nhấn lần 3)
    ```