
import "./AdminPortal.css";
import { Link } from "react-router-dom";

function AdminPortal() {
  const stats = [
    ["👨‍🎓", "Total Students", "850", "+12%"],
    ["👩‍🏫", "Total Teachers", "48", "+5%"],
    ["📋", "Attendance Today", "94%", "Active"],
    ["📝", "New Admissions", "36", "2026–27"],
  ];

  const modules = [
    ["👨‍🎓", "Student Management", "Manage student records"],
    ["👩‍🏫", "Staff Management", "Manage teachers and staff"],
    ["📅", "Attendance", "Monitor daily attendance"],
    ["📚", "Academics", "Classes and subjects"],
    ["📢", "Announcements", "Publish school notices"],
    ["📊", "Reports", "View academic reports"],
  ];

  return (
    <main className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-logo">TIIS</div>
          <div>
            <h2>TIIS</h2>
            <small>ADMINISTRATION</small>
          </div>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="admin-nav">
          <a className="active" href="#dashboard">▦ Dashboard</a>
          <a href="#modules">♙ Students</a>
          <a href="#modules">♧ Staff Members</a>
          <a href="#modules">▣ Attendance</a>
          <a href="#modules">▤ Academics</a>
          <a href="#modules">⚙ Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <span>TIIS DIGITAL CAMPUS</span>
          <p>Management Workspace</p>
        </div>
      </aside>

      <section className="admin-main" id="dashboard">
        <header className="admin-header">
          <div>
            <span>ADMINISTRATION / OVERVIEW</span>
            <h1>Dashboard Overview</h1>
            <p>Welcome to your school management workspace.</p>
          </div>
          <div className="admin-profile">
            <div className="profile-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>School Management</small>
            </div>
          </div>
        </header>

        <div className="admin-welcome">
          <div>
            <span>THE INNOVATION INTERNATIONAL SCHOOL</span>
            <h2>Manage. Inspire. Lead.</h2>
            <p>Your school management overview at a glance.</p>
          </div>
          <div className="welcome-symbol">TIIS</div>
        </div>

        <div className="admin-stats">
          {stats.map(([icon, title, number, note]) => (
            <div className="admin-stat-card" key={title}>
              <div className="stat-top">
                <span>{icon}</span>
                <small>{note}</small>
              </div>
              <h2>{number}</h2>
              <p>{title}</p>
            </div>
          ))}
        </div>

        <section className="admin-modules" id="modules">
          <div className="modules-heading">
            <div>
              <span>MANAGEMENT TOOLS</span>
              <h2>School Administration</h2>
            </div>
            <span className="module-count">06 MODULES</span>
          </div>

         
<div className="module-grid">
  {modules.map(([icon, title, description]) => (
    <Link
      to={title === "Student Management" ? "/student-management" : "#"}
      className="module-card"
      key={title}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="module-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span>Explore Module →</span>
    </Link>
  ))}
</div>

        </section>

        <footer className="admin-footer">
          © 2026 The Innovation International School · Admin Demo
        </footer>
      </section>
    </main>
  );
}

export default AdminPortal;
