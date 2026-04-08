import "./Dashboard.css";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Layout from "../components/Layout/Layout";
import API from "../api/axios";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    candidates: 0,
    referrals: 0,
    interviews: 0,
    offers: 0,
  });
  const [loadingStats, setLoadingStats] = useState(false);

  useEffect(() => {
    const loadAdminStats = async () => {
      if (user?.role !== "admin") return;
      setLoadingStats(true);
      try {
        const res = await API.get("/dashboard/admin");
        setStats({
          candidates: res.data?.candidates ?? 0,
          referrals: res.data?.referrals ?? 0,
          interviews: res.data?.interviews ?? 0,
          offers: res.data?.offers ?? 0,
        });
      } catch (error) {
        setStats({ candidates: 0, referrals: 0, interviews: 0, offers: 0 });
      } finally {
        setLoadingStats(false);
      }
    };

    loadAdminStats();
  }, [user?.role]);

  if (user?.role === "admin") {
    return (
      <Layout title="Admin Dashboard" user={user}>
        <div className="admin-dashboard">
          <header className="admin-header">
            <h2>Admin Dashboard</h2>
            <p>Overview of your recruitment pipeline and analytics</p>
          </header>

          <section className="admin-stats-grid">
            <div className="admin-stat">
              <div>
                <p>Total Candidates</p>
                <h3>{loadingStats ? "..." : stats.candidates}</h3>
                <span>+12% from last month</span>
              </div>
              <div className="stat-icon stat-blue">
                <i className="fa-solid fa-user-group" />
              </div>
            </div>
            <div className="admin-stat">
              <div>
                <p>Total Referrals</p>
                <h3>{loadingStats ? "..." : stats.referrals}</h3>
                <span>+8% from last month</span>
              </div>
              <div className="stat-icon stat-purple">
                <i className="fa-solid fa-share-nodes" />
              </div>
            </div>
            <div className="admin-stat">
              <div>
                <p>Hired This Month</p>
                <h3>{loadingStats ? "..." : stats.interviews}</h3>
                <span>+15% from last month</span>
              </div>
              <div className="stat-icon stat-green">
                <i className="fa-solid fa-user-check" />
              </div>
            </div>
            <div className="admin-stat">
              <div>
                <p>Active Offers</p>
                <h3>{loadingStats ? "..." : stats.offers}</h3>
                <span>5 pending acceptance</span>
              </div>
              <div className="stat-icon stat-orange">
                <i className="fa-solid fa-briefcase" />
              </div>
            </div>
          </section>
        </div>
      </Layout>
    );
  }

  return (
    <div className="candidate-dashboard-wrapper">
      <Navbar
        showLinks={false}
        showAuth={false}
        showRegisterLogin={false}
        showUser
        userName={user?.name || "prathmesh"}
        userRole={user?.role || "candidate"}
      />
      <div className="candidate-dashboard">
        <>
          <header className="candidate-header">
            <h2>Application Status</h2>
            <p>Track your application progress in real-time.</p>
          </header>

          <section className="card application-card">
            <div className="application-header">
              <div>
                <h3>frontend developer</h3>
                <div className="application-company">
                  <i className="fa-regular fa-building" />
                  Devotra Infotech
                </div>
              </div>
            </div>
            <div className="application-meta">
              <span>
                <i className="fa-solid fa-briefcase" /> 5 year
              </span>
              <span>
                <i className="fa-solid fa-location-dot" /> Pune
              </span>
              <span>
                <i className="fa-solid fa-indian-rupee-sign" /> 12000
              </span>
            </div>
            <p className="application-desc">
              Experience in runtime error analysis and debugging using specialized tools Analyze
              and troubleshoot runtime errors, identify root causes, implement fixes, and
              maintain error resolution records
            </p>
            <div className="application-skills">
              {["react", "node", "html", "css"].map((skill) => (
                <span key={skill}>
                  <i className="fa-regular fa-star" /> {skill}
                </span>
              ))}
            </div>
            <div className="application-footer">
              <span>4/9/2026</span>
            </div>
          </section>

          <section className="card progress-card">
            <div className="candidate-card-header">
              <h3>Application Progress</h3>
              <p>Your current stage in the hiring process</p>
            </div>

            <div className="timeline-horizontal">
              {[
                { label: "Applied", status: "done" },
                { label: "Screening", status: "done" },
                { label: "Assessment", status: "active" },
                { label: "Interview", status: "pending" },
                { label: "Offer", status: "pending" },
                { label: "Onboarding", status: "pending" },
              ].map((step) => (
                <div
                  key={step.label}
                  className={`timeline-step ${step.status}`}
                  onClick={() => {
                    if (step.label === "Assessment") {
                      window.location.href = "/tests";
                    }
                  }}
                  role={step.label === "Assessment" ? "button" : undefined}
                  tabIndex={step.label === "Assessment" ? 0 : undefined}
                >
                  <div className="step-circle">
                    {step.status === "done" ? <i className="fa-solid fa-check" /> : null}
                    {step.status === "active" ? <i className="fa-regular fa-clock" /> : null}
                  </div>
                  <span>{step.label}</span>
                </div>
              ))}
            </div>

            <div className="assessment-cta">
              <button
                className="assessment-btn"
                onClick={() => (window.location.href = "/tests")}
              >
                Take Assessment Now
              </button>
            </div>
          </section>
        </>
      </div>
      <Footer />
    </div>
  );
}
