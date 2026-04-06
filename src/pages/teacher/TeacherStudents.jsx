import { useEffect, useState } from "react";

function TeacherStudents() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("students")) || [];

    setStudents(stored);
  }, []);

  return (
    <div className="teacher-students-page">

      <h2>Students & Submitted Projects</h2>

      <div className="students-list">

        {students.map((student, index) => (

          <div key={index} className="student-card">

            <div className="student-left">
              <div className="avatar">
                {student.name.charAt(0)}
              </div>

              <div>
                <h4>{student.name}</h4>
                <p>{student.email}</p>
              </div>
            </div>

            <div className="student-middle">

              <div>
                <h4>
                  {student.projects?.length || 0}
                </h4>
                <p>Projects</p>
              </div>

            </div>

            <div className="student-right">
              <p>Score: {student.score || 0}</p>
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default TeacherStudents;