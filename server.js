const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|txt|pdf/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedTypes.test(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only images, txt, and pdf files are allowed."));
  }
};

const upload = multer({ storage: storage, fileFilter: fileFilter });

app.use(express.static("public"));

app.post("/upload", upload.single("file"), (req, res) => {
  res.sendFile(path.join(__dirname, "public", "success.html"));
});

app.use((err, req, res, next) => {
  res.status(400).sendFile(path.join(__dirname, "public", "error.html"));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
