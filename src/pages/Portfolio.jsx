import { Link } from "react-router-dom";

function Portfolio() {

  const storedPortfolio = localStorage.getItem("portfolio");
  const portfolio = storedPortfolio ? JSON.parse(storedPortfolio) : null;

  return (
    <>
      <div className="topbar">
        <div>
          <h1>My Portfolio</h1>
          <p>Manage and submit your academic portfolio</p>
        </div>

        <Link to="/portfolio/new" className="new-portfolio-btn">
          + Create Portfolio
        </Link>
      </div>

      <div className="content-area">

        {!portfolio ? (
          <div className="portfolio-empty-card">
            <h3>No Portfolio Created Yet</h3>
            <p>
              Create your portfolio to showcase your projects,
              skills, certifications, and achievements.
            </p>
          </div>
        ) : (
          <div className="portfolio-card-modern">

            <h2 className="portfolio-title">{portfolio.title}</h2>

            <div className="portfolio-section">
              <h4>Summary</h4>
              <p>{portfolio.summary}</p>
            </div>

            <div className="portfolio-section">
              <h4>Skills</h4>
              <div className="skills-row">
                {portfolio.skills.split(",").map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>

            <div className="portfolio-section">
              <h4>LinkedIn</h4>
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-link"
              >
                {portfolio.linkedin}
              </a>
            </div>

            <div className="portfolio-section">
              <h4>Visibility</h4>
              <span className="visibility-badge">
                {portfolio.visibility}
              </span>
            </div>

            <div className="portfolio-section">
              <h4>Project Links</h4>

              {portfolio.links.map((link, index) => (
                <div key={index} className="link-card">
                  <a
                    href={link.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    🔗 GitHub
                  </a>

                  <a
                    href={link.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    🌍 Live Demo
                  </a>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </>
  );
}

export default Portfolio;