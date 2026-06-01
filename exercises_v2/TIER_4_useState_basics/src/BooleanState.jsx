import { useState } from "react";

function BooleanState() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [lightOn, setLightOn] =
    useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Boolean State</h2>

      <input
        type={
          showPassword
            ? "text"
            : "password"
        }
        placeholder="Mật khẩu"
      />

      <button
        onClick={() =>
          setShowPassword(!showPassword)
        }
      >
        {showPassword
          ? "Ẩn"
          : "Hiện"}
      </button>

      <hr />

      <button
        onClick={() =>
          setLightOn(!lightOn)
        }
      >
        {lightOn
          ? "💡 Bật"
          : "⚫ Tắt"}
      </button>
    </div>
  );
}

export default BooleanState;