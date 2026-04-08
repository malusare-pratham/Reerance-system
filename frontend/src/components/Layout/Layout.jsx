import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "./Layout.css";

export default function Layout({ children, title, user }) {
  return (
    <div className="app-shell">
      <Sidebar role={user?.role} />
      <div className="layout-main">
        <Topbar title={title} user={user} />
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}
