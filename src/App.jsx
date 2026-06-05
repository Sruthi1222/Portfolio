import "./App.css";

function App() {
  const skills = [
    "Java",
    "Python",
    "SQL",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "HTML",
    "CSS",
    "MySQL",
    "MongoDB",
    "Firebase",
    "Git",
    "GitHub",
    "AWS",
    "Machine Learning",
    "RAG",
    "FAISS",
    "TF-IDF",
    "OOPs",
    "DBMS"
  ];

  const projects = [
    {
      title: "Student HelpDesk Chatbot",
      desc: "AI-powered chatbot providing college information, complaint management and timetable support using Ollama and TF-IDF.",
      tech: "Python, Streamlit, SQLite, Ollama"
    },
    {
      title: "Character Counter Web Application",
      desc: "Text analysis tool with character count, word count, reading time estimation and sentence analysis.",
      tech: "HTML, CSS, JavaScript"
    },
    {
      title: "Career Recommendation System",
      desc: "ML-powered application that predicts suitable careers based on academic and personal inputs.",
      tech: "Flask, Machine Learning"
    },
    {
      title: "Course Recommendation System",
      desc: "Collaborative and content-based recommendation system.",
      tech: "Python, ML"
    }
  ];

  return (
    <div>
      <nav className="navbar">
        <h2>Sruthi Portfolio</h2>

        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section className="hero">
        <h1>Hi, I'm Sruthi Paladugu 👋</h1>

        <h2>AI & ML Student | Full Stack Developer</h2>

        <p>
          Computer Science undergraduate specializing in AI & ML,
          passionate about Full Stack Development, Machine Learning
          and Problem Solving.
        </p>

        <a href="#projects" className="btn">
          View My Work
        </a>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am currently pursuing B.Tech in Computer Science
          Engineering (AI & ML) at Prasad V Potluri Siddhartha
          Institute of Technology. I enjoy building AI-powered
          applications and modern web solutions.
        </p>
      </section>

      <section id="education" className="section">
        <h2>Education</h2>

        <div className="card">
          <h3>B.Tech CSE (AI & ML)</h3>
          <p>PVPSIT, Vijayawada</p>
          <p>2023 - 2027</p>
          <p>CGPA: 8.16</p>
        </div>

        <div className="card">
          <h3>Intermediate</h3>
          <p>94.2%</p>
        </div>

        <div className="card">
          <h3>Class X</h3>
          <p>80.4%</p>
        </div>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills">
          {skills.map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects">
          {projects.map((project, index) => (
            <div className="card" key={index}>
              <h3>{project.title}</h3>

              <p>{project.desc}</p>

              <small>{project.tech}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Achievements</h2>

        <ul className="achievement-list">
          <li>Top Team Selection in Smart India Hackathon</li>
          <li>6th Position among 62 teams in Smart Interview DSA Contest</li>
          <li>NPTEL Certifications in DAA, DBMS and ML</li>
          <li>Google Cloud Computing Foundations Certified</li>
          <li>AWS AI/ML Virtual Internship</li>
        </ul>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>

        <p>📧 sruthipaladugu54@gmail.com</p>

        <p>📱 +91 9666122696</p>

        <p>💻 GitHub: github.com/Sruthi1222</p>

        <p>🔗 LinkedIn: linkedin.com/in/sruthi-paladugu</p>

        <p>🧩 LeetCode: Paladugu Sruthi</p>
      </section>

      <footer>
        © 2026 Sruthi Paladugu | Portfolio
      </footer>
    </div>
  );
}

export default App;