import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // ✅ JS for dropdowns
import "bootstrap-icons/font/bootstrap-icons.css"; // ✅ icons


function About() {
  return (
    <section
      style={{
        id:"About" ,
        width: "100%",
        minHeight: "80vh", // full viewport height

        backgroundImage: "url('https://tse4.mm.bing.net/th/id/OIP.8Z27QmUCAEKBHsqreUu0HAHaD6?r=0&w=2000&h=1059&rs=1&pid=ImgDetMain&o=7&rm=3')",  backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        overflowY: "auto", // scrollable content
        padding: "60px 20px",
        color: "#faf3fbff",
      }}
    >
      <div
        className="container text-center"
        style={{
          backgroundColor: "rgba(126, 128, 129, 0.5)", // dark overlay for readability
          padding: "30px",
          borderRadius: "15px",
        }}
      >
        <h2>About Me</h2>

        {/* Profile Image */}
        <img
          src="/sonu.jpg"
          alt="Profile"
          className="rounded-circle my-3"
          width="150"
          height="150"
          style={{ border: "3px solid #fff" }}
        />

        <h3>Spoorthi BM</h3>
        <p className="text-light">Web Developer & BCA Student</p>

        <p>
          Hello! I'm a passionate web developer and a recent BCA graduate from
          Davangere University. I specialize in creating responsive websites using
          HTML, CSS, JavaScript, and React.
        </p>

        <p>
          I enjoy learning new technologies and building projects that combine
          creativity and functionality. Always eager to explore modern web
          development trends.
        </p>

        {/* Resume Download */}
        <a
          href="/spoorthiBMResume.pdf"
          download
          className="btn btn-primary mt-3"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default About;
