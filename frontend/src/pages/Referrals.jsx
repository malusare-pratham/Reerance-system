import "./Referrals.css";
import { useContext, useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout/Layout";
import { AuthContext } from "../context/AuthContext";

export default function Referrals() {
  const { user } = useContext(AuthContext);
  const [referrals, setReferrals] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    resumeUrl: "",
    job: "",
  });
  const [jobs, setJobs] = useState([]);

  const fetchData = async () => {
    if (!["admin", "employee"].includes(user?.role)) return;
    const [refRes, jobRes] = await Promise.all([API.get("/referrals"), API.get("/jobs")]);
    setReferrals(refRes.data);
    setJobs(jobRes.data);
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const submitReferral = async (e) => {
    e.preventDefault();
    await API.post("/referrals", form);
    setForm({ name: "", email: "", phone: "", resumeUrl: "", job: "" });
    fetchData();
  };

  return (
    <Layout title="Referrals" user={user}>
      <div className="referrals-page">
        {["admin", "employee"].includes(user?.role) ? (
          <>
            <div className="card">
              <div className="card-header">
                <h3>Submit Referral</h3>
              </div>
              <form className="referrals-form" onSubmit={submitReferral}>
                <input
                  className="input"
                  placeholder="Candidate Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Resume URL"
                  value={form.resumeUrl}
                  onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                />
                <select
                  className="input"
                  value={form.job}
                  onChange={(e) => setForm({ ...form, job: e.target.value })}
                >
                  <option value="">Select Job</option>
                  {jobs.map((job) => (
                    <option key={job._id} value={job._id}>
                      {job.title}
                    </option>
                  ))}
                </select>
                <button className="btn btn-primary" type="submit">
                  Submit Referral
                </button>
              </form>
            </div>

            <div className="card">
              <div className="card-header">
                <h3>Referral Tracker</h3>
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Job</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {referrals.map((ref) => (
                    <tr key={ref._id}>
                      <td>{ref.candidate?.name}</td>
                      <td>{ref.job?.title}</td>
                      <td>
                        <span className="badge">{ref.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="card">
            <p className="access-note">Only employees can submit and track referrals.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
