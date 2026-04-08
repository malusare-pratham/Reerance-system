import "./Offers.css";
import { useContext, useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout/Layout";
import { AuthContext } from "../context/AuthContext";

export default function Offers() {
  const { user } = useContext(AuthContext);
  const [offers, setOffers] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    candidate: "",
    job: "",
    salary: "",
    joiningDate: "",
    notes: "",
  });

  const fetchData = async () => {
    if (user?.role !== "admin") return;
    const [offerRes, candRes, jobRes] = await Promise.all([
      API.get("/offers"),
      API.get("/candidates"),
      API.get("/jobs"),
    ]);
    setOffers(offerRes.data);
    setCandidates(candRes.data);
    setJobs(jobRes.data);
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const createOffer = async (e) => {
    e.preventDefault();
    await API.post("/offers", form);
    setForm({ candidate: "", job: "", salary: "", joiningDate: "", notes: "" });
    fetchData();
  };

  return (
    <Layout title="Offer Management" user={user}>
      <div className="offers-page">
        {user?.role === "admin" ? (
          <div className="card">
            <div className="card-header">
              <h3>Create Offer</h3>
            </div>
            <form className="offers-form" onSubmit={createOffer}>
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
              <input
                className="input"
                placeholder="Salary"
                value={form.salary}
                onChange={(e) => setForm({ ...form, salary: e.target.value })}
              />
              <input
                className="input"
                type="date"
                value={form.joiningDate}
                onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
              />
              <input
                className="input"
                placeholder="Notes"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
              <button className="btn btn-primary" type="submit">
                Send Offer
              </button>
            </form>
          </div>
        ) : (
          <div className="card">
            <p className="access-note">Only HR admins can view offers.</p>
          </div>
        )}

        {user?.role === "admin" && (
          <div className="card">
            <div className="card-header">
              <h3>Offers</h3>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Job</th>
                  <th>Salary</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {offers.map((offer) => (
                  <tr key={offer._id}>
                    <td>{offer.candidate?.name}</td>
                    <td>{offer.job?.title}</td>
                    <td>{offer.salary}</td>
                    <td>
                      <span className="badge">{offer.status}</span>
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
