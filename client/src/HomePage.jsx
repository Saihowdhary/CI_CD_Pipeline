import { Link } from "react-router-dom";
import "./Login.css";

function HomePage() {
  return (
    <main className="home-page">
      <header className="home-header">
        <Link className="login-brand" to="/" aria-label="Pulse home">
          <span className="brand-mark" aria-hidden="true">P</span>
          <span>pulse</span>
        </Link>
        <nav className="home-nav" aria-label="Account">
          <Link className="home-signin" to="/login">Sign in</Link>
          <Link className="home-signup" to="/register">Get started <span aria-hidden="true">→</span></Link>
        </nav>
      </header>

      <section className="home-hero">
        <div className="home-copy">
          <span className="eyebrow"><span className="status-dot" /> WORK, IN A GOOD RHYTHM</span>
          <h1>Make good work<br />feel <span>effortless.</span></h1>
          <p>One calm, connected place for your team to find focus, share progress, and keep things moving.</p>
          <div className="home-actions">
            <Link className="home-signup" to="/register">Create your account <span aria-hidden="true">→</span></Link>
            <Link className="home-learn" to="/login">I already have an account</Link>
          </div>
          <div className="home-trust">
            <span className="status-dot" />
            <span>All systems operational</span>
            <span className="status-divider" />
            <span>Ready for your team</span>
          </div>
        </div>

        <div className="workspace-preview" aria-label="Pulse workspace preview">
          <div className="preview-topbar">
            <span className="preview-mark">P</span>
            <span className="preview-workspace">Studio team <span aria-hidden="true">⌄</span></span>
            <span className="preview-avatar">A</span>
          </div>
          <div className="preview-content">
            <span className="preview-date">MONDAY, 9:41 AM</span>
            <h2>Good morning, Alex <span aria-hidden="true">✦</span></h2>
            <p>Here’s what’s happening with your team.</p>

            <div className="preview-stats">
              <div className="preview-stat">
                <span>IN PROGRESS</span>
                <strong>08</strong>
                <small><i className="stat-line stat-blue" /> Projects moving</small>
              </div>
              <div className="preview-stat">
                <span>COMPLETED</span>
                <strong>24</strong>
                <small><i className="stat-line stat-green" /> This month</small>
              </div>
            </div>

            <div className="preview-task">
              <div className="task-icon">✦</div>
              <div className="task-details">
                <strong>Website refresh</strong>
                <span>Design · Due today</span>
              </div>
              <span className="task-status">On track</span>
            </div>
            <div className="preview-task">
              <div className="task-icon task-icon-purple">↗</div>
              <div className="task-details">
                <strong>Launch planning</strong>
                <span>Marketing · Due Friday</span>
              </div>
              <span className="task-status">In progress</span>
            </div>
          </div>
          <div className="preview-live"><span className="status-dot" /> Workspace up to date</div>
        </div>
      </section>

      <footer className="home-footer">
        <span>© 2025 Pulse. Built for better work.</span>
        <span>Small steps. Shared momentum.</span>
      </footer>
    </main>
  );
}

export default HomePage;
