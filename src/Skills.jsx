import React from "react";

const Skills = () => {
  return (
    <section
      id="Skills"
      className="py-5"
      style={{ backgroundColor: "#e6f2ff" }} // 🌟 light blue background
    >
      <div className="container">
        <h2 className="text-center section-title mb-5">Skills</h2>
        <div className="row g-4">
          {/* Frontend */}
          <div className="col-md-4">
            <div className="card p-4 text-center border skill-card">
              <div className="mb-3">
                <i
                  className="bi bi-code-square"
                  style={{ fontSize: "2rem", color: "#6c63ff" }}
                ></i>
              </div>
              <h4>Frontend</h4>
              <div className="mt-3 d-flex flex-wrap justify-content-center gap-2">
                <span className="skill-badge">HTML</span>
                <span className="skill-badge">CSS</span>
                <span className="skill-badge">JavaScript</span>
              </div>
            </div>
          </div>

          {/* Frameworks */}
          <div className="col-md-4">
            <div className="card p-4 text-center border skill-card">
              <div className="mb-3">
                <i
                  className="bi bi-layers"
                  style={{ fontSize: "2rem", color: "#6c63ff" }}
                ></i>
              </div>
              <h4>Frameworks</h4>
              <div className="mt-3 d-flex flex-wrap justify-content-center gap-2">
                <span className="skill-badge">Bootstrap</span>
                <span className="skill-badge">jQuery</span>
              </div>
            </div>
          </div>

          {/* Tools */}
          <div className="col-md-4">
            <div className="card p-4 text-center border skill-card">
              <div className="mb-3">
                <i
                  className="bi bi-tools"
                  style={{ fontSize: "2rem", color: "#6c63ff" }}
                ></i>
              </div>
              <h4>Tools</h4>
              <div className="mt-3 d-flex flex-wrap justify-content-center gap-2">
                <span className="skill-badge">Git</span>
                <span className="skill-badge">VS Code</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Custom CSS */}
      <style>
        {`
          .skill-card {
            border-radius: 15px;
            transition: all 0.3s ease;
            background-color: #ffffff; /* default */
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          }

          .skill-card:hover {
            transform: scale(1.05);
            background-color: #d6eaff; /* lighter blue on hover */
            box-shadow: 0 8px 20px rgba(0,0,0,0.3);
          }

          .skill-card h4 {
            transition: color 0.3s ease;
          }

          .skill-card:hover h4 {
            color: #001f5b; /* dark navy text */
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
          }

          .skill-badge:hover {
            background-color: #add8e6; /* ice blue */
            color: #001f3f; /* dark navy text */
            transform: scale(1.1);
          }
        `}
      </style>
    </section>
  );
};

export default Skills;
