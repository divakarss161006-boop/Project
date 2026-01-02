const express = require("express");
const nodemailer = require("nodemailer");
const multer = require("multer");
const cors = require("cors");

const app = express();
app.use(cors());
const upload = multer();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "divakarss161006@gmail.com",
    pass: "jxyokftwwhizbiux"
  }
});

app.post("/api/send-myreq-mail", upload.single("pdf"), async (req, res) => {
  try {
    if (!req.file) return res.json({ success: false, error: "No PDF received" });
    if (!req.body.email) return res.json({ success: false, error: "Email missing" });

    await transporter.sendMail({
      from: "divakarss161006@gmail.com",
      to: req.body.email,
      subject: "Your MyReq Page PDF",
      text: "Your leave request details are attached.",
      attachments: [
        { filename: "myreq.pdf", content: req.file.buffer }
      ]
    });

    res.json({ success: true });

  } catch (err) {
    console.error("Mail error:", err);
    res.json({ success: false, error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
