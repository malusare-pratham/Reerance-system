import "./JobListingDetail.css";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

export default function JobListingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      const res = await API.get(`/jobs/${id}`);
      setJob(res.data);
    };
    fetchJob();
  }, [id]);

  if (!job) {
    return (
      <div className="jobdetail-wrapper">
        <Navbar />
        <div className="jobdetail-loading">Loading...</div>
        <Footer />
      </div>
    );
  }

  const skills = job.keySkills || [];

  return (
    <div className="jobdetail-wrapper">
      <Navbar />
      <div className="jobdetail-page">
        <div className="jobdetail-card">
        <div className="jobdetail-top">
          <div>
            <h2>{job.title}</h2>
            <p className="jobdetail-company">{job.company || "Devotra Infotech"}</p>
            <p className="jobdetail-posted">Posted by {job.postedBy?.name || "HR Team"}</p>
          </div>
        </div>

        <div className="jobdetail-meta">
          <span>
            <i className="fa-solid fa-briefcase" /> {job.experience || "1 - 5 years"}
          </span>
          <span>
            <i className="fa-solid fa-indian-rupee-sign" /> {job.salary || "Not Disclosed"}
          </span>
          <span>
            <i className="fa-solid fa-location-dot" /> {job.location || "Pune"}
          </span>
        </div>

        <div className="jobdetail-divider" />

        <div className="jobdetail-footer">
          <div className="jobdetail-stats">
            <span>Posted: {new Date(job.createdAt).toLocaleDateString()}</span>
            <span>Openings: {job.openings || 0}</span>
            <span>Applicants: 100+</span>
          </div>
          <div className="jobdetail-actions">
            <button className="outline-btn" onClick={() => navigate("/register")}>
              <span className="btn-text-full">Register to apply</span>
              <span className="btn-text-short">Register</span>
            </button>
            <button className="primary-btn" onClick={() => navigate("/login")}>
              <span className="btn-text-full">Login to apply</span>
              <span className="btn-text-short">Login</span>
            </button>
          </div>
        </div>
      </div>

        <div className="jobdetail-section">
          <h3>Job description</h3>
          <p>{job.description || "Build ATS UI and frontend modules."}</p>
        </div>

        <div className="jobdetail-section">
          <h3>Role & Education</h3>
          <div className="jobdetail-info-grid">
            <div>
              <span className="info-label">Role</span>
              <span className="info-value">{job.roleCategory || "Software Development - Other"}</span>
            </div>
            <div>
              <span className="info-label">Industry Type</span>
              <span className="info-value">{job.industryType || "IT Services & Consulting"}</span>
            </div>
            <div>
              <span className="info-label">Department</span>
              <span className="info-value">{job.department || "Engineering - Software & QA"}</span>
            </div>
            <div>
              <span className="info-label">Employment Type</span>
              <span className="info-value">{job.employmentType || "Full Time, Permanent"}</span>
            </div>
            <div>
              <span className="info-label">Education (UG)</span>
              <span className="info-value">
                {job.educationUG ||
                  "B.Tech/B.E. - Bachelor of Technology / Engineering in Any Specialization"}
              </span>
            </div>
            <div>
              <span className="info-label">Education (PG)</span>
              <span className="info-value">
                {job.educationPG ||
                  "MCA in Computers, M.Tech in Computers, MS/M.Sc(Science) in Computers"}
              </span>
            </div>
          </div>
        </div>

        <div className="jobdetail-section">
          <h3>Key Skills</h3>
          <div className="jobdetail-skills">
            {skills.length === 0 && <span className="skill-pill">Not specified</span>}
            {skills.map((skill, idx) => (
              <span key={`${job._id}-detail-skill-${idx}`} className="skill-pill">
                <i className="fa-regular fa-star" /> {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
