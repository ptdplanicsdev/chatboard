import React from "react";
import ReactMarkdown from "react-markdown"
function MessageBubbles({ msg }) {
  const isUser = msg.sender === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        margin: "8px 0",
      }}
    >
      <div
        style={{
          maxWidth: "70%",
          padding: "10px 14px",
          borderRadius: "16px",
          backgroundColor:isUser ? "#007bff" :"#e5d5ea",
          color: isUser ? "#fff" :"#000",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          wordBreak: "break-word",
        }}
      >
        {msg.type === "text" ? (
            <ReactMarkdown components={{
                code({inlist,children}){
                    return (
                        <code style={{background:"#222",color:"#0f0",padding:"5px",borderRadius:"5px",display:"block",overflowX:"auto",}}>
                            {children}
                        </code>
                    )
                }
            }} >
            {msg.content}
            </ReactMarkdown>
        ) : (
          <img
            src={msg.content}
            alt="upload"
            style={{
              width: "150px",
              borderRadius: "10px",
              marginTop: "5px",
            }}
          />
        )}
      </div>
    </div>
  );
}

export default MessageBubbles;