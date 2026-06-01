function TernaryDemo() {
  const isLoggedIn = true;
  const online = true;
  const stock = 0;

  return (
    <div style={{ padding: "20px" }}>
      <h2>
        {isLoggedIn
          ? "Chào mừng bạn!"
          : "Vui lòng đăng nhập"}
      </h2>

      <p>
        Trạng thái:
        {online ? " 🟢 Online" : " 🔴 Offline"}
      </p>

      {isLoggedIn && (
        <ul>
          <li>Trang chủ</li>
          <li>Hồ sơ</li>
          <li>Cài đặt</li>
        </ul>
      )}

      {stock === 0 && (
        <p style={{ color: "red" }}>
          Hết hàng
        </p>
      )}
    </div>
  );
}

export default TernaryDemo;