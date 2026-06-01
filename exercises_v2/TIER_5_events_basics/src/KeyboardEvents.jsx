import { useState } from "react";

function KeyboardEvents() {
  const [lastKey, setLastKey] =
    useState("");

  const [inputValue, setInputValue] =
    useState("");

  function handleInputKeyDown(
    event
  ) {
    setLastKey(event.key);

    if (
      event.key === "Enter" &&
      inputValue.trim() !== ""
    ) {
      alert(
        "Bạn nhập: " + inputValue
      );

      setInputValue("");
    }

    if (event.key === "Escape") {
      setInputValue("");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Keyboard Events</h2>

      <p>
        Phím cuối:
        {lastKey || " Chưa có"}
      </p>

      <input
        value={inputValue}
        onChange={(e) =>
          setInputValue(
            e.target.value
          )
        }
        onKeyDown={
          handleInputKeyDown
        }
        placeholder="Nhập rồi Enter..."
      />

      <p>
        Enter = gửi
      </p>

      <p>
        Escape = xóa
      </p>
    </div>
  );
}

export default KeyboardEvents;