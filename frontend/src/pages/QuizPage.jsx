import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import Sidebar from "../components/Sidebar";
import QuizQuestionAttempt from "../components/QuizQuestionAttempt";

export default function QuizPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [quizzes, setQuizzes] = useState([]);
  const [quizId, setQuizId] = useState("");
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("");

  const loadQuizzes = async () => {
    try {
      const response = await api.get("/quiz");
      setQuizzes(response.data);

      if (response.data.length && !quizId) {
        setQuizId(response.data[0]._id);
      }
    } catch (error) {
      console.error(error);
      setStatus("Unable to load quizzes.");
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    loadQuizzes();
  }, []);

  const selectedQuiz = useMemo(() => quizzes.find((item) => item._id === quizId), [quizzes, quizId]);

  useEffect(() => {
    if (selectedQuiz) {
      setAnswers(new Array(selectedQuiz.questions.length).fill(-1));
      setResult(null);
      setStatus("");
    }
  }, [selectedQuiz]);

  const chooseAnswer = (questionIndex, answerIndex) => {
    setAnswers((current) => current.map((value, index) => (index === questionIndex ? answerIndex : value)));
  };

  const submitQuiz = async () => {
    if (!selectedQuiz) {
      return;
    }

    if (answers.some((value) => value < 0)) {
      setStatus("Please answer all questions before submission.");
      return;
    }

    try {
      const response = await api.post("/quiz/submit", {
        quizId: selectedQuiz._id,
        answers,
      });

      setResult(response.data);
      setStatus("Quiz submitted successfully.");
    } catch (error) {
      console.error(error);
      setStatus(error.response?.data?.msg || "Unable to submit quiz.");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-page dashboard-page-student">
      <Sidebar
        brand="Smart Assignment"
        subtitle={`Quiz attempt${user?.name ? ` · ${user.name}` : ""}`}
        activeItem="assignments"
        onNavigate={() => navigate("/student")}
        onLogout={logout}
        items={[
          { key: "dashboard", label: "Dashboard" },
          { key: "assignments", label: "Assignments" },
          { key: "submissions", label: "Submissions" },
          { key: "logout", label: "Logout" },
        ]}
      />

      <main className="dashboard-main">
        <section className="dashboard-hero">
          <div>
            <p className="dashboard-kicker">Student Quiz Center</p>
            <h1>Attempt MCQ quiz</h1>
            <p className="dashboard-copy">Select a quiz, answer all questions, and submit to see your score instantly.</p>
          </div>

          <div className="dashboard-actions">
            <button className="dashboard-btn dashboard-btn-secondary" onClick={() => navigate("/student")}>
              Back to dashboard
            </button>
            <button className="dashboard-btn dashboard-btn-primary" onClick={submitQuiz}>
              Submit Quiz
            </button>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-head">
            <div>
              <p className="section-label">Quiz Selection</p>
              <h2>Choose and attempt</h2>
            </div>
          </div>

          <div className="teacher-form-panel">
            <label className="field-label">
              Available quizzes
              <select
                className="teacher-input"
                value={quizId}
                onChange={(event) => setQuizId(event.target.value)}
              >
                {quizzes.map((quiz) => (
                  <option key={quiz._id} value={quiz._id}>
                    {quiz.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {!selectedQuiz ? (
            <div className="empty-state">No quiz available right now.</div>
          ) : (
            <div className="quiz-list-grid">
              {selectedQuiz.questions.map((question, index) => (
                <QuizQuestionAttempt
                  key={`attempt-${index}`}
                  index={index}
                  question={question}
                  selectedAnswer={answers[index]}
                  onSelect={(answerIndex) => chooseAnswer(index, answerIndex)}
                />
              ))}
            </div>
          )}
        </section>

        {result ? (
          <section className="dashboard-section">
            <div className="section-head">
              <div>
                <p className="section-label">Result</p>
                <h2>Your score</h2>
              </div>
            </div>

            <div className="quiz-result-card">
              <strong>
                {result.score} / {result.totalQuestions}
              </strong>
              <p>
                You answered {result.score} out of {result.totalQuestions} questions correctly.
              </p>
            </div>
          </section>
        ) : null}

        {status ? <p className="teacher-status">{status}</p> : null}
      </main>
    </div>
  );
}
