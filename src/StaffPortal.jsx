
import { useState } from "react";
import "./StaffPortal.css";

function StaffPortal() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="staff-portal">
      <div className="staff-brand">
        <div className="staff-logo">TIIS</div>
        <div>
          <h2>TIIS</h2>
          <p>STAFF DIGITAL CAMPUS</p>
        </div>
      </div>

      <section className="staff-layout">
        <div className="staff-info">
          <span>✦ TEACHER & STAFF PORTAL</span>
          <h1>
            Empowering
            <br />
            <span>Those Who Inspire.</span>
          </h1>
          <p>
            Your dedicated workspace to stay connected,
            manage academic responsibilities and access
            school resources.
          </p>

          <div className="staff-benefits">
            <div>✓ Staff announcements</div>
            <div>✓ Academic resources</div>
            <div>✓ Staff workspace</div>
          </div>
        </div>

        <div className="staff-login-card">
          <div className="staff-card-icon">▣</div>
          <span>STAFF ACCESS</span>
          <h2>Welcome Back</h2>
          <p>Sign in to your staff account.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <label>Staff ID</label>
            <input
              type="text"
              placeholder="Enter your staff ID"
              required
            />

            <label>Password</label>
            <div className="staff-password">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button className="staff-submit" type="submit">
              Access Staff Portal →
            </button>
          </form>

          <small>Authorized school staff only</small>
        </div>
      </section>

      <footer className="staff-footer">
        © 2026 The Innovation International School
      </footer>
    </main>
  );
}

export default StaffPortal;
