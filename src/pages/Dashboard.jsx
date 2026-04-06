import { useEffect, useState } from "react";

function Dashboard() {

  const [student, setStudent] = useState(null);
  const [projects, setProjects] = useState([]);
  const [deadlines, setDeadlines] = useState([]);

  const user = JSON.parse(localStorage.getItem("user")); // keep for now (auth later)

  // ================= LOAD DATA FROM BACKEND =================
  useEffect(() => {

    const fetchDashboard = async () => {
      try {
        const res = await fetch(`/api/dashboard?email=${user?.email}`);
        const data = await res.json();

        // expected backend response structure:
        // {
        //   student: { score, feedback: [] },
        //   projects: [],
        //   deadlines: []
        // }

        setStudent(data.student);
        setProjects(data.projects);
        setDeadlines(data.deadlines);

      } catch (err) {
        console.log("Error fetching dashboard:", err);
      }
    };

    if (user?.email) {
      fetchDashboard();
    }

  }, [user]);

  // ================= CALCULATIONS =================

  const score = student?.score || 0;
  const feedbackCount = student?.feedback?.length || 0;
  const projectCount = projects.length;

  return (
    <div className="dashboard-container">

      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <h1>My Dashboard</h1>
        </div>

        <div className="profile-right">
          <h4>{user?.name}</h4>
          🔔
        </div>
      </div>

      {/* ===== STATS ===== */}
      <div className="dashboard-stats">

        <div className="dashboard-card">
          <p>Overall Score</p>
          <h2>{score}/100</h2>
        </div>

        <div className="dashboard-card">
          <p>Projects</p>
          <h2>{projectCount}</h2>
        </div>

        <div className="dashboard-card">
          <p>Deadlines</p>
          <h2>{deadlines.length} Left</h2>
        </div>

        <div className="dashboard-card">
          <p>Feedbacks</p>
          <h2>{feedbackCount} reviews</h2>
        </div>

      </div>

      {/* ===== DEADLINES ===== */}
      <div className="deadline-section">

        <div className="deadline-header-modern">
          <h3>Next Deadlines</h3>
          <span className="view-all">View all →</span>
        </div>

        <div className="deadline-list">
          {deadlines.map((item, index) => (
            <div className="deadline-item" key={index}>

              <div className="deadline-badge">
                {item.days}
              </div>

              <div className="deadline-info">
                <h4>{item.title}</h4>
                <p>{item.date}</p>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default Dashboard;