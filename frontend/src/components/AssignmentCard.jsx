export default function AssignmentCard({ assignment, submission, onSubmit }) {
  const apiRoot = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api$/, "");
  const status = submission ? "Submitted" : "Not Submitted";
  const submittedMarks = submission?.marks ?? "-";

  return (
    <article className="assignment-card">
      <div className="assignment-card-head">
        <div>
          <p className={`status-badge ${submission ? "status-submitted" : "status-pending"}`}>
            {status}
          </p>
          <h3>{assignment.title}</h3>
        </div>

        <span className="assignment-deadline">Due {new Date(assignment.deadline).toLocaleDateString()}</span>
      </div>

      <p className="assignment-description">{assignment.description}</p>

      <div className="assignment-meta">
        <span>Marks: {submittedMarks}</span>
        <span>{submission?.feedback ? "Feedback received" : "No feedback yet"}</span>
      </div>

      <div className="assignment-actions">
        <button type="button" className="dashboard-btn dashboard-btn-primary" onClick={onSubmit}>
          {submission ? "Update Submission" : "Submit Assignment"}
        </button>
      </div>

      {submission?.file?.url ? (
        <a className="assignment-file-link" href={`${apiRoot}${submission.file.url}`} target="_blank" rel="noreferrer">
          View uploaded file
        </a>
      ) : null}
    </article>
  );
}