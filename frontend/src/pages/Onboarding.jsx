import "./Onboarding.css";
import { useContext, useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout/Layout";
import { AuthContext } from "../context/AuthContext";

export default function Onboarding() {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ candidate: "", job: "" });

  const fetchData = async () => {
    if (user?.role !== "admin") return;
    const [onbRes, candRes, jobRes] = await Promise.all([
      API.get("/onboarding"),
      API.get("/candidates"),
      API.get("/jobs"),
    ]);
    setItems(onbRes.data);
    setCandidates(candRes.data);
    setJobs(jobRes.data);
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const createOnboarding = async (e) => {
    e.preventDefault();
    await API.post("/onboarding", { ...form, checklist: [{ title: "Offer letter signed" }] });
    setForm({ candidate: "", job: "" });
    fetchData();
  };

  return (
    <Layout title="Onboarding" user={user}>
      <div className="onboarding-page">
        {user?.role === "admin" ? (
          <div className="card">
            <div className="card-header">
              <h3>Start Onboarding</h3>
            </div>
            <form className="onboarding-form" onSubmit={createOnboarding}>
              <select
                className="input"
                value={form.candidate}
                onChange={(e) => setForm({ ...form, candidate: e.target.value })}
              >
                <option value="">Select Candidate</option>
                {candidates.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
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
                Start
              </button>
            </form>
          </div>
        ) : (
          <div className="card">
            <p className="access-note">Only HR admins can manage onboarding.</p>
          </div>
        )}

        {user?.role === "admin" && (
          <div className="card">
            <div className="card-header">
              <h3>Onboarding Tracker</h3>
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
                {items.map((item) => (
                  <tr key={item._id}>
                    <td>{item.candidate?.name}</td>
                    <td>{item.job?.title}</td>
                    <td>
                      <span className="badge">{item.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}
