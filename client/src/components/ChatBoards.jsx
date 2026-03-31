import React, { useState, useRef, useEffect } from "react";
import MessageBubbles from "./MessageBubbles";
import InputBox from "./InputBox";
import { sendText, sendImage as sendImageAPI } from "../services/api";

function ChatBoards() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  
  // NEW STATE: To hold the image before sending
  const [selectedImage, setSelectedImage] = useState(null);

  const fileInputRef = useRef(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // UPDATED: Now handles both text-only and image+description
  const sendMessage = async () => {
    if (!input.trim() && !selectedImage) return;

    setLoading(true);

    try {
      let botResponse = "";

      if (selectedImage) {
        // 1. Add User Image to UI
        const userImageMsg = { type: "image", sender: "user", content: selectedImage.preview };
        const userTextMsg = { type: "text", sender: "user", content: input || "Sent an image" };
        setMessages((prev) => [...prev, userImageMsg, userTextMsg]);

        // 2. Prepare API Call
        const formData = new FormData();
        formData.append("image", selectedImage.file);
        formData.append("prompt", input || "Describe this image");

        const data = await sendImageAPI(formData);
        botResponse = data.description;
      } else {
        // 3. Handle Text Only
        setMessages((prev) => [...prev, { type: "text", sender: "user", content: input }]);
        const data = await sendText(input);
        botResponse = data.description;
      }

      // 4. Add Bot Response
      setMessages((prev) => [...prev, { type: "text", sender: "bot", content: botResponse }]);
      
    } catch (error) {
      console.error(error);
    } finally {
      // 5. Reset everything
      setInput("");
      setSelectedImage(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setLoading(false);
    }
  };

  // UPDATED: This now only "Selects" the image, it doesn't send it yet
  const handleSelectImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedImage({
      file: file,
      preview: URL.createObjectURL(file),
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>AI Chatboard</h2>
      </div>

      <div style={styles.chatBox}>
        {messages.length === 0 && (
          <div style={styles.emptyText}>Start a conversation</div>
        )}

        {messages.map((msg, index) => (
          <MessageBubbles key={index} msg={msg} />
        ))}

        {loading && <div style={styles.loading}>Thinking...</div>}
        <div ref={chatEndRef} />
      </div>

      <InputBox
        input={input}
        setInput={setInput}
        sendMessage={sendMessage}
        fileInputRef={fileInputRef}
        handleSelectImage={handleSelectImage} // Pass selection handler
        selectedImage={selectedImage}         // Pass current selection
        setSelectedImage={setSelectedImage}   // Pass setter for deleting
      />
    </div>
  );
}

// ... styles remain the same
const styles = {
    container: {
      maxWidth: "700px",
      margin: "30px auto",
      height: "90vh",
      display: "flex",
      flexDirection: "column",
      border: "1px solid #ddd",
      borderRadius: "12px",
      overflow: "hidden",
      backgroundColor: "#fafafa",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
  
    header: {
      padding: "15px",
      borderBottom: "1px solid #ddd",
      backgroundColor: "#fff",
      textAlign: "center",
    },
  
    chatBox: {
      flex: 1,
      padding: "15px",
      overflowY: "auto",
      display: "flex",
      flexDirection: "column",
      backgroundColor: "#f5f5f5",
    },
  
    loading: {
      textAlign: "center",
      fontStyle: "italic",
      color: "#666",
      marginTop: "10px",
    },
  
    emptyText: {
      textAlign: "center",
      color: "#999",
      marginTop: "50px",
    },
  };
export default ChatBoards;
