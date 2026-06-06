import { useState, useRef } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginRegister from "./LoginRegister";
import PhotoList from "./PhotoList";

const API_URL = "https://zc33ll-8080.csb.app";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const fileInputRef = useRef(null);

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/admin/logout`, {
        method: "POST",
        credentials: "include",
      });
      setCurrentUser(null);
    } catch (error) {}
  };

  const handleUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("photo", file);

    try {
      const response = await fetch(`${API_URL}/photos/new`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (response.ok) {
        alert("Upload thành công! Tải lại trang để xem.");
        event.target.value = null;
      } else {
        alert("Upload thất bại.");
      }
    } catch (error) {}
  };

  return (
    <BrowserRouter>
      <div
        style={{
          background: "#f0f0f0",
          padding: "10px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {currentUser ? (
          <>
            <strong>Hi {currentUser.first_name}</strong>
            <div style={{ display: "flex", gap: "15px" }}>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleUpload}
              />
              <button onClick={() => fileInputRef.current.click()}>
                Add Photo
              </button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          </>
        ) : (
          <strong>Please Login</strong>
        )}
      </div>

      <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
        {!currentUser ? (
          <LoginRegister
            onLoginSuccess={(userData) => setCurrentUser(userData)}
          />
        ) : (
          <Routes>
            <Route path="/home" element={<PhotoList />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        )}
      </div>
    </BrowserRouter>
  );
}
