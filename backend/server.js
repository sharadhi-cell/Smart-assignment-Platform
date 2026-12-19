import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import assignmentRoutes from "./routes/assignmentRoutes.js";
import submissionRoutes from "./routes/submissionRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 5000;

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/quiz", quizRoutes);

app.use((err, req, res, next) => {
	if (!err) {
		return next();
	}

	if (err.message.includes("Only PDF, DOC, and DOCX files are allowed") || err.message.includes("File too large")) {
		return res.status(400).json({ msg: err.message });
	}

	return res.status(500).json({ msg: err.message || "Server error" });
});

const startServer = async () => {
	if (!process.env.MONGO_URI) {
		console.error("MONGO_URI is required");
		process.exit(1);
	}

	try {
		await mongoose.connect(process.env.MONGO_URI);
		console.log("MongoDB Connected");

		mongoose.connection.on("error", (err) => {
			console.error("MongoDB connection error:", err);
		});

		app.listen(PORT, () => console.log(`Server running on ${PORT}`));
	} catch (err) {
		console.error("Unable to connect to MongoDB:", err);
		process.exit(1);
	}
};

startServer();