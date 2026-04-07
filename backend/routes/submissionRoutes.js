import express from "express";
import { auth, requireRole } from "../middleware/authMiddleware.js";
import { submitAssignment, getAllSubmissions, updateSubmission, getStudentSubmissions } from "../controllers/submissionController.js";
import { uploadSingleFile } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", auth, requireRole("student"), uploadSingleFile, submitAssignment);
router.get("/", auth, requireRole("teacher"), getAllSubmissions);
router.put("/:id", auth, requireRole("teacher"), updateSubmission);
router.get("/student", auth, requireRole("student"), getStudentSubmissions);

export default router;