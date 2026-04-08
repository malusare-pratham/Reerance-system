import "./JobListings.css";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function JobListings() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await API.get("/jobs");
      setJobs(res.data || []);
    };
    fetchJobs();
  }, []);

  return (
    <div className="joblistings-wrapper">
      <Navbar />
      <div className="joblistings-page">
        <div className="joblistings-header">
          <h2>Job Listings</h2>
          <p>Explore open roles and apply quickly</p>
        </div>

        <div className="joblistings-grid">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="joblistings-card"
              onClick={() => navigate(`/job-listings/${job._id}`)}
            >
              <div className="joblistings-top">
                <div>
                  <h3>{job.title}</h3>
                  <p>{job.company || "Devotra Infotech"}</p>
                </div>
              </div>
            <div className="joblistings-meta">
              <span>{job.experience || "3-6 Years"}</span>
              <span>{job.location || "Pune, Gurugram"}</span>
              <span>
                <i className="fa-solid fa-indian-rupee-sign" /> {job.salary || "Not Disclosed"}
              </span>
            </div>
            {job.keySkills?.length > 0 && (
              <div className="joblistings-skills">
                {job.keySkills.map((skill, idx) => (
                  <span key={`${job._id}-list-skill-${idx}`}>
                    <i className="fa-regular fa-star" /> {skill}
                  </span>
                ))}
              </div>
            )}
            <div className="joblistings-footer">
              <span>Posted: {new Date(job.createdAt).toLocaleDateString()}</span>
              <div className="joblistings-actions">
                <button className="apply-outline">
                  <span className="btn-text-full">Register to apply</span>
                  <span className="btn-text-short">Register</span>
                </button>
                <button className="apply-primary">
                  <span className="btn-text-full">Login to apply</span>
                  <span className="btn-text-short">Login</span>
                </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
