import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import bgVideo from "./assets/school.mp4"; // place your video here

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h2>Smart School Education System</h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home video={bgVideo} />} />
        <Route
          path="/preprimary"
          element={
            <Page title="Pre Primary School" img="https://images.unsplash.com/photo-1596495577886-d920f1fb7238">
              <ul>
                <li>Age group: 2.5 – 6 years</li>
                <li>Play-based & activity-oriented learning</li>
                <li>Objectives:
                  <ul>
                    <li>Develop communication skills</li>
                    <li>Improve social & emotional growth</li>
                    <li>Encourage creativity & imagination</li>
                    <li>Build confidence & independence</li>
                  </ul>
                </li>
                <li>Classes: Play Group, Nursery, LKG, UKG</li>
                <li>Learning approach: storytelling, games, interactive activities</li>
                <li>Benefits: foundation for future learning, social skills, smooth transition to primary</li>
              </ul>
            </Page>
          }
        />
        <Route
          path="/primary"
          element={
            <Page title="Primary School" img="https://images.unsplash.com/photo-1509062522246-3755977927d7">
              <ul>
                <li>Classes: 1 to 7</li>
                <li>Objectives:
                  <ul>
                    <li>Build reading, writing & numeracy skills</li>
                    <li>Develop problem-solving & logical thinking</li>
                    <li>Encourage discipline & leadership</li>
                    <li>Promote creativity & communication</li>
                  </ul>
                </li>
                <li>Subjects: English, Maths, Science, Social Science, Computer, Art & Craft, PE & Yoga</li>
                <li>Methodology: interactive teaching, project-based learning, smart classrooms</li>
                <li>Co-curricular: sports, music, debates, science competitions</li>
              </ul>
            </Page>
          }
        />
        <Route
          path="/highschool"
          element={
            <Page title="High School" img="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f">
              <ul>
                <li>Classes: 8 to 10</li>
                <li>Objectives:
                  <ul>
                    <li>Strong subject knowledge & exam readiness</li>
                    <li>Analytical & problem-solving skills</li>
                    <li>Leadership & discipline</li>
                    <li>Career guidance & awareness</li>
                  </ul>
                </li>
                <li>Subjects: English, Maths, Science, Social Science, Computer, PE, Value Education</li>
                <li>Methodology: concept-oriented, practical labs, regular tests, mentoring</li>
                <li>Co-curricular & skill development: sports, debates, science fairs, leadership programs</li>
              </ul>
            </Page>
          }
        />
        <Route
          path="/about"
          element={
            <Page title="About Us">
              <ul>
                <li>Smart School integrates technology with traditional teaching</li>
                <li>Objectives:
                  <ul>
                    <li>Interactive & engaging learning</li>
                    <li>Digital tools & personalized learning</li>
                    <li>Prepare students for a tech-driven future</li>
                  </ul>
                </li>
                <li>Key Features: smart classrooms, e-learning, online assessments, blended learning</li>
                <li>Infrastructure: smart boards, digital labs, high-speed internet, digital library</li>
                <li>Benefits: better understanding, student engagement, efficient teaching, creative thinking</li>
              </ul>
            </Page>
          }
        />
        <Route
          path="/contact"
          element={
            <Page title="Contact Us">
              <ul>
                <li>Name: Vikas R Kadiwalad</li>
                <li>Phone: +91 9632164470</li>
                <li>Address: Hosepeti Oni, Kerur</li>
              </ul>
            </Page>
          }
        />
      </Routes>
    </>
  );
}

/* ---------------- HOME PAGE WITH VIDEO BANNER ---------------- */
function Home({ video }) {
  return (
    <>
      {/* Video Banner */}
      <section className="video-banner">
        <video className="bg-video" autoPlay muted loop playsInline>
          <source src={video} type="video/mp4" />
        </video>
        <div className="video-overlay">
          <h1>Welcome to Smart School</h1>
          <p>Empowering Education Through Smart Learning</p>
        </div>
      </section>

      {/* Cards */}
      <div className="cards">
        <Link to="/preprimary" className="card">
          <img src="https://images.unsplash.com/photo-1596495577886-d920f1fb7238" alt="Pre Primary" />
          <h3>Pre Primary</h3>
        </Link>

        <Link to="/primary" className="card">
          <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7" alt="Primary" />
          <h3>Primary School</h3>
        </Link>

        <Link to="/highschool" className="card">
          <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f" alt="High School" />
          <h3>High School</h3>
        </Link>
      </div>
    </>
  );
}

/* ---------------- PAGE COMPONENT ---------------- */
function Page({ title, children, img }) {
  return (
    <div className="page">
      <h2>{title}</h2>
      {img && <img src={img} alt={title} style={{ width: "100%", maxHeight: "300px", objectFit: "cover" }} />}
      <div>{children}</div>
    </div>
  );
}

export default App;
