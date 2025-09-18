import React from "react";

const Contact = () => {
  return (
    <section
      id="Contact"
      className="py-5"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-photo/top-view-blue-monday-concept-composition-with-telephone_23-2149139104.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <h2 className="text-center section-title mb-5 text-white">Contact</h2>
        <div className="row justify-content-center">
          {/* 👇 shifted right with offset-md-1 */}
          <div className="col-md-6 offset-md-1">
            <div
              className="card p-4 border text-center"
              style={{
                borderRadius: "15px",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                cursor: "pointer",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0, 0, 0, 0.3)";
                e.currentTarget.style.backgroundColor =
                  "rgba(173, 216, 230, 0.9)";
                e.currentTarget.querySelectorAll("p, h4").forEach((el) => {
                  el.style.transform = "scale(1.05)";
                  el.style.transition = "all 0.3s ease";
                  el.style.color = "#001f5b";
                });
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 4px 8px rgba(0, 0, 0, 0.1)";
                e.currentTarget.style.backgroundColor =
                  "rgba(255, 255, 255, 0.9)";
                e.currentTarget.querySelectorAll("p, h4").forEach((el) => {
                  el.style.transform = "scale(1)";
                  el.style.color = "";
                });
              }}
            >
              <h4 className="mb-4" style={{ color: "#001f5b" }}>
                Get In Touch
              </h4>
              <p>
                <i
                  className="bi bi-envelope"
                  style={{ color: "#6c63ff", marginRight: "10px" }}
                ></i>
                spoorthibm191@gmail.com
              </p>
              <p>
                <i
                  className="bi bi-phone"
                  style={{ color: "#6c63ff", marginRight: "10px" }}
                ></i>
                +91-8123975012
              </p>
              <p>
                <i
                  className="bi bi-geo-alt"
                  style={{ color: "#6c63ff", marginRight: "10px" }}
                ></i>
                Chitradurga, Karnataka, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
