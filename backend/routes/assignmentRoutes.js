import express from "express";
import { auth, requireRole } from "../middleware/authMiddleware.js";
import { createAssignment, getAssignments } from "../controllers/assignmentController.js";

const router = express.Router();

router.post("/", auth, requireRole("teacher"), createAssignment);
router.get("/", auth, getAssignments);

export default router;