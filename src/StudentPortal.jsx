
import { useState } from "react";
import "./StudentPortal.css";

function StudentPortal() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="student-portal">
      <div className="portal-brand">
        <div className="portal-logo">TIIS</div>
        <div>
          <h2>TIIS</h2>
          <p>THE INNOVATION INTERNATIONAL SCHOOL</p>
        </div>
      </div>

      <section className="login-layout">
        <div className="login-info">
          <span className="portal-tag">STUDENT DIGITAL CAMPUS</span>

          <h1>
            Your Learning.
            <br />
            <span>Your Future.</span>
          </h1>

          <p>
            Welcome to your digital learning space.
            Access your academic information and stay
            connected with your school community.
          </p>

          <div className="portal-benefits">
            <div>✓ Academic information</div>
            <div>✓ School announcements</div>
            <div>✓ Learning resources</div>
          </div>
        </div>

        <div className="login-card">
          <div className="login-icon">✦</div>

          <span className="login-welcome">WELCOME BACK</span>
          <h2>Student Login</h2>
          <p className="login-subtitle">
            Sign in to access your student portal.
          </p>

          <form onSubmit={(e) => e.preventDefault()}>
            <label>Student ID</label>
            <input
              type="text"
              placeholder="Enter your student ID"
              required
            />

            <label>Password</label>
            <div className="password-field">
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

            <button className="login-submit" type="submit">
              Sign In <span>→</span>
            </button>
          </form>

          <p className="login-note">
            Demo interface · School credentials required
          </p>
        </div>
      </section>

      <footer className="portal-footer">
        © 2026 The Innovation International School
        <span>Learning Today · Leading Tomorrow</span>
      </footer>
    </main>
  );
}

export default StudentPortal;
