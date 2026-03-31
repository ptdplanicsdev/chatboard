export const sendText = async(input) => {
    const res = await fetch("http://localhost:4000/api/ai/text",{
        method:"POST",
        headers:{"Content-Type" : "application/json"},
        body:JSON.stringify({prompt:input}),
    });

    return res.json();
}

export const sendImage = async(formData) => {
    const res = await fetch("http://localhost:4000/api/ai/image",{
        method:"POST",
        body:formData,
    });
    return res.json();
}