import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const linksByRole = {
  admin: [
    { to: "/dashboard", label: "Admin Dashboard" },
    { to: "/jobs", label: "Jobs" },
    { to: "/candidates", label: "Candidates" },
    { to: "/referrals", label: "Referrals" },
    { to: "/tests", label: "Aptitude Tests" },
    { to: "/interviews", label: "Interviews" },
    { to: "/offers", label: "Offers" },
    { to: "/onboarding", label: "Onboarding" },
  ],
  employee: [
    { to: "/dashboard", label: "Employee Dashboard" },
    { to: "/referrals", label: "My Referrals" },
    { to: "/jobs", label: "Open Jobs" },
  ],
  interviewer: [
    { to: "/dashboard", label: "Interviewer Dashboard" },
    { to: "/interviews", label: "Assigned Interviews" },
  ],
  candidate: [
    { to: "/dashboard", label: "Dashboard" },
  ],
};

export default function Sidebar({ role = "admin" }) {
  const links = linksByRole[role] || linksByRole.admin;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-dot" />
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className="sidebar-link">
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
