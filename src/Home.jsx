
import { Link } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <>
      <div className="topbar">
        <p>Welcome to The Innovation International School</p>
        <p>Admissions Open 2026 – 2027</p>
      </div>

      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">T</span>
          <div>
            <h2>TIIS</h2>
            <small>THE INNOVATION SCHOOL</small>
          </div>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#academics">Academics</a>
          <a href="#life">School Life</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#admissions" className="nav-button">
          Admissions ↗
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-label">
            ✦ A PLACE TO LEARN & GROW
          </span>

          <h1>
            Inspiring Minds.
            <br />
            <span>Building Futures.</span>
          </h1>

          <p>
            Discover a learning environment where curiosity meets
            creativity and every student is inspired to reach their
            full potential.
          </p>

          <div className="hero-buttons">
            <a href="#admissions" className="primary-btn">
              Explore Admissions ↗
            </a>

            <a href="#about" className="secondary-btn">
              Discover TIIS →
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
            alt="Students learning in a classroom"
          />
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="welcome-section" id="about">
        <div className="section-heading">
          <span className="section-tag">WELCOME TO TIIS</span>

          <h2>More Than a School. A Foundation for Life.</h2>

          <p>
            Developing curious minds, strong character and lifelong learners.
          </p>
        </div>

        <div className="feature-grid" id="academics">
          {[
            ["✦", "Academic Excellence"],
            ["◈", "Creative Learning"],
            ["✧", "Personal Growth"],
          ].map(([icon, title]) => (
            <div className="feature-card" key={title}>
              <div className="feature-icon blue">{icon}</div>

              <h3>{title}</h3>

              <p>
                Encouraging students to learn, discover and achieve
                their full potential.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DIGITAL CAMPUS SECTION */}
      <section className="portal-section" id="life">
        <div className="portal-content">
          <span className="section-tag">DIGITAL CAMPUS</span>

          <h2>Your School. Your Digital Space.</h2>

          <p>
            Access your dedicated school portal and stay connected
            with the TIIS community.
          </p>

          <div className="portal-buttons">
            <Link to="/student-portal" className="portal-btn student">
              ◈ Student Portal <span className="arrow">↗</span>
            </Link>

            <Link to="/staff-portal" className="portal-btn staff">
              ▣ Staff Portal <span className="arrow">↗</span>
            </Link>

            <Link to="/admin-portal" className="portal-btn admin">
              ⚙ Admin Portal <span className="arrow">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ADMISSIONS SECTION */}
      <section className="admissions" id="admissions">
        <div>
          <span>YOUR JOURNEY STARTS HERE</span>

          <h2>Give Your Child a Brighter Tomorrow.</h2>

          <p>Join the TIIS learning community.</p>
        </div>

        <a href="#contact" className="admission-btn">
          Enquire Now ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <div className="footer-brand">
          <h2>
            TIIS<span>.</span>
          </h2>

          <p>The Innovation International School</p>
        </div>

        <div className="footer-info">
          <p>Khayaban-e-Amin, L Block, Lahore</p>

          <p>© 2026 TIIS. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Home;
