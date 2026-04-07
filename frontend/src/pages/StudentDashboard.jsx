import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import Sidebar from "../components/Sidebar";
import AssignmentCard from "../components/AssignmentCard";
import SubmissionTable from "../components/SubmissionTable";
import ChartComponent from "../components/ChartComponent";

export default function StudentDashboard() {
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("dashboard");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const loadData = async () => {
    try {
      const [assignmentResponse, submissionResponse] = await Promise.all([
        api.get("/assignments"),
        api.get("/submissions/student"),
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

  const submissionByAssignment = submissions.reduce((map, submission) => {
    map[submission.assignmentId?._id || submission.assignmentId] = submission;
    return map;
  }, {});

  const submittedCount = submissions.length;
  const pendingCount = assignments.length - submittedCount;
  const averageMarks = submissions.length
    ? Math.round(
        submissions.reduce((total, submission) => total + (Number(submission.marks) || 0), 0) /
          submissions.length
      )
    : 0;

  const chartLabels = assignments.map((assignment) => assignment.title);
  const chartValues = assignments.map((assignment) => {
    const submission = submissionByAssignment[assignment._id];
    return submission && submission.marks !== null && submission.marks !== undefined
      ? Number(submission.marks)
      : 0;
  });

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
    <div className="dashboard-page dashboard-page-student">
      <Sidebar
        brand="Smart Assignment"
        subtitle={`Student dashboard${user?.name ? ` · ${user.name}` : ""}`}
        activeItem={activeSection}
        onNavigate={scrollToSection}
        onLogout={logout}
        items={[
          { key: "dashboard", label: "Dashboard" },
          { key: "assignments", label: "Assignments" },
          { key: "submissions", label: "Submissions" },
          { key: "logout", label: "Logout" },
        ]}
      />

      <main className="dashboard-main">
        <section className="dashboard-hero" id="dashboard">
          <div>
            <p className="dashboard-kicker">Student Space</p>
            <h1>Assignment Dashboard</h1>
            <p className="dashboard-copy">
              Track every assignment, submit answers, and review feedback in one place.
            </p>
          </div>
          <div className="dashboard-actions">
            <button className="dashboard-btn dashboard-btn-secondary" onClick={() => navigate("/") }>
              Home
            </button>
            <button className="dashboard-btn dashboard-btn-primary" onClick={() => scrollToSection("assignments")}>
              Submit Work
            </button>
            <button className="dashboard-btn dashboard-btn-secondary" onClick={() => navigate("/student/quizzes")}>
              Attempt Quiz
            </button>
          </div>
        </section>

        <section className="dashboard-metrics">
          <article className="metric-card">
            <span>Total Assignments</span>
            <strong>{assignments.length}</strong>
          </article>
          <article className="metric-card">
            <span>Submitted</span>
            <strong>{submittedCount}</strong>
          </article>
          <article className="metric-card">
            <span>Pending</span>
            <strong>{pendingCount > 0 ? pendingCount : 0}</strong>
          </article>
          <article className="metric-card">
            <span>Average Marks</span>
            <strong>{averageMarks}</strong>
          </article>
        </section>

        <section className="dashboard-section" id="assignments">
          <div className="section-head">
            <div>
              <p className="section-label">Assignments</p>
              <h2>Available work</h2>
            </div>
            <p className="section-description">Choose an assignment, submit text or upload a file, then review your score here.</p>
          </div>

          {loading ? (
            <div className="empty-state">Loading assignments...</div>
          ) : assignments.length === 0 ? (
            <div className="empty-state">No assignments available right now.</div>
          ) : (
            <div className="assignment-grid">
              {assignments.map((assignment) => (
                <AssignmentCard
                  key={assignment._id}
                  assignment={assignment}
                  submission={submissionByAssignment[assignment._id]}
                  onSubmit={() => navigate(`/student/submit/${assignment._id}`)}
                />
              ))}
            </div>
          )}
        </section>

        <section className="dashboard-section" id="submissions">
          <div className="section-head">
            <div>
              <p className="section-label">Submission History</p>
              <h2>Your submissions</h2>
            </div>
            <p className="section-description">Status, marks, feedback, and uploaded files are shown here.</p>
          </div>

          <SubmissionTable submissions={submissions} mode="student" />
        </section>

        <section className="dashboard-section">
          <div className="section-head">
            <div>
              <p className="section-label">Performance</p>
              <h2>Marks by assignment</h2>
            </div>
          </div>

          <ChartComponent
            title="Student marks overview"
            subtitle="Marks per assignment"
            labels={chartLabels}
            values={chartValues}
            type="bar"
          />
        </section>
      </main>
    </div>
  );
}