import { useEffect, useState } from "react";

export default function SubmissionTable({ submissions, mode = "student", onSave }) {
  const apiRoot = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api$/, "");
  const [drafts, setDrafts] = useState({});

  useEffect(() => {
    const nextDrafts = submissions.reduce((accumulator, submission) => {
      accumulator[submission._id] = {
        marks: submission.marks ?? "",
        feedback: submission.feedback ?? "",
      };
      return accumulator;
    }, {});

    setDrafts(nextDrafts);
  }, [submissions]);

  if (!submissions.length) {
    return <div className="empty-state">No submissions found.</div>;
  }

  return (
    <div className="submission-table-wrap">
      <table className="submission-table">
        <thead>
          <tr>
            <th>Assignment</th>
            {mode === "teacher" ? <th>Student</th> : null}
            <th>Submitted</th>
            <th>Status</th>
            <th>Marks</th>
            <th>Feedback</th>
            <th>File</th>
            {mode === "teacher" ? <th>Action</th> : null}
          </tr>
        </thead>
        <tbody>
          {submissions.map((submission) => {
            const assignmentTitle = submission.assignmentId?.title || "Untitled assignment";
            const studentName = submission.studentId?.name || "Student";
            const draft = drafts[submission._id] || {};
            const isEvaluated = submission.marks !== null && submission.marks !== undefined;

            return (
              <tr key={submission._id}>
                <td>{assignmentTitle}</td>
                {mode === "teacher" ? <td>{studentName}</td> : null}
                <td>{new Date(submission.submittedAt).toLocaleString()}</td>
                <td>
                  <span className={`status-badge ${isEvaluated ? "status-submitted" : "status-pending"}`}>
                    {isEvaluated ? "Evaluated" : "Submitted"}
                  </span>
                </td>
                <td>
                  {mode === "teacher" ? (
                    <input
                      className="table-input"
                      type="number"
                      value={draft.marks}
                      onChange={(e) =>
                        setDrafts((current) => ({
                          ...current,
                          [submission._id]: { ...current[submission._id], marks: e.target.value },
                        }))
                      }
                      placeholder="Marks"
                    />
                  ) : (
                    submission.marks ?? "-"
                  )}
                </td>
                <td>
                  {mode === "teacher" ? (
                    <textarea
                      className="table-textarea"
                      value={draft.feedback}
                      onChange={(e) =>
                        setDrafts((current) => ({
                          ...current,
                          [submission._id]: { ...current[submission._id], feedback: e.target.value },
                        }))
                      }
                      placeholder="Feedback"
                    />
                  ) : (
                    submission.feedback || "-"
                  )}
                </td>
                <td>
                  {submission.file?.url ? (
                    <a href={`${apiRoot}${submission.file.url}`} target="_blank" rel="noreferrer">
                      Open file
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                {mode === "teacher" ? (
                  <td>
                    <button
                      type="button"
                      className="table-action-btn"
                      onClick={() => onSave?.(submission._id, drafts[submission._id])}
                    >
                      Save
                    </button>
                  </td>
                ) : null}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}