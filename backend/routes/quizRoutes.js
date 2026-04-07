import express from "express";
import { auth, requireRole } from "../middleware/authMiddleware.js";
import { createQuiz, getAllQuizzes, submitQuiz } from "../controllers/quizController.js";

const router = express.Router();

router.post("/", auth, requireRole("teacher"), createQuiz);
router.get("/", auth, getAllQuizzes);
router.post("/submit", auth, requireRole("student"), submitQuiz);

export default router;
