import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import Sidebar from "../components/Sidebar";
import SubmissionTable from "../components/SubmissionTable";
import ChartComponent from "../components/ChartComponent";

export default function TeacherDashboard() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
  });
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const loadData = async () => {
    try {
      const [assignmentResponse, submissionResponse] = await Promise.all([
        api.get("/assignments"),
        api.get("/submissions"),
      ]);

      setAssignments(assignmentResponse.data);
      setSubmissions(submissionResponse.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    loadData();
  }, []);

  const createAssignment = async () => {
    try {
      await api.post("/assignments", form);
      setStatus("Assignment created successfully.");
      setForm({ title: "", description: "", deadline: "" });
      loadData();
    } catch (err) {
      console.error(err);
      setStatus("Failed to create assignment. Please try again.");
    }
  };

  const saveSubmission = async (submissionId, payload) => {
    try {
      const response = await api.put(`/submissions/${submissionId}`, payload);
      setSubmissions((current) =>
        current.map((submission) => (submission._id === submissionId ? response.data : submission))
      );
      setStatus("Submission evaluated successfully.");
    } catch (error) {
      console.error(error);
      setStatus("Unable to save evaluation.");
    }
  };

  const submissionsByAssignment = submissions.reduce((map, submission) => {
    const key = submission.assignmentId?._id || submission.assignmentId;
    map[key] = map[key] || [];
    map[key].push(submission);
    return map;
  }, {});

  const averageByAssignment = assignments.map((assignment) => {
    const relatedSubmissions = submissionsByAssignment[assignment._id] || [];
    const average = relatedSubmissions.length
      ? Math.round(
          relatedSubmissions.reduce((sum, item) => sum + (Number(item.marks) || 0), 0) /
            relatedSubmissions.length
        )
      : 0;

    return average;
  });

  const overallAverage = submissions.length
    ? Math.round(
        submissions.reduce((sum, item) => sum + (Number(item.marks) || 0), 0) / submissions.length
      )
    : 0;

  const topStudents = useMemo(() => {
    const grouped = submissions.reduce((map, item) => {
      const studentId = item.studentId?._id || item.studentId;
      const studentName = item.studentId?.name || "Unknown student";
      if (!map[studentId]) {
        map[studentId] = { name: studentName, marks: [], total: 0 };
      }
      map[studentId].marks.push(Number(item.marks) || 0);
      map[studentId].total += 1;
      return map;
    }, {});

    return Object.values(grouped)
      .map((entry) => ({
        name: entry.name,
        average: entry.marks.length
          ? Math.round(entry.marks.reduce((sum, mark) => sum + mark, 0) / entry.marks.length)
          : 0,
        submissions: entry.total,
      }))
      .sort((left, right) => right.average - left.average)
      .slice(0, 5);
  }, [submissions]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="dashboard-page dashboard-page-teacher">
      <Sidebar
        brand="Smart Assignment"
        subtitle={`Teacher dashboard${user?.name ? ` · ${user.name}` : ""}`}
        activeItem={activeSection}
        onNavigate={scrollToSection}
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
        <section className="dashboard-hero" id="dashboard">
          <div>
            <p className="dashboard-kicker">Teacher Space</p>
            <h1>Evaluation Dashboard</h1>
            <p className="dashboard-copy">
              Publish assignments, review submissions, and track class performance with live analytics.
            </p>
          </div>
          <div className="dashboard-actions">
            <button className="dashboard-btn dashboard-btn-secondary" onClick={() => navigate("/") }>
              Home
            </button>
            <button className="dashboard-btn dashboard-btn-primary" onClick={() => scrollToSection("assignments")}>
              Create Assignment
            </button>
            <button className="dashboard-btn dashboard-btn-secondary" onClick={() => navigate("/teacher/quizzes/create")}>
              Create Quiz
            </button>
          </div>
        </section>

        <section className="dashboard-metrics">
          <article className="metric-card">
            <span>Total Assignments</span>
            <strong>{assignments.length}</strong>
          </article>
          <article className="metric-card">
            <span>Total Submissions</span>
            <strong>{submissions.length}</strong>
          </article>
          <article className="metric-card">
            <span>Average Marks</span>
            <strong>{overallAverage}</strong>
          </article>
          <article className="metric-card">
            <span>Students Evaluated</span>
            <strong>{topStudents.length}</strong>
          </article>
        </section>

        <section className="dashboard-section" id="assignments">
          <div className="section-head">
            <div>
              <p className="section-label">Assignments</p>
              <h2>Create a new assignment</h2>
            </div>
          </div>

          <div className="teacher-form-panel">
            <div className="teacher-form-grid">
              <input
                className="teacher-input"
                placeholder="Assignment title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />

              <input
                className="teacher-input"
                type="date"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              />

              <textarea
                className="teacher-input teacher-textarea"
                placeholder="Assignment description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <button className="teacher-submit" onClick={createAssignment}>
              Create Assignment
            </button>
          </div>

          {status && <p className="teacher-status">{status}</p>}
        </section>

        <section className="dashboard-section" id="submissions">
          <div className="section-head">
            <div>
              <p className="section-label">Submissions</p>
              <h2>Review student work</h2>
            </div>
            <p className="section-description">Edit marks and feedback directly in the table and save each evaluation.</p>
          </div>

          {loading ? (
            <div className="empty-state">Loading submissions...</div>
          ) : (
            <SubmissionTable submissions={submissions} mode="teacher" onSave={saveSubmission} />
          )}
        </section>

        <section className="dashboard-section">
          <div className="section-head">
            <div>
              <p className="section-label">Analytics</p>
              <h2>Average class performance</h2>
            </div>
          </div>

          <ChartComponent
            title="Average marks by assignment"
            subtitle="Class performance snapshot"
            labels={assignments.map((assignment) => assignment.title)}
            values={averageByAssignment}
            type="line"
          />
        </section>

        <section className="dashboard-section" id="students">
          <div className="section-head">
            <div>
              <p className="section-label">Students</p>
              <h2>Top performing students</h2>
            </div>
          </div>

          <div className="student-summary-grid">
            {topStudents.length === 0 ? (
              <div className="empty-state">No evaluated submissions yet.</div>
            ) : (
              topStudents.map((student) => (
                <article className="summary-card" key={student.name}>
                  <h3>{student.name}</h3>
                  <p>Average marks: {student.average}</p>
                  <span>{student.submissions} submissions</span>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}