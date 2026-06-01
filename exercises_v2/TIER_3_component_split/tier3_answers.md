# Trả lời câu hỏi:
## Tại sao phải chia component?

- Code ngắn gọn hơn.
- Dễ bảo trì.
- Dễ tái sử dụng.
- Dễ làm việc nhóm.

## Props là gì?

Props là dữ liệu được truyền từ component cha xuống component con.

Ví dụ:

<App>
  ↓
<UserCard name="Minh" />

Component con nhận:

function UserCard({ name }) {
  return <h3>{name}</h3>;
}

## Kết luận
- UI lớn được chia thành nhiều component nhỏ.
- Dữ liệu được truyền bằng props.