import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({
  showAuth = true,
  showRegisterLogin = false,
  showLinks = true,
  showUser = false,
  userName = "User",
  userRole = "candidate",
}) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="naukri-navbar">
      <div className="nav-container">
        {/* Left Side: Logo and Links */}
        <div className="nav-left">
          <div className="naukri-logo">
            <Link className="brand-link" to="/">Devotra</Link>
          </div>
          {showLinks && (
            <ul className="nav-links desktop">
              <li><a href="#">Jobs</a></li>
              <li><a href="#">Companies</a></li>
              <li><a href="#">Services</a></li>
            </ul>
          )}
        </div>

        {/* Right Side: Auth Buttons */}
        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}`} />
        </button>

        {showUser && (
          <div className="nav-user desktop">
            <div className="user-pill">
              <span className="user-role">Hello {userName}</span>
            </div>
            <button
              type="button"
              className="logout-btn"
              onClick={() => {
                localStorage.removeItem("token");
                navigate("/");
              }}
            >
              Logout
            </button>
          </div>
        )}

        {showAuth && (
          <div className="nav-right desktop">
            <button
              type="button"
              className="btn-login"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button
              type="button"
              className="btn-register"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
            <div className="divider"></div>
          </div>
        )}
        {showRegisterLogin && (
          <div className="nav-right desktop">
            <Link className="already-login" to="/login">Already Registered? Login here</Link>
          </div>
        )}

        {isOpen && (
          <div className="mobile-menu">
            {showLinks && (
              <ul className="nav-links mobile">
                <li><a href="#">Jobs</a></li>
                <li><a href="#">Companies</a></li>
                <li><a href="#">Services</a></li>
              </ul>
            )}
            {showUser && (
              <div className="nav-user mobile">
                <div className="user-pill">
                  <span className="user-role">Hello {userName}</span>
                </div>
                <button
                  type="button"
                  className="logout-btn"
                  onClick={() => {
                    localStorage.removeItem("token");
                    navigate("/");
                  }}
                >
                  Logout
                </button>
              </div>
            )}
            {showAuth && (
              <div className="nav-right mobile">
                <button
                  type="button"
                  className="btn-login"
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="btn-register"
                  onClick={() => navigate("/register")}
                >
                  Register
                </button>
              </div>
            )}
            {showRegisterLogin && (
              <div className="nav-right mobile">
                <Link className="already-login" to="/login">Already Registered? Login here</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

