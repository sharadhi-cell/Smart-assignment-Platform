import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import Sidebar from "../components/Sidebar";
import QuizQuestionEditor from "../components/QuizQuestionEditor";

const createEmptyQuestion = () => ({
  question: "",
  options: ["", "", "", ""],
  correctAnswer: 0,
});

export default function CreateQuiz() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([createEmptyQuestion()]);
  const [quizzes, setQuizzes] = useState([]);
  const [status, setStatus] = useState("");

  const loadQuizzes = async () => {
    try {
      const response = await api.get("/quiz");
      setQuizzes(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    loadQuizzes();
  }, []);

  const updateQuestion = (index, nextQuestion) => {
    setQuestions((current) => current.map((item, itemIndex) => (itemIndex === index ? nextQuestion : item)));
  };

  const removeQuestion = (index) => {
    setQuestions((current) => (current.length === 1 ? current : current.filter((_, itemIndex) => itemIndex !== index)));
  };

  const addQuestion = () => {
    setQuestions((current) => [...current, createEmptyQuestion()]);
  };

  const submitQuiz = async () => {
    try {
      if (!title.trim()) {
        setStatus("Quiz title is required.");
        return;
      }

      for (const item of questions) {
        if (!item.question.trim() || item.options.some((option) => !option.trim())) {
          setStatus("Each question must have text and 4 options.");
          return;
        }
      }

      await api.post("/quiz", { title, questions });
      setTitle("");
      setQuestions([createEmptyQuestion()]);
      setStatus("Quiz created successfully.");
      loadQuizzes();
    } catch (error) {
      console.error(error);
      setStatus(error.response?.data?.msg || "Unable to create quiz.");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-page dashboard-page-teacher">
      <Sidebar
        brand="Smart Assignment"
        subtitle={`Quiz builder${user?.name ? ` · ${user.name}` : ""}`}
        activeItem="assignments"
        onNavigate={() => navigate("/teacher")}
        onLogout={logout}
        items={[
          { key: "dashboard", label: "Dashboard" },
          { key: "assignments", label: "Assignments" },
          { key: "submissions", label: "Submissions" },
          { key: "students", label: "Students" },
          { key: "logout", label: "Logout" },
        ]}
      />

      <main className="dashboard-main">
        <section className="dashboard-hero">
          <div>
            <p className="dashboard-kicker">Teacher Quiz Center</p>
            <h1>Create MCQ quizzes</h1>
            <p className="dashboard-copy">Build multiple-choice quizzes, publish instantly, and track student scores.</p>
          </div>

          <div className="dashboard-actions">
            <button className="dashboard-btn dashboard-btn-secondary" onClick={() => navigate("/teacher")}>
              Back to dashboard
            </button>
            <button className="dashboard-btn dashboard-btn-primary" onClick={submitQuiz}>
              Save Quiz
            </button>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-head">
            <div>
              <p className="section-label">Quiz Setup</p>
              <h2>Quiz details and questions</h2>
            </div>
          </div>

          <div className="teacher-form-panel">
            <input
              className="teacher-input"
              placeholder="Quiz title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />

            <div className="quiz-list-grid">
              {questions.map((question, index) => (
                <QuizQuestionEditor
                  key={`question-${index}`}
                  index={index}
                  question={question}
                  onChange={(nextQuestion) => updateQuestion(index, nextQuestion)}
                  onRemove={() => removeQuestion(index)}
                />
              ))}
            </div>

            <button type="button" className="dashboard-btn dashboard-btn-secondary" onClick={addQuestion}>
              Add Question
            </button>
          </div>

          {status ? <p className="teacher-status">{status}</p> : null}
        </section>

        <section className="dashboard-section">
          <div className="section-head">
            <div>
              <p className="section-label">Created Quizzes</p>
              <h2>All available quizzes</h2>
            </div>
          </div>

          <div className="quiz-history-grid">
            {!quizzes.length ? (
              <div className="empty-state">No quiz created yet.</div>
            ) : (
              quizzes.map((quiz) => (
                <article className="summary-card" key={quiz._id}>
                  <h3>{quiz.title}</h3>
                  <p>{quiz.questions?.length || 0} questions</p>
                  <span>Created {new Date(quiz.createdAt).toLocaleDateString()}</span>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
