import { useState } from "react";

function InputEvents() {
  const [text, setText] =
    useState("");

  function handleChange(event) {
    setText(event.target.value);
  }

  const wordCount =
    text.trim() === ""
      ? 0
      : text.trim().split(/\s+/).length;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Input Events</h2>

      <input
        value={text}
        onChange={handleChange}
        placeholder="Nhập gì đó..."
      />

      <p>
        Ký tự: {text.length}
      </p>

      <p>
        Số từ: {wordCount}
      </p>

      <p>
        {text.includes("@")
          ? "✅ Có ký tự @"
          : "❌ Chưa có @"}
      </p>

      <p>
        Preview: {text}
      </p>
    </div>
  );
}

export default InputEvents;