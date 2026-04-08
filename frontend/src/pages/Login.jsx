import "./Login.css";
import { useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e?.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);
    try {
      const res = await API.post("/auth/login", form);
      setUser(res.data);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Login failed. Make sure backend is running and credentials are correct.";
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-wrapper">
        <div className="login-card">
          {/* Login Form */}
          <form className="form-section" onSubmit={handleLogin}>
            <h2>Login</h2>
            <div className="input-group">
              <label>Email ID / Username</label>
              <input 
                type="text" 
                placeholder="Enter Email ID / Username" 
                onChange={(e) => setForm({ ...form, email: e.target.value })} 
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <div className="password-input">
                <input 
                  type="password" 
                  placeholder="Enter Password" 
                  onChange={(e) => setForm({ ...form, password: e.target.value })} 
                />
                <span className="show-pwd">Show</span>
              </div>
              <a href="#" className="forgot-link">Forgot Password?</a>
            </div>
            
            {errorMsg && <div className="login-error">{errorMsg}</div>}

            <button
              className="login-btn"
              type="submit"
              onClick={handleLogin}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
            
            <Link className="otp-login" to="/register">Registration</Link>
          </form>
        </div>
      </div>
    </>
  );
}
