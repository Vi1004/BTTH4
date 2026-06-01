import { useState } from "react";

function FormEvents() {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      message: ""
    });

  const [submitted, setSubmitted] =
    useState(false);

  function handleChange(event) {
    const { name, value } =
      event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.email.includes("@")
    ) {
      alert(
        "Email phải chứa @"
      );
      return;
    }

    setSubmitted(true);
  }

  function handleReset() {
    setFormData({
      name: "",
      email: "",
      message: ""
    });

    setSubmitted(false);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Form Events</h2>

      {!submitted ? (
        <form
          onSubmit={
            handleSubmit
          }
        >
          <input
            name="name"
            placeholder="Tên"
            value={
              formData.name
            }
            onChange={
              handleChange
            }
          />

          <br />
          <br />

          <input
            name="email"
            placeholder="Email"
            value={
              formData.email
            }
            onChange={
              handleChange
            }
          />

          <br />
          <br />

          <textarea
            name="message"
            placeholder="Tin nhắn"
            value={
              formData.message
            }
            onChange={
              handleChange
            }
          />

          <br />
          <br />

          <button type="submit">
            Gửi
          </button>

          <button
            type="button"
            onClick={
              handleReset
            }
          >
            Xóa
          </button>
        </form>
      ) : (
        <>
          <h3>
            ✅ Gửi thành công
          </h3>

          <p>
            Tên:
            {formData.name}
          </p>

          <p>
            Email:
            {formData.email}
          </p>

          <p>
            Tin nhắn:
            {formData.message}
          </p>

          <button
            onClick={
              handleReset
            }
          >
            Gửi lại
          </button>
        </>
      )}
    </div>
  );
}

export default FormEvents;