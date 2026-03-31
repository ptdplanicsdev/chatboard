const ai = require("../config/config")

exports.generateTextDescription = async (req,res) => {
    try {
        const {prompt} = req.body;
        if(!prompt) return res.status(400).json({error:"prompt is required"})

        const response = await ai.models.generateContent({
            model:"gemini-2.5-flash",
            contents:prompt,
        })
        res.json({ description:response.text })
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


exports.generateImageDescription = async(req,res) => {
    try {
        if(!req.file) return res.status(400).json({error:"no image uploaded"})

            const imagePart = {
                inlineData: {
                    data: req.file.buffer.toString("base64"),
                    mimeType: req.file.mimetype
                },
            };
            const prompt = req.body.prompt || "Describe this image in detail.";
            const response = await ai.models.generateContent({
                model:"gemini-2.5-flash",
                contents:[
                    {
                        role:"user",
                        parts:[
                            {text:prompt},
                            imagePart
                        ]
                    }
                ]
            })

            res.json({ description: response.text });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}