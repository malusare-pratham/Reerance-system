import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Briefcase,
  ChevronRight,
  Bookmark,
  Clock,
  FileText,
  Star,
  Building2,
} from "lucide-react";
import API from "../../api/axios";
import "./MainContent.css";

const categories = [
  "Java Developer",
  "React Developer",
  "Data Analyst",
  "HR Executive",
  "Software Engineer",
  "Fresher Roles",
  "Banking Officer",
  "Internship Roles",
  "Business Analyst",
  "Supply Chain Exec",
];

export default function MainContent() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await API.get("/jobs");
        setJobs(res.data || []);
      } catch (error) {
        setJobs([]);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div className="container">
      {/* HERO */}
      <section className="hero">
        <h1>Find your dream job now</h1>
        <p>100+ jobs for you to explore</p>

        <div className="searchBar">
          <div className="input">
            <Search size={18} />
            <input placeholder="Enter skills / designations / companies" />
          </div>

          <div className="divider" />

          <div className="input">
            <select defaultValue="">
              <option value="" disabled>Select experience</option>
              <option value="0-1">0-1 years</option>
              <option value="1-3">1-3 years</option>
              <option value="3-5">3-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="10+">10+ years</option>
            </select>
          </div>

          <button>Search</button>

        </div>

        <div className="tags">
          <span>
            <Clock size={12} /> react js developer <b>55 new</b>
          </span>
          <span>
            <Clock size={12} /> intern web dev <b>7 new</b>
          </span>
          <span>
            <Clock size={12} /> ai pune fresher <b>13 new</b>
          </span>
        </div>
      </section>

      {/* CATEGORIES */}
      <div className="categories">
        {categories.map((c, i) => (
          <div key={i} className="cat">
            {c}
            <ChevronRight size={14} />
          </div>
        ))}
      </div>

      {/* JOBS */}
      <div className="jobs">
        {jobs.length === 0 && (
          <div className="empty-state">No jobs posted yet.</div>
        )}
        {jobs.map((job) => (
          <div
            key={job._id}
            className="job-card clickable"
            onClick={() => navigate(`/job-listings/${job._id}`)}
          >
            <div className="job-header">
              <div>
                <h3 className="job-title">{job.title}</h3>
                <div className="job-company-row">
                  <span className="job-company">
                    <Building2 size={14} /> {job.company || "Devotra Infotech"}
                  </span>
                </div>
              </div>
            </div>

            <div className="job-meta">
              <span>
                <Briefcase size={14} /> {job.experience || "3-6 Yrs"}
              </span>
              <span>
                <MapPin size={14} /> {job.location || "Hybrid - Pune"}
              </span>
              <span>
                <i className="fa-solid fa-indian-rupee-sign" /> {job.salary || "Not Disclosed"}
              </span>
            </div>

            <div className="job-desc">
              <FileText size={14} />{" "}
              {job.description || "We help many of our clients to build awesome end user facing applications..."}
            </div>

            <div className="job-tags">
              {(job.keySkills && job.keySkills.length > 0 ? job.keySkills : []).map(
                (skill, idx) => (
                  <span key={`${job._id}-skill-${idx}`}>
                    <Star size={12} /> {skill}
                  </span>
                )
              )}
            </div>

            <div className="job-footer">
              <span>{new Date(job.createdAt).toLocaleDateString()}</span>
              <button className="job-save">
                <Bookmark size={16} /> Save
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
