import { useState } from "react";

function StringState() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Nhập thông tin</h2>

      <input
        placeholder="Tên"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />
      <br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <p>Tên: {name || "(chưa nhập)"}</p>

      <p>Email: {email || "(chưa nhập)"}</p>

      <p>
        Số ký tự:
        {name.length}/100
      </p>

      <p>
        {email.includes("@")
          ? "✅ Email hợp lệ"
          : "❌ Email chưa hợp lệ"}
      </p>
    </div>
  );
}

export default StringState;