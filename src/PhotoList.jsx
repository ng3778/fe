import { useState, useEffect } from "react";

const API_URL = "https://zc33ll-8080.csb.app";

export default function PhotoList() {
  const [photos, setPhotos] = useState([]);
  const [commentText, setCommentText] = useState({});

  const fetchPhotos = async () => {
    try {
      const response = await fetch(`${API_URL}/photos`, {
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        setPhotos(data);
      }
    } catch (error) {}
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleAddComment = async (photoId) => {
    const text = commentText[photoId];
    if (!text) return;

    try {
      const response = await fetch(`${API_URL}/commentsOfPhoto/${photoId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ comment: text }),
      });

      if (response.ok) {
        setCommentText({ ...commentText, [photoId]: "" });
        fetchPhotos();
      }
    } catch (error) {}
  };

  return (
    <div>
      <h2 style={{ borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
        Bảng tin Hình Ảnh
      </h2>
      {photos.length === 0 ? (
        <p>Chưa có bức ảnh nào.</p>
      ) : (
        photos.map((photo) => (
          <div
            key={photo._id}
            style={{
              border: "1px solid #ddd",
              marginBottom: "30px",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <p style={{ margin: "0 0 10px 0", color: "#555" }}>
              Đăng bởi:{" "}
              <strong>
                {photo.user_id?.first_name} {photo.user_id?.last_name}
              </strong>
              <span style={{ fontSize: "12px", marginLeft: "10px" }}>
                {new Date(photo.date_time).toLocaleString()}
              </span>
            </p>
            <img
              src={`${API_URL}/images/${photo.file_name}`}
              alt="Upload"
              style={{
                maxWidth: "100%",
                maxHeight: "400px",
                display: "block",
                marginBottom: "15px",
              }}
            />
            <div
              style={{
                background: "#f9f9f9",
                padding: "10px",
                borderRadius: "5px",
              }}
            >
              <h4>Bình luận ({photo.comments.length})</h4>
              {photo.comments.map((cmt) => (
                <div
                  key={cmt._id}
                  style={{ marginBottom: "8px", fontSize: "14px" }}
                >
                  <span style={{ color: "gray", fontSize: "12px" }}>
                    [{new Date(cmt.date_time).toLocaleString()}]{" "}
                  </span>
                  <strong>
                    {cmt.user_id?.first_name || "User"} {cmt.user_id?.last_name}
                    :{" "}
                  </strong>
                  <span>{cmt.comment}</span>
                </div>
              ))}
              <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
                <input
                  type="text"
                  placeholder="Viết bình luận..."
                  value={commentText[photo._id] || ""}
                  onChange={(e) =>
                    setCommentText({
                      ...commentText,
                      [photo._id]: e.target.value,
                    })
                  }
                  style={{ flex: 1, padding: "5px" }}
                />
                <button onClick={() => handleAddComment(photo._id)}>Gửi</button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
