import React from "react";

const Projects = () => {
  return (
    <section
      id="Projects"
      className="py-5"
      style={{ backgroundColor: "#e6f2ff" }} // 🌟 light blue background for whole section
    >
      <div className="container">
        <h2 className="text-center section-title mb-5">Projects</h2>
        <div className="row g-4">
          {/* Project 1 */}
          <div className="col-md-6">
            <div className="card p-4 border project-card">
              <div className="d-flex align-items-center mb-3">
                <i
                  className="bi bi-person-badge"
                  style={{
                    fontSize: "1.5rem",
                    color: "#6c63ff",
                    marginRight: "10px",
                  }}
                ></i>
                <h4 className="mb-0">Portfolio Website</h4>
              </div>
              <p>
                A responsive portfolio website built with HTML, CSS, and
                Bootstrap to showcase skills and projects.
              </p>
              <div className="d-flex flex-wrap gap-3 mt-3">
                <span className="skill-badge">HTML</span>
                <span className="skill-badge">CSS</span>
                <span className="skill-badge">Bootstrap</span>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="col-md-6">
            <div className="card p-4 border project-card">
              <div className="d-flex align-items-center mb-3">
                <i
                  className="bi bi-cash-stack"
                  style={{
                    fontSize: "1.5rem",
                    color: "#6c63ff",
                    marginRight: "10px",
                  }}
                ></i>
                <h4 className="mb-0">Currency Checker</h4>
              </div>
              <p>
                A JavaScript app that validates currency presence and calculates
                totals using loops and user prompts.
              </p>
              <div className="d-flex flex-wrap gap-3 mt-3">
                <span className="skill-badge">JavaScript</span>
                <span className="skill-badge">HTML</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Custom CSS */}
      <style>
        {`
          .project-card {
            border-radius: 15px;
            transition: all 0.3s ease;
            background-color: #ffffff; /* default card color */
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          }

          .project-card:hover {
            transform: scale(1.05);
            background-color: #d6eaff; /* lighter blue on hover */
            box-shadow: 0 8px 20px rgba(0,0,0,0.3);
          }

          .project-card h4 {
            transition: color 0.3s ease;
          }

          .project-card:hover h4 {
            color: #001f5b; /* dark navy on hover */
          }

          .skill-badge {
            background-color: #6c63ff;
            color: #fff;
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 0.95rem;
            font-weight: 500;
            transition: all 0.3s ease;
            cursor: pointer;
            display: inline-block;
          }

          .skill-badge:hover {
            background-color: #add8e6; /* ice blue */
            color: #001f3f; /* dark navy */
            transform: scale(1.1);
          }
        `}
      </style>
    </section>
  );
};

export default Projects;
