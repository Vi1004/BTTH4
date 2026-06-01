function PriceTag({
  originalPrice,
  salePrice
}) {
  return (
    <div>
      <p>
        Giá gốc:
        <del>{originalPrice}đ</del>
      </p>

      <p>
        Giá khuyến mãi:
        <strong>{salePrice}đ</strong>
      </p>
    </div>
  );
}

export default PriceTag;