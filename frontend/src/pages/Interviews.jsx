import "./Interviews.css";
import { useContext, useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout/Layout";
import { AuthContext } from "../context/AuthContext";

export default function Interviews() {
  const { user } = useContext(AuthContext);
  const [interviews, setInterviews] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [interviewers, setInterviewers] = useState([]);
  const [form, setForm] = useState({
    candidate: "",
    job: "",
    interviewer: "",
    type: "technical",
    scheduledAt: "",
    mode: "online",
  });

  const fetchData = async () => {
    const interviewRes = await API.get("/interviews");
    setInterviews(interviewRes.data);

    if (user?.role === "admin") {
      const [candidateRes, jobRes, userRes] = await Promise.all([
        API.get("/candidates"),
        API.get("/jobs"),
        API.get("/users?role=interviewer"),
      ]);
      setCandidates(candidateRes.data);
      setJobs(jobRes.data);
      setInterviewers(userRes.data);
    }
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const schedule = async (e) => {
    e.preventDefault();
    await API.post("/interviews", form);
    setForm({ candidate: "", job: "", interviewer: "", type: "technical", scheduledAt: "", mode: "online" });
    fetchData();
  };

  return (
    <Layout title="Interview Management" user={user}>
      <div className="interviews-page">
        {user?.role === "admin" && (
          <div className="card">
            <div className="card-header">
              <h3>Schedule Interview</h3>
            </div>
            <form className="interviews-form" onSubmit={schedule}>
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
              <select
                className="input"
                value={form.interviewer}
                onChange={(e) => setForm({ ...form, interviewer: e.target.value })}
              >
                <option value="">Assign Interviewer</option>
                {interviewers.map((int) => (
                  <option key={int._id} value={int._id}>
                    {int.name} ({int.role})
                  </option>
                ))}
              </select>
              <select
                className="input"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="technical">Technical</option>
                <option value="hr">HR</option>
              </select>
              <input
                className="input"
                type="datetime-local"
                value={form.scheduledAt}
                onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
              />
              <button className="btn btn-primary" type="submit">
                Schedule
              </button>
            </form>
          </div>
        )}

        {["admin", "interviewer"].includes(user?.role) ? (
          <div className="card">
            <div className="card-header">
              <h3>Interview Queue</h3>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Job</th>
                  <th>Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {interviews.map((interview) => (
                  <tr key={interview._id}>
                    <td>{interview.candidate?.name}</td>
                    <td>{interview.job?.title}</td>
                    <td>{interview.type}</td>
                    <td>
                      <span className="badge">{interview.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card">
            <p className="access-note">Only interviewers and admins can view interviews.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
