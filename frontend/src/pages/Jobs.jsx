import "./Jobs.css";
import { useContext, useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout/Layout";
import { AuthContext } from "../context/AuthContext";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    department: "",
    industryType: "",
    employmentType: "",
    roleCategory: "",
    educationUG: "",
    educationPG: "",
    salary: "",
    experience: "",
    description: "",
    keySkills: [""],
    openings: 1,
  });
  const { user } = useContext(AuthContext);

  const fetchJobs = async () => {
    const res = await API.get("/jobs");
    setJobs(res.data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      keySkills: form.keySkills.map((s) => s.trim()).filter(Boolean),
    };
    await API.post("/jobs", payload);
    setForm({
      title: "",
      company: "",
      location: "",
      department: "",
      industryType: "",
      employmentType: "",
      roleCategory: "",
      educationUG: "",
      educationPG: "",
      salary: "",
      experience: "",
      description: "",
      keySkills: [""],
      openings: 1,
    });
    fetchJobs();
  };

  const updateSkill = (index, value) => {
    setForm((prev) => {
      const next = [...prev.keySkills];
      next[index] = value;
      return { ...prev, keySkills: next };
    });
  };

  const addSkill = () => {
    setForm((prev) => ({ ...prev, keySkills: [...prev.keySkills, ""] }));
  };

  const removeSkill = (index) => {
    setForm((prev) => {
      const next = prev.keySkills.filter((_, idx) => idx !== index);
      return { ...prev, keySkills: next.length ? next : [""] };
    });
  };

  return (
    <Layout title="Job Management" user={user}>
      <div className="jobs-page">
        {user?.role === "admin" && (
          <div className="card jobs-form">
            <div className="card-header">
              <h3>Create Job</h3>
            </div>
            <form className="jobs-grid" onSubmit={handleCreate}>
              <div>
                <label className="label">Job Title</label>
                <input
                  className="input"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Frontend Engineer"
                />
              </div>
              <div>
                <label className="label">Company</label>
                <input
                  className="input"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="HireFlow"
                />
              </div>
              <div>
                <label className="label">Location</label>
                <input
                  className="input"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Pune"
                />
              </div>
              <div>
                <label className="label">Department</label>
                <input
                  className="input"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  placeholder="Engineering"
                />
              </div>
              <div>
                <label className="label">Industry Type</label>
                <input
                  className="input"
                  value={form.industryType}
                  onChange={(e) => setForm({ ...form, industryType: e.target.value })}
                  placeholder="IT Services & Consulting"
                />
              </div>
              <div>
                <label className="label">Employment Type</label>
                <input
                  className="input"
                  value={form.employmentType}
                  onChange={(e) => setForm({ ...form, employmentType: e.target.value })}
                  placeholder="Full Time, Permanent"
                />
              </div>
              <div>
                <label className="label">Role Category</label>
                <input
                  className="input"
                  value={form.roleCategory}
                  onChange={(e) => setForm({ ...form, roleCategory: e.target.value })}
                  placeholder="Software Development"
                />
              </div>
              <div>
                <label className="label">Education (UG)</label>
                <input
                  className="input"
                  value={form.educationUG}
                  onChange={(e) => setForm({ ...form, educationUG: e.target.value })}
                  placeholder="B.Tech/B.E. - Any Specialization"
                />
              </div>
              <div>
                <label className="label">Education (PG)</label>
                <input
                  className="input"
                  value={form.educationPG}
                  onChange={(e) => setForm({ ...form, educationPG: e.target.value })}
                  placeholder="MCA / M.Tech / MS/M.Sc(Science)"
                />
              </div>
              <div>
                <label className="label">Experience</label>
                <input
                  className="input"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  placeholder="2-4 years"
                />
              </div>
              <div>
                <label className="label">Salary</label>
                <input
                  className="input"
                  value={form.salary}
                  onChange={(e) => setForm({ ...form, salary: e.target.value })}
                  placeholder="Not disclosed / 8-12 LPA"
                />
              </div>
              <div>
                <label className="label">Openings</label>
                <input
                  className="input"
                  type="number"
                  min="1"
                  value={form.openings}
                  onChange={(e) => setForm({ ...form, openings: Number(e.target.value) })}
                  placeholder="1"
                />
              </div>
              <div>
                <label className="label">Description</label>
                <input
                  className="input"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Build ATS UI"
                />
              </div>
              <div className="full-row">
                <label className="label">Key Skills</label>
                <div className="skills-list">
                  {form.keySkills.map((skill, idx) => (
                    <div className="skill-row" key={`skill-${idx}`}>
                      <input
                        className="input"
                        value={skill}
                        onChange={(e) => updateSkill(idx, e.target.value)}
                        placeholder="React.js"
                      />
                      <button
                        type="button"
                        className="skill-remove"
                        onClick={() => removeSkill(idx)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <div className="skills-actions">
                    <button type="button" className="skill-add" onClick={addSkill}>
                      + Add Skill
                    </button>
                    <button className="btn btn-primary create-btn-inline" type="submit">
                      Create Job
                    </button>
                  </div>
                </div>
              </div>
              <div />
            </form>
          </div>
        )}

        <div className="card">
          <div className="card-header">
            <h3>Open Positions</h3>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Department</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td>{job.title}</td>
                  <td>{job.department || "-"}</td>
                  <td>{job.location || "-"}</td>
                  <td>
                    <span className="badge">{job.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
