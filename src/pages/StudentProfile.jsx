import { useState, useEffect } from "react";

function StudentProfile() {
  const [profile, setProfile] = useState({});
  const [projects, setProjects] = useState([]);
  const [image, setImage] = useState("");
  const [deadlines, setDeadlines] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user")) || {};
    const students = JSON.parse(localStorage.getItem("students")) || [];
    const dl = JSON.parse(localStorage.getItem("deadlines")) || [];

    const currentStudent = students.find(
      s => s.email === user.email
    );

    setProfile(user);
    setProjects(currentStudent?.projects || []);
    setDeadlines(dl);

    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) setImage(savedImage);
  }, []);

  const total = projects.length;
  const completed = projects.filter(p => p.status === "Reviewed").length;

  const highest =
    total > 0 ? Math.max(...projects.map(p => p.marks || 0)) : 0;

  const avg =
    total > 0
      ? Math.round(projects.reduce((a, b) => a + (b.marks || 0), 0) / total)
      : 0;

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      localStorage.setItem("profileImage", reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="content">

      {/* TOP */}
      <div className="top">

        {/* PROFILE */}
        <div className="profile">

          <div className="avatar-wrapper">
            {image ? (
              <img src={image} className="avatar-img" />
            ) : (
              <div className="avatar">
                <span>{profile.name?.charAt(0) || "S"}</span>
              </div>
            )}

            <label className="upload-icon">
              📷
              <input type="file" hidden onChange={handleImageUpload} />
            </label>
          </div>

          <h3>{profile.name}</h3>
          <p>{profile.email}</p>

        </div>

        {/* OVERVIEW */}
        <div className="overview">
          <h2>Student Overview</h2>

          <div className="grid">
            <div className="card"><span>Total Projects</span><b>{total}</b></div>
            <div className="card"><span>Completed</span><b>{completed}</b></div>
            <div className="card"><span>Highest Score</span><b>{highest}/100</b></div>
            <div className="card"><span>Average Score</span><b>{avg}/100</b></div>
          </div>
        </div>

      </div>

      {/* PROJECTS */}
      <div className="section">
        <h2>My Projects</h2>

        {projects.length === 0 ? (
          <p>No projects yet</p>
        ) : (
          projects.map((p, i) => (
            <div key={i} className="row-card">

              <div>
                <h4>{p.title}</h4>
                <p>{p.milestone}</p>
              </div>

              <div className="right">
                <span className={`status ${p.status}`}>
                  {p.status || "Pending"}
                </span>
                {p.marks && <span className="score">⭐ {p.marks}</span>}
              </div>

            </div>
          ))
        )}
      </div>

      {/* FEEDBACK */}
      <div className="section">
        <h2>Teacher Feedback</h2>

        {projects.filter(p => p.feedback).length === 0 ? (
          <p>No feedback yet</p>
        ) : (
          projects
            .filter(p => p.feedback)
            .map((p, i) => (
              <div key={i} className="feedback-card">
                <h4>{p.title}</h4>
                <p>{p.feedback}</p>
              </div>
            ))
        )}
      </div>

      {/* DEADLINES */}
      <div className="section">
        <h2>Upcoming Deadlines</h2>

        {deadlines.length === 0 ? (
          <p>No deadlines</p>
        ) : (
          deadlines.slice(0, 3).map((d, i) => (
            <div key={i} className="row-card">

              <div>
                <h4>{d.title}</h4>
                <p>{d.date}</p>
              </div>

              <span className="badge">{d.milestone}</span>

            </div>
          ))
        )}
      </div>

      {/* CSS */}
      <style>{`

        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
        }

        .content {
          padding: 25px;
          background: #f4f6fb;
          min-height: 100vh;
        }

        .top {
          display: flex;
          gap: 20px;
        }

        .profile {
          width: 260px;
          background: white;
          padding: 25px;
          border-radius: 14px;
          text-align: center;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        }

        .overview {
          flex: 1;
          background: white;
          padding: 25px;
          border-radius: 14px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 15px;
        }

        .card {
          background: #f7f8fc;
          padding: 14px;
          border-radius: 10px;
        }

        /* 🔥 SECTIONS */
        .section {
          margin-top: 20px;
          background: white;
          padding: 20px;
          border-radius: 14px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        }

        .row-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px;
          margin-top: 10px;
          background: #f7f8fc;
          border-radius: 10px;
        }

        .right {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .status {
          padding: 4px 10px;
          border-radius: 10px;
          font-size: 12px;
        }

        .status.Reviewed {
          background: #dcfce7;
          color: #166534;
        }

        .status.Pending {
          background: #fef3c7;
          color: #92400e;
        }

        .score {
          color: #1e3a8a;
          font-weight: 500;
        }

        .feedback-card {
          margin-top: 10px;
          padding: 14px;
          background: #eef2ff;
          border-radius: 10px;
        }

        .badge {
          background: #e0e7ff;
          padding: 5px 12px;
          border-radius: 10px;
          font-size: 12px;
        }

      `}</style>

    </div>
  );
}

export default StudentProfile;