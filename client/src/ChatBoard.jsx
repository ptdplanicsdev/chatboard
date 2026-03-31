// import React,{useState,useRef} from 'react'

// function ChatBoard() {
//     const [message,setMessage] = useState([]);
//     const [input,setInput] = useState("")
//     const [loading,setLoading] = useState(false)

//     const fileInputRef = useRef(null)
//     const sendMessage =async () => {
//         if(!input.trim()) return;

//         const userMessage = {type:"text",sender:"user",content:input};
//         setMessage(prev => [...prev,userMessage]);
//         setInput("");
//         setLoading(true);

//         try {
//             const res = await fetch("http://localhost:4000/api/ai/text",{
//                 method:"POST",
//                 headers:{"Content-Type":"application/json"},
//                 body:JSON.stringify({ prompt:input})
//             })
//             const data = await res.json();

//             const botMessage = {
//                 type:"text",
//                 sender:"bot",
//                 content:data.description
//             };

//             setMessage(prev => [...prev,botMessage])
//         } catch (error) {
//             console.error(error);
//         }
//         setLoading(false)
//     }
//     const sendImage = async(e) => {
//         const file = e.target.files[0]
//         if(!file) return;

//         const imageUrl = URL.createObjectURL(file);

//         const userMessage = {
//             type:"image",
//             sender:"user",
//             content:imageUrl,
//         };

//         setMessage(prev => [...prev,userMessage]);
//         setLoading(true);

//         const formData = new FormData();
//         formData.append("image",file);
//         formData.append("prompt","Describe this image");

//         try {
//             const res = await fetch("http://localhost:4000/api/ai/image",{
//                 method:"POST",
//                 body:formData,
//             });
//             const data = await res.json();

//             const botMessages = {
//                 type:"text",
//                 sender:"bot",
//                 content:data.description,
//             };
//             setMessage(prev => [...prev,botMessages])
//         } catch (error) {
//             console.error(error);
            
//         }
//         setLoading(false)
//     }
//   return (
//     <div>
//         <h2>AI Chatboard</h2>
//         <div>
//             {message.map((msg,index)=> (
//                 <div key={index}>
//                     {msg.type="text" ? (
//                         msg.content
//                     ):(
//                         <img src={msg.content} alt="upload" />
//                     )}
//                 </div>
//             ))}
//             {loading && <div>Thinking</div>}
//         </div>
//         <div>
//             <input type="text" placeholder='Type a message..' value={input} onChange={(e)=>setInput(e.target.value)}/>
//             <button onClick={sendMessage}>
//             Send
//             </button>

//             <input type="file" id={"fileUpload"} ref={fileInputRef} hidden onChange={sendImage} />
//             <button onClick={()=> fileInputRef.current.click()}>image</button>
//         </div>
//     </div>
//   )
// }

// export default ChatBoard