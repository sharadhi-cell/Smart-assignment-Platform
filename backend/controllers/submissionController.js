import Submission from "../models/Submission.js";

const formatFile = (file) => {
  if (!file) {
    return { url: "", name: "", type: "", size: 0 };
  }

  return {
    url: `/uploads/${file.filename}`,
    name: file.originalname,
    type: file.mimetype,
    size: file.size,
  };
};

export const submitAssignment = async (req, res) => {
  try {
    const { assignmentId, answer = "" } = req.body;

    if (!assignmentId) {
      return res.status(400).json({ msg: "Assignment is required" });
    }

    if (!answer.trim() && !req.file) {
      return res.status(400).json({ msg: "Add a text answer or upload a file" });
    }

    const submission = await Submission.findOneAndUpdate(
      { studentId: req.user.id, assignmentId },
      {
        studentId: req.user.id,
        assignmentId,
        answer,
        file: formatFile(req.file),
        marks: null,
        feedback: "",
        submittedAt: new Date(),
      },
      { new: true, upsert: true, runValidators: true }
    ).populate("assignmentId", "title deadline");

    res.status(201).json(submission);
  } catch (error) {
    res.status(500).json({ msg: "Unable to submit assignment" });
  }
};

export const getAllSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate("studentId", "name email role")
      .populate("assignmentId", "title deadline")
      .sort({ submittedAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ msg: "Unable to fetch submissions" });
  }
};

export const updateSubmission = async (req, res) => {
  try {
    const { marks, feedback } = req.body;

    const submission = await Submission.findByIdAndUpdate(
      req.params.id,
      {
        marks: marks === "" || marks === null || marks === undefined ? null : Number(marks),
        feedback: feedback || "",
      },
      { new: true, runValidators: true }
    )
      .populate("studentId", "name email role")
      .populate("assignmentId", "title deadline");

    if (!submission) {
      return res.status(404).json({ msg: "Submission not found" });
    }

    res.json(submission);
  } catch (error) {
    res.status(500).json({ msg: "Unable to update submission" });
  }
};

export const getStudentSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ studentId: req.user.id })
      .populate("assignmentId", "title deadline teacherId")
      .sort({ submittedAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ msg: "Unable to fetch student submissions" });
  }
};