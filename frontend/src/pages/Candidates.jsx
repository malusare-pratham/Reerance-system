import "./Candidates.css";
import { useContext, useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout/Layout";
import { AuthContext } from "../context/AuthContext";

export default function Candidates() {
  const { user } = useContext(AuthContext);
  const [candidates, setCandidates] = useState([]);

  const fetchCandidates = async () => {
    if (!["admin", "interviewer"].includes(user?.role)) return;
    const res = await API.get("/candidates");
    setCandidates(res.data);
  };

  useEffect(() => {
    if (user) fetchCandidates();
  }, [user]);

  return (
    <Layout title="Candidates" user={user}>
      <div className="candidates-page">
        {["admin", "interviewer"].includes(user?.role) ? (
          <div className="card">
            <div className="card-header">
              <h3>Candidate Pipeline</h3>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Job</th>
                  <th>Stage</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((candidate) => (
                  <tr key={candidate._id}>
                    <td>{candidate.name}</td>
                    <td>{candidate.job?.title}</td>
                    <td>
                      <span className="badge">{candidate.currentStage}</span>
                    </td>
                    <td>{candidate.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card">
            <p className="access-note">Only admins and interviewers can view the pipeline.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
