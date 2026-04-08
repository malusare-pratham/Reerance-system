import "./Register.css";
import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    workStatus: "fresher", // Default status
    role: "candidate",
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const password = form.password;
    const mobile = form.mobile.trim();

    if (name.length < 2) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }
    if (!/^\d{10}$/.test(mobile)) {
      nextErrors.mobile = "Please enter a valid 10-digit mobile number.";
    }
    if (!form.workStatus) {
      nextErrors.workStatus = "Please select your work status.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e?.preventDefault();
    setApiError("");
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await API.post("/auth/register", form);
      navigate("/login");
    } catch (error) {
      console.error("Registration error", error);
      if (!error?.response) {
        const apiBase = API?.defaults?.baseURL || "the configured API URL";
        setApiError(`Cannot reach backend at ${apiBase}. Please check the backend service.`);
      } else {
        setApiError(
          error?.response?.data?.message ||
            `Registration failed (status ${error?.response?.status}).`
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar showAuth={false} showRegisterLogin />
      <div className="register-page-wrapper">
        <div className="register-card">
          <form className="register-left" onSubmit={handleRegister} noValidate>
          <header className="register-header">
            <h1>Create your Devotra profile</h1>
            <p>Search & apply to jobs from India's No.1 Job Site</p>
          </header>

          <div className="form-group">
            <label>Full name<span>*</span></label>
            <input 
              type="text" 
              placeholder="What is your name?" 
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <small className="error-text">{errors.name}</small>}
          </div>

          <div className="form-group">
            <label>Email ID<span>*</span></label>
            <input 
              type="email" 
              placeholder="Tell us your Email ID" 
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={errors.email ? "input-error" : ""}
            />
            <small>We'll send relevant jobs and updates to this email</small>
            {errors.email && <small className="error-text">{errors.email}</small>}
          </div>

          <div className="form-group">
            <label>Password<span>*</span></label>
            <input 
              type="password" 
              placeholder="(Minimum 6 characters)" 
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className={errors.password ? "input-error" : ""}
            />
            <small>This helps your account stay protected</small>
            {errors.password && <small className="error-text">{errors.password}</small>}
          </div>

          <div className="form-group">
            <label>Mobile number<span>*</span></label>
            <div className="mobile-input">
              <span className="country-code">+91</span>
              <input 
                type="text" 
                placeholder="Enter your mobile number" 
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                className={errors.mobile ? "input-error" : ""}
              />
            </div>
            <small>Recruiters will contact you on this number</small>
            {errors.mobile && <small className="error-text">{errors.mobile}</small>}
          </div>

          <div className="form-group">
            <label>Work status<span>*</span></label>
            <div className="work-status-container">
              <div 
                className={`status-card ${form.workStatus === 'experienced' ? 'active' : ''}`}
                onClick={() => setForm({ ...form, workStatus: 'experienced' })}
              >
                <div className="status-info">
                  <h4>I'm experienced</h4>
                  <p>I have work experience (excluding internships)</p>
                </div>
                <div className="status-icon">💼</div>
              </div>

              <div 
                className={`status-card ${form.workStatus === 'fresher' ? 'active' : ''}`}
                onClick={() => setForm({ ...form, workStatus: 'fresher' })}
              >
                <div className="status-info">
                  <h4>I'm a fresher</h4>
                  <p>I am a student/ Haven't worked after graduation</p>
                </div>
                <div className="status-icon">🎓</div>
              </div>
            </div>
            {errors.workStatus && <small className="error-text">{errors.workStatus}</small>}
          </div>

          <div className="form-group">
            <label>Role<span>*</span></label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="role-select"
            >
              <option value="candidate">Candidate</option>
              <option value="employee">Employee</option>
              <option value="interviewer">Interviewer</option>
              <option value="admin">Admin (HR)</option>
            </select>
          </div>

          <p className="terms-text">
            By clicking Register, you agree to the <a href="#">Terms and Conditions</a> & <a href="#">Privacy Policy</a> of Devotra.com
          </p>

          {apiError && <p className="api-error">{apiError}</p>}
          <button className="register-now-btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Registering..." : "Register now"}
          </button>
        </form>
        </div>
      </div>
    </>
  );
}
