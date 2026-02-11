// ================= IMPORTS =================
const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
const http = require("http");
const { Server } = require("socket.io");

// ================= INIT =================
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

let db;

// ================= MONGODB CONNECTION =================
const client = new MongoClient("mongodb://127.0.0.1:27017");

async function connectDB() {
  await client.connect();
  db = client.db("auth");
  console.log("MongoDB Connected");

  // Create therapist automatically if not exists
  await createTherapist();
}

connectDB();

// ================= EMAIL CONFIG =================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "komallondhe083@gmail.com", // sender email
    pass: "ykvv rugm ryjg cgqj"       // app password
  }
});

// ================= CREATE THERAPIST =================
async function createTherapist() {
  try {
    const therapistEmail = "komallondhe012@gmail.com";

    const existing = await db.collection("users").findOne({ email: therapistEmail });
    if (existing) return;

    const hashedPassword = await bcrypt.hash("therapist123", 10);

    await db.collection("users").insertOne({
      email: therapistEmail,
      password: hashedPassword,
      verified: true,
      anonymousName: "Therapist",
      role: "therapist",
      createdAt: new Date()
    });

    console.log("Therapist account created!");
  } catch (err) {
    console.error("Error creating therapist:", err);
  }
}

// ================= ANONYMOUS NAME GENERATION =================
const fruits = ["Apple","Mango","Banana","Orange","Kiwi","Pineapple","Papaya","Cherry","Peach","Grapes"];
async function generateAnonymousName() {
  const count = await db.collection("users").countDocuments({ verified: true });
  return fruits[count % fruits.length] + "_" + (count + 1);
}

// ================= SIGNUP =================
app.post("/save", async (req, res) => {
  try {
    const { email, password } = req.body;
    const exists = await db.collection("users").findOne({ email });
    if (exists) return res.json({ success: false, message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await db.collection("users").insertOne({
      email,
      password: hashedPassword,
      otp,
      verified: false,
      anonymousName: null,
      createdAt: new Date()
    });

    // Send OTP email
    await transporter.sendMail({
      from: "komallondhe083@gmail.com",
      to: email,
      subject: "OTP Verification",
      text: `Your OTP is ${otp}`
    });

    res.json({ success: true, message: "OTP sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

// ================= VERIFY OTP =================
app.post("/verify", async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await db.collection("users").findOne({ email });
    if (!user) return res.json({ success: false, message: "User not found" });
    if (user.otp !== otp) return res.json({ success: false, message: "Invalid OTP" });

    const anonymousName = await generateAnonymousName();
    await db.collection("users").updateOne(
      { email },
      { $set: { verified: true, anonymousName }, $unset: { otp: "" } }
    );

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

// ================= LOGIN =================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await db.collection("users").findOne({ email });
    if (!user || !user.verified) return res.json({ success: false, message: "Invalid login" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ success: false, message: "Invalid login" });

    res.json({
      success: true,
      user: {
        id: user._id,
        anonymousName: user.anonymousName,
        role: user.role || "user"
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

// ================= PROFILE =================
app.get("/profile/:id", async (req, res) => {
  try {
    const user = await db.collection("users").findOne({ _id: new ObjectId(req.params.id) });
    if (!user) return res.json({ success: false });
    res.json({ success: true, email: user.email, anonymousName: user.anonymousName });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

// ================= STRESS TASKS =================
app.post("/stress/complete", async (req, res) => {
  try {
    const { userId } = req.body;

    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000;
    const istTime = new Date(now.getTime() + istOffset);
    const today = istTime.toISOString().split("T")[0];

    const alreadyDone = await db.collection("stress_tasks").findOne({ userId: new ObjectId(userId), date: today });
    if (alreadyDone) return res.json({ success: true, message: "Already done today" });

    await db.collection("stress_tasks").insertOne({
      userId: new ObjectId(userId),
      date: today,
      completedAt: istTime
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

app.get("/stress/tasks/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const tasks = await db.collection("stress_tasks")
      .find({ userId: new ObjectId(userId) })
      .toArray();
    res.json({ success: true, tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// ================= CHAT MESSAGE TO THERAPIST =================
// ================= SEND CHAT MESSAGE =================
// ================= SEND CHAT MESSAGE =================
app.post("/chat/send", async (req, res) => {
  try {
    const { userId, message } = req.body;

    // Validate input
    if (!userId || !message) {
      return res.status(400).json({ success: false, message: "Missing data" });
    }

    // Find user in DB
    const user = await db.collection("users").findOne({ _id: new ObjectId(userId) });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // Save message in DB (optional)
    await db.collection("chats").insertOne({
      userId: new ObjectId(userId),
      userEmail: user.email,
      message,
      createdAt: new Date(),
    });

    // Send email to therapist
    await transporter.sendMail({
      from: "komallondhe083@gmail.com",
      to: "komallondhe012@gmail.com", // therapist email
      subject: `New message from ${user.email}`,
      text: message,
    });

    res.json({ success: true, message: "Message sent to therapist" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// ================= SERVER LISTEN =================
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
