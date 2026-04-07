import Assignment from "../models/Assignment.js";

export const createAssignment = async (req, res) => {
  try {
    const { title, description, deadline } = req.body;

    if (!title || !description || !deadline) {
      return res.status(400).json({ msg: "Title, description, and deadline are required" });
    }

    const assignment = await Assignment.create({
      title,
      description,
      deadline,
      teacherId: req.user.id,
    });

    res.status(201).json(assignment);
  } catch (error) {
    res.status(500).json({ msg: "Unable to create assignment" });
  }
};

export const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate("teacherId", "name email")
      .sort({ deadline: 1, createdAt: -1 });

    res.json(assignments);
  } catch (error) {
    res.status(500).json({ msg: "Unable to fetch assignments" });
  }
};