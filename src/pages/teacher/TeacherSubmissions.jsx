import { useEffect, useState } from "react";
import "./TeacherSubmissions.css";

function TeacherSubmissions() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const students =
      JSON.parse(localStorage.getItem("students")) || [];

    let allProjects = [];

    students.forEach(student => {
      (student.projects || []).forEach(project => {
        allProjects.push({
          ...project,
          student: student.name,
          email: student.email
        });
      });
    });

    setProjects(allProjects);
  }, []);

  const handleReview = (projectId, marks, feedback) => {

    let students =
      JSON.parse(localStorage.getItem("students")) || [];

    students = students.map(student => ({
      ...student,
      projects: (student.projects || []).map(project =>
        project.id === projectId
          ? {
              ...project,
              marks,
              feedback,
              status: "Reviewed"
            }
          : project
      )
    }));

    localStorage.setItem("students", JSON.stringify(students));
    alert("Review submitted ✅");
    window.location.reload();
  };

  return (
    <div className="teacher-page">

      <h1>Project Submissions</h1>

      {projects.length === 0 ? (
        <div className="empty-state">
          <h3>No Submissions Yet</h3>
          <p>Students haven't submitted any projects.</p>
        </div>
      ) : (
        <div className="submission-grid">

          {projects.map(project => {

            let marksInput = "";
            let feedbackInput = "";

            return (
              <div key={project.id} className="submission-card">

                <div className="card-header">
                  <div>
                    <h3>{project.title}</h3>
                    <p>👤 {project.student}</p>
                    <p>📌 {project.milestone}</p>
                  </div>

                  <span className={`status ${project.status}`}>
                    {project.status}
                  </span>
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="github"
                >
                  🔗 View Project
                </a>

                <div className="review-box">

                  <input
                    type="number"
                    placeholder="Marks"
                    onChange={(e) => marksInput = e.target.value}
                  />

                  <textarea
                    placeholder="Write feedback..."
                    onChange={(e) => feedbackInput = e.target.value}
                  />

                  <button
                    onClick={() =>
                      handleReview(project.id, marksInput, feedbackInput)
                    }
                  >
                    Submit Review
                  </button>

                </div>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default TeacherSubmissions;