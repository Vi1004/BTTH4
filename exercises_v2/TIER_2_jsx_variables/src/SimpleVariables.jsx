function SimpleVariables() {
  const ten = "Lê Yến Vi";
  const tuoi = 20;
  const queQuan = "Hà Nội";

  const canNang = 40;
  const chieuCao = 1.55;
  const bmi = (canNang / (chieuCao * chieuCao)).toFixed(2);

  const gio = new Date().getHours();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Xin chào {ten}!</h1>

      <p>Tuổi: {tuoi}</p>

      <p>Quê quán: {queQuan}</p>

      <p>
        {gio < 12
          ? "Chào buổi sáng"
          : gio < 18
          ? "Chào buổi chiều"
          : "Chào buổi tối"}
      </p>

      <p>BMI: {bmi}</p>
    </div>
  );
}

export default SimpleVariables;