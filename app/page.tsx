export default function Home() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        /* THINNER HEADER */
        .header {
          background: slateblue;
          color: white;
          padding: 8px 20px;
        }

        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 14px;
          font-weight: bold;
        }

        .nav-list {
          list-style: none;
          display: flex;
          gap: 12px;
          font-size: 13px;
        }

        .nav-list a {
          color: white;
          text-decoration: none;
        }

        .home {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px 20px;
        }

        .home-content {
          max-width: 700px;
        }

        .home h1 {
          font-size: 32px;
          margin-bottom: 10px;
        }

        .home h3 {
          margin-bottom: 10px;
          color: gray;
        }

        .home p {
          margin-bottom: 20px;
          line-height: 1.5;
        }

        .btn {
          display: inline-block;
          padding: 10px 20px;
          background: black;
          color: white;
          text-decoration: none;
          border-radius: 5px;
        }

        .title {
          text-align: center;
          margin: 40px 0 20px;
        }

        .container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          padding: 20px;
        }

        .card {
          background: #f4f4f4;
          padding: 15px;
          border-radius: 10px;
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          padding: 20px;
        }

        .skill {
          background: #ddd;
          padding: 10px 15px;
          border-radius: 20px;
        }

        footer {
          text-align: center;
          padding: 10px;
          background: slateblue;
          color: white;
        }

        /* RESUME FIX */
        .resume-box {
          max-width: 850px;
          margin: auto;
          background: slateblue;
          padding: 25px;
          border-radius: 10px;
          line-height: 1.6;
        }

        .resume-box h3 {
          margin-top: 15px;
          color: slateblue;
        }
      `}</style>

      <main>
        {/* HEADER */}
        <header className="header">
          <nav className="nav">
            <div className="logo">Franzine&apos;s Portfolio</div>
            <ul className="nav-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#achievements">Achievements</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#resume">Resume</a></li>
              <li><a href="#education">Education</a></li>
            </ul>
          </nav>
        </header>

        {/* HOME */}
        <section className="home" id="home">
          <div className="home-content">
            <h1>Hello, I&apos;m Franzine</h1>
            <h3>IT Student | Future Web Developer</h3>
            <p>
              Welcome to my personal portfolio website. I am passionate about technology,
              web design, and programming. I enjoy learning new skills and improving my knowledge in IT.
            </p>

            <a href="#skills" className="btn">Explore More</a>
          </div>
        </section>

        {/* ACHIEVEMENTS (REMOVED TIME MANAGEMENT) */}
        <section id="achievements">
          <h1 className="title">My Achievements</h1>
          <div className="container">
            <div className="card"><h3>Academic Achievement</h3><p>Maintained good academic performance.</p></div>
            <div className="card"><h3>Web Design Projects</h3><p>Created HTML and CSS websites.</p></div>
            <div className="card"><h3>Leadership & Teamwork</h3><p>Participated in group activities.</p></div>
            <div className="card"><h3>Programming Activities</h3><p>Completed coding exercises and projects.</p></div>
            <div className="card"><h3>Creative Design</h3><p>Designed simple UI layouts and interfaces.</p></div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <h1 className="title">My Skills</h1>
          <div className="skills-list">
            <div className="skill">HTML</div>
            <div className="skill">CSS</div>
            <div className="skill">JavaScript</div>
            <div className="skill">Web Design</div>
            <div className="skill">Responsive Design</div>
            <div className="skill">Communication</div>
            <div className="skill">Problem Solving</div>
            <div className="skill">Teamwork</div>
            <div className="skill">Creativity</div>
            <div className="skill">Critical Thinking</div>
            <div className="skill">Computer Literacy</div>
            <div className="skill">Editing</div>
          </div>
        </section>

        {/* RESUME (COMPLETE CONTENT - NOT EMPTY) */}
        <section id="resume">
          <h1 className="title">My Resume</h1>

          <div className="resume-box">
            <h3>Personal Information</h3>
            <p><strong>Name:</strong> Franzine</p>
            <p><strong>Address:</strong> Philippines</p>
            <p><strong>Email:</strong> franzine@email.com</p>
            <p><strong>Phone:</strong> 09XX-XXX-XXXX</p>

            <h3>Objective</h3>
            <p>
              To obtain opportunities in the field of Information Technology where I can apply my skills in web development,
              programming, and problem-solving while continuously learning and improving.
            </p>

            <h3>Education</h3>
            <p>
              Bachelor of Science in Information Technology<br />
              Asian Institute of Technology and Education (AITE)
            </p>

            <h3>Skills</h3>
            <p>
              HTML, CSS, JavaScript, Web Design, Problem Solving, Communication, Teamwork, Creativity
            </p>

            <h3>Experience</h3>
            <p>
              Developed school projects such as websites, UI designs, and basic programming activities.
            </p>

            <h3>Character Reference</h3>
            <p>
              Available upon request.
            </p>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education">
          <h1 className="title">Educational Background</h1>
          <div className="container">
            <div className="card"><h3>Elementary</h3><p>Child formation Center of Santa Rosa Laguna</p></div>
            <div className="card"><h3>Junior High School</h3><p>Lusacan National HIgh School</p></div>
            <div className="card"><h3>Senior High School</h3><p>Asian Institure of Technology and Education</p></div>
            <div className="card"><h3>College</h3><p>Pamantasan ng Lungsod ng San Pablo</p></div>
          </div>
        </section>

        {/* FOOTER */}
        <footer>
          &copy; 2026 Franzine&apos;s Portfolio | All Rights Reserved
        </footer>
      </main>
    </>
  );
}