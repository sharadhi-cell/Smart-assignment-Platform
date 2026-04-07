import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../utils/api";
import Sidebar from "../components/Sidebar";

export default function SubmitAssignment() {
  const { assignmentId } = useParams();
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({ assignmentId: assignmentId || "", answer: "", file: null });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    api
      .get("/assignments")
      .then((response) => setAssignments(response.data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (assignmentId) {
      setForm((current) => ({ ...current, assignmentId }));
    }
  }, [assignmentId]);

  const selectedAssignment = useMemo(
    () => assignments.find((assignment) => assignment._id === form.assignmentId),
    [assignments, form.assignmentId]
  );

  const submit = async () => {
    try {
      const payload = new FormData();
      payload.append("assignmentId", form.assignmentId);
      payload.append("answer", form.answer);
      if (form.file) {
        payload.append("file", form.file);
      }

      await api.post("/submissions", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatus("Submission sent successfully.");
      setForm((current) => ({ ...current, answer: "", file: null }));
      setTimeout(() => navigate("/student"), 1000);
    } catch (error) {
      console.error(error);
      setStatus(error.response?.data?.msg || "Unable to submit assignment.");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const scrollToDashboard = () => navigate("/student");

  return (
    <div className="dashboard-page dashboard-page-student submit-page">
      <Sidebar
        brand="Smart Assignment"
        subtitle="Submission form"
        activeItem="assignments"
        onNavigate={scrollToDashboard}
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
            <p className="dashboard-kicker">Student Submission</p>
            <h1>Submit your assignment</h1>
            <p className="dashboard-copy">
              Add a text response, upload a PDF or DOC file, and send your work to the teacher.
            </p>
          </div>
          <div className="dashboard-actions">
            <button className="dashboard-btn dashboard-btn-secondary" onClick={() => navigate("/student")}>
              Back to dashboard
            </button>
          </div>
        </section>

        <section className="dashboard-section submission-panel">
          <div className="section-head">
            <div>
              <p className="section-label">Assignment</p>
              <h2>Choose a task and submit work</h2>
            </div>
          </div>

          <div className="teacher-form-panel">
            <div className="teacher-form-grid">
              <label className="field-label">
                Assignment
                <select
                  className="teacher-input"
                  value={form.assignmentId}
                  onChange={(e) => setForm({ ...form, assignmentId: e.target.value })}
                >
                  <option value="">Select assignment</option>
                  {loading ? (
                    <option value="">Loading...</option>
                  ) : (
                    assignments.map((assignment) => (
                      <option key={assignment._id} value={assignment._id}>
                        {assignment.title}
                      </option>
                    ))
                  )}
                </select>
              </label>

              {selectedAssignment && (
                <article className="assignment-preview">
                  <h3>{selectedAssignment.title}</h3>
                  <p>{selectedAssignment.description}</p>
                  <span>Deadline: {new Date(selectedAssignment.deadline).toLocaleDateString()}</span>
                </article>
              )}

              <textarea
                className="teacher-input teacher-textarea"
                placeholder="Write your answer here"
                value={form.answer}
                onChange={(e) => setForm({ ...form, answer: e.target.value })}
              />

              <input
                className="teacher-input"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setForm({ ...form, file: e.target.files?.[0] || null })}
              />
            </div>

            <button className="teacher-submit" onClick={submit} disabled={!form.assignmentId}>
              Submit Assignment
            </button>
          </div>

          {status && <p className="teacher-status">{status}</p>}
        </section>
      </main>
    </div>
  );
}