require("dotenv").config();
const express = require("express");
const cors = require("cors");
const modelRoute = require('./routes/modelRouts')

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/ai",modelRoute)

app.listen(4000, () => {
    console.log("Server running on port 4000 with Gemini 2.5 Flash");
});
