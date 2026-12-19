import Quiz from "../models/Quiz.js";
import QuizResult from "../models/QuizResult.js";

const sanitizeQuizForStudent = (quiz) => ({
  _id: quiz._id,
  title: quiz.title,
  teacherId: quiz.teacherId,
  questions: quiz.questions.map((item) => ({
    question: item.question,
    options: item.options,
  })),
  totalQuestions: quiz.questions.length,
  createdAt: quiz.createdAt,
});

export const createQuiz = async (req, res) => {
  try {
    const { title, questions } = req.body;

    if (!title || !Array.isArray(questions) || !questions.length) {
      return res.status(400).json({ msg: "Title and at least one question are required" });
    }

    for (const question of questions) {
      if (!question.question || !Array.isArray(question.options) || question.options.length !== 4) {
        return res.status(400).json({ msg: "Each question requires text and exactly 4 options" });
      }

      if (question.correctAnswer === undefined || question.correctAnswer < 0 || question.correctAnswer > 3) {
        return res.status(400).json({ msg: "Correct answer must be an index between 0 and 3" });
      }
    }

    const quiz = await Quiz.create({
      title,
      teacherId: req.user.id,
      questions,
    });

    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ msg: "Unable to create quiz" });
  }
};

export const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find()
      .populate("teacherId", "name email")
      .sort({ createdAt: -1 });

    if (req.user.role === "teacher") {
      return res.json(quizzes);
    }

    return res.json(quizzes.map(sanitizeQuizForStudent));
  } catch (error) {
    return res.status(500).json({ msg: "Unable to fetch quizzes" });
  }
};

export const submitQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body;

    if (!quizId || !Array.isArray(answers)) {
      return res.status(400).json({ msg: "Quiz ID and answers are required" });
    }

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ msg: "Quiz not found" });
    }

    if (answers.length !== quiz.questions.length) {
      return res.status(400).json({ msg: "Answer count must match the number of questions" });
    }

    const answerIndices = answers.map(Number);
    if (answerIndices.some((answer) => !Number.isInteger(answer) || answer < 0 || answer > 3)) {
      return res.status(400).json({ msg: "Each answer must be an index between 0 and 3" });
    }

    let score = 0;
    quiz.questions.forEach((question, index) => {
      if (answerIndices[index] === question.correctAnswer) {
        score += 1;
      }
    });

    const result = await QuizResult.findOneAndUpdate(
      { studentId: req.user.id, quizId },
      { studentId: req.user.id, quizId, answers: answerIndices, score },
      { new: true, upsert: true, runValidators: true }
    );

    return res.status(201).json({
      resultId: result._id,
      quizId,
      score,
      totalQuestions: quiz.questions.length,
    });
  } catch (error) {
    return res.status(500).json({ msg: "Unable to submit quiz" });
  }
};
