const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose"); // <-- Kita pakai Mongoose

const app = express();
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- KONEKSI DATABASE MONGODB ---

// String koneksi panjang (dari "View full code sample")
// GANTI "HDO" DENGAN PASSWORD ANDA YANG BENAR
const MONGO_URI = "mongodb://rdo:HDO@cluster0-shard-00-00.esp2i.mongodb.net:27017,cluster0-shard-00-01.esp2i.mongodb.net:27017,cluster0-shard-00-02.esp2i.mongodb.net:27017/?ssl=true&replicaSet=atlas-mudj8s-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0";
//                                  ^^^
//                                  Ganti ini jika password Anda bukan HDO

// 3. COBA KONEKSIKAN (Menggunakan Mongoose)
mongoose.connect(MONGO_URI)
  .then(() => {
    // Jika berhasil
    console.log("BERHASIL terkoneksi ke MongoDB Atlas!");
  })
  .catch((err) => {
    // Jika gagal
    console.error("GAGAL terkoneksi ke MongoDB:", err);
  });
// ---------------------------------


// (Sisa kode server Anda yang lama untuk upload)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

app.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  res.json({
    message: "Upload success",
    filePath: "/uploads/" + req.file.filename
  });
});

// Ini yang menjalankan server Anda
app.listen(3000, () => {
  console.log("Server Running on port 3000");
});