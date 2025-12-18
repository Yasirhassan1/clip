import express from "express";
import cors from "cors";

import connectDB from "./dbConnection";

import dotenv from "dotenv";
import Text from "./model";

const app = express();
dotenv.config();
app.use(express.json());
connectDB();

app.use(
    cors({
        origin: "http://localhost:3000",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);

app.get("/", async (req, res) => {
  try {
    const text = await Text.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: text,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch data",
    });
  }
});


app.post("/text", async (req, res) => {
  try {
    const { text } = req.body;

    console.log("Received:", text);

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Text is required",
      });
    }

    const savedText = await Text.create({ text });

    res.status(201).json({
      success: true,
      data: savedText,
    });
  } catch (error) {
    console.error("🔥 Backend Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});