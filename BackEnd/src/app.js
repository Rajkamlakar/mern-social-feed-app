const express = require("express");
const multer = require("multer");
const uploadFile = require("./service/storage.service");
const app = express();
const cors = require("cors");
app.use(cors());
const postModel = require("./models/post.model");
app.use(express.json()); //for row data format
const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  const result = await uploadFile(req.file.buffer);
  const post = await postModel.create({
    image: result.url,
    caption: req.body.caption,
  });

  app.get("/posts", async (req, res) => {
    const posts = await postModel.find();
    res.status(200).json({
      message: "posts fetched successfully",
      posts,
    });
  });

  res.status(201).json({
    message: "post created succesfully",
    post,
  });
});

module.exports = app;
