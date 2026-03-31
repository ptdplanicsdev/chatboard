import React from "react";

function InputBox({ input, setInput, sendMessage, fileInputRef, handleSelectImage, selectedImage, setSelectedImage }) {
  
  // Function to remove the image before sending
  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div style={styles.wrapper}>
      {/* 1. IMAGE PREVIEW SECTION (The "Pause" state) */}
      {selectedImage && (
        <div style={styles.previewContainer}>
          <div style={styles.imageWrapper}>
            <img src={selectedImage.preview} alt="upload" style={styles.previewImg} />
            <button onClick={removeImage} style={styles.deleteBtn}>✕</button>
          </div>
          <span style={styles.previewText}>Image attached</span>
        </div>
      )}

      <div style={styles.container}>
        {/* 2. DESCRIPTION INPUT (Text acts as description if image exists) */}
        <input
          type="text"
          placeholder={selectedImage ? "Add a description..." : "Type a message..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <input
          type="file"
          ref={fileInputRef}
          hidden
          accept="image/*"
          onChange={handleSelectImage} // Only selects, doesn't send
        />

        <button
          style={styles.imageBtn}
          onClick={() => fileInputRef.current.click()}
        >
          img
        </button>

        <button style={styles.sendBtn} onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#fff",
    borderTop: "1px solid #ddd",
  },
  previewContainer: {
    padding: "10px 15px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "#f9f9f9",
  },
  imageWrapper: {
    position: "relative",
    width: "50px",
    height: "50px",
  },
  previewImg: {
    width: "100%",
    height: "100%",
    borderRadius: "8px",
    objectFit: "cover",
    border: "1px solid #ddd",
  },
  deleteBtn: {
    position: "absolute",
    top: "-5px",
    right: "-5px",
    background: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "18px",
    height: "18px",
    fontSize: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  previewText: {
    fontSize: "12px",
    color: "#666",
  },
  container: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "20px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
  },
  sendBtn: {
    padding: "10px 16px",
    borderRadius: "20px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
  imageBtn: {
    padding: "10px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#f1f1f1",
    cursor: "pointer",
    fontSize: "18px",
  },
};

export default InputBox;
