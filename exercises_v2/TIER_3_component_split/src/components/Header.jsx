function Header() {
  return (
    <header
      style={{
        background: "#3498db",
        color: "white",
        padding: "15px"
      }}
    >
      <h1>Cửa hàng điện thoại</h1>

      <nav>
        <a href="#">Trang chủ</a> |
        <a href="#"> Sản phẩm</a> |
        <a href="#"> Liên hệ</a>
      </nav>
    </header>
  );
}

export default Header;