import mongoose from "mongoose";

const quizResultSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    quizId: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
    answers: { type: [Number], default: [] },
    score: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

quizResultSchema.index({ studentId: 1, quizId: 1 }, { unique: true });

export default mongoose.model("QuizResult", quizResultSchema);
