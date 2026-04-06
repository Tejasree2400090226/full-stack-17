import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewProject() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tech: "",
    deadline: "",
    milestone: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allMilestones = [
      "Problem Statement",
      "System Design",
      "Frontend Prototype",
      "Backend Development",
      "Final Submission"
    ];

    const selectedIndex = allMilestones.indexOf(formData.milestone);

    const milestones = allMilestones.map((m, index) => {
      if (index < selectedIndex) {
        return { name: m, status: "Completed" };
      } else if (index === selectedIndex) {
        return { name: m, status: "In Progress" };
      } else {
        return { name: m, status: "Pending" };
      }
    });

    const newProject = {
      id: Date.now(),
      ...formData,
      milestones
    };

    navigate("/projects", { state: newProject });
  };

  return (
    <div className="new-project-page">

      <h1>Create New Project</h1>

      <form className="project-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Project Title</label>
          <input
            name="title"
            placeholder="Ex: AI Portfolio Tracker"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe your project goal..."
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Technologies</label>
          <input
            name="tech"
            placeholder="React, Node, MongoDB"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Deadline</label>
          <input
            type="date"
            name="deadline"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Milestone</label>
          <select
            name="milestone"
            onChange={handleChange}
            required
          >
            <option value="">Select milestone</option>
            <option>Problem Statement</option>
            <option>System Design</option>
            <option>Frontend Prototype</option>
            <option>Backend Development</option>
            <option>Final Submission</option>
          </select>
        </div>

        <button className="submit-btn">
          Submit Project
        </button>

      </form>
    </div>
  );
}

export default NewProject;