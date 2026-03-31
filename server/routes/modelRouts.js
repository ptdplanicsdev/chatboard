const express = require("express");
const router = express.Router();
const multer = require('multer')
const modelController = require("../controller/modelController")

const upload = multer({storage:multer.memoryStorage()});

router.post("/text",modelController.generateTextDescription);
router.post("/image",upload.single("image"),modelController.generateImageDescription)

module.exports = router