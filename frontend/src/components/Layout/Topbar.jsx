import "./Topbar.css";
import { useNavigate } from "react-router-dom";

export default function Topbar({ title, user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        <div className="topbar-subtitle">Welcome back to HireFlow ATS</div>
      </div>
      <div className="topbar-user">
        <div className="user-avatar">{user?.name?.[0] || "H"}</div>
        <div>
          <div className="user-name">{user?.name || "HR Admin"}</div>
          <div className="user-role">{user?.role || "admin"}</div>
        </div>
        <button className="btn btn-outline topbar-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
