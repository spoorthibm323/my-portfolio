import React from "react";

const Navbar = () => {
  return (
    <nav
      className="navbar sticky-top"
      style={{
        backgroundColor: "#000308ff", // dark navy blue
        color: "#fff",
        padding: "0.8rem 1rem",
      }}
    >
      <div className="container d-flex justify-content-between align-items-center">
        {/* Brand / Logo */}
        <a
          className="navbar-brand fw-bold"
          href="#home"
          style={{ color: "#fff", fontSize: "1.3rem" }}
        >
          Spoorthi BM
        </a>

        {/* Dropdown Menu */}
        <div className="dropdown">
          <button
            className="btn"
            type="button"
            id="menuButton"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            style={{
              color: "#fff",
              backgroundColor: "transparent",
              border: "none",
            }}
          >
            <i className="bi bi-list" style={{ fontSize: "2.2rem" }}></i>
          </button>
          <ul
            className="dropdown-menu dropdown-menu-end shadow"
            aria-labelledby="menuButton"
          >
            <li>
              <a className="dropdown-item menu-link" href="#About">
                About
              </a>
            </li>
            <li>
              <a className="dropdown-item menu-link" href="#Skills">
                Skills
              </a>
            </li>
            <li>
              <a className="dropdown-item menu-link" href="#Projects">
                Projects
              </a>
            </li>
            <li>
              <a className="dropdown-item menu-link" href="#Contact">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ✅ Custom Styles */}
      <style>
        {`
          .menu-link {
            font-weight: 500;
            padding: 10px 20px;
            transition: all 0.3s ease;
          }

          .menu-link:hover {
            background-color: #001f5b; /* deep blue hover */
            color: #fff;
            border-radius: 6px;
          }

          .dropdown-menu {
            border-radius: 10px;
            overflow: hidden;
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;
