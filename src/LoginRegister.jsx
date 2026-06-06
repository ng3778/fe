import { useState } from "react";

const API_URL = "https://zc33ll-8080.csb.app";

export default function LoginRegister({ onLoginSuccess }) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!isLoginView && formData.password !== formData.confirm_password) {
      return setMessage("Lỗi: Mật khẩu nhập lại không khớp!");
    }

    const endpoint = isLoginView ? "/admin/login" : "/user";

    try {
      const response = await fetch(API_URL + endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        if (isLoginView) {
          const user = await response.json();
          onLoginSuccess(user);
        } else {
          setMessage("Đăng ký thành công! Vui lòng đăng nhập.");
          setIsLoginView(true);
          setFormData({});
        }
      } else {
        const errText = await response.text();
        setMessage(`Lỗi: ${errText}`);
      }
    } catch (error) {
      setMessage("Không thể kết nối đến server.");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ccc",
      }}
    >
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button
          onClick={() => {
            setIsLoginView(true);
            setMessage("");
          }}
        >
          Đăng Nhập
        </button>
        <button
          onClick={() => {
            setIsLoginView(false);
            setMessage("");
          }}
        >
          Đăng Ký
        </button>
      </div>

      <form
        onSubmit={handleAuth}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        <input
          name="login_name"
          placeholder="Tên đăng nhập (*)"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Mật khẩu (*)"
          onChange={handleChange}
          required
        />

        {!isLoginView && (
          <>
            <input
              name="confirm_password"
              type="password"
              placeholder="Nhập lại mật khẩu (*)"
              onChange={handleChange}
              required
            />
            <input
              name="first_name"
              placeholder="Tên (*)"
              onChange={handleChange}
              required
            />
            <input
              name="last_name"
              placeholder="Họ (*)"
              onChange={handleChange}
              required
            />
            <input
              name="location"
              placeholder="Vị trí"
              onChange={handleChange}
            />
            <input
              name="description"
              placeholder="Mô tả"
              onChange={handleChange}
            />
            <input
              name="occupation"
              placeholder="Nghề nghiệp"
              onChange={handleChange}
            />
          </>
        )}
        <button type="submit" style={{ marginTop: "10px" }}>
          {isLoginView ? "Login" : "Register Me"}
        </button>
      </form>

      {message && (
        <p
          style={{
            color: message.includes("thành công") ? "green" : "red",
            marginTop: "15px",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
