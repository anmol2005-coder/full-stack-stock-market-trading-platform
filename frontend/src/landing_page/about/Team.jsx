import anmol from "../../assets/anmol.png";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center">Developer</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src={anmol}
            alt="Anmol Gadade"
            style={{
              borderRadius: "100%",
              width: "50%",
              aspectRatio: "1 / 1",
              objectFit: "cover",
            }}
          />
          <h4 className="mt-5">Anmol Gadade</h4>
          <h6>B.Tech CSE (AI &amp; ML) | AI-Powered Full-Stack Developer</h6>
        </div>

        <div className="col-6 p-3">
          <p>Hi 👋, I'm Anmol Gadade.</p>
          <p>
            I’m pursuing a B.Tech in CSE (AI &amp; ML) at Vishwakarma
            University, Pune (CGPA: 8.38). I enjoy turning real-world problems
            into reliable software—building scalable MERN stack applications and
            applying foundational AI and computer vision to automate workflows.
          </p>

          <p className="mb-2">
            <strong>-- Skills:</strong>
          </p>
          <ul style={{ listStyleType: "disc", paddingLeft: "1.2rem" }}>
            <li>
              <strong>Frontend:</strong> React.js, HTML, CSS, Bootstrap.
            </li>
            <li>
              <strong>Backend:</strong> Node.js, Express.js, REST APIs, JWT
              Auth, Cookies &amp; Middleware.
            </li>
            <li>
              <strong>Database:</strong> MongoDB, MySQL.
            </li>
            <li>
              <strong>AI &amp; ML:</strong> Prompt Engineering, GenAI Tools, LLM
              API Integration.
            </li>
            <li>
              <strong>Programming Languages:</strong> Python (scikit-learn,
              OpenCV, pandas, NumPy), JavaScript, DSA (Data Structures &amp;
              Algorithms).
            </li>
            <li>
              <strong>Tools &amp; Technologies:</strong> Git, GitHub, VS Code.
            </li>
          </ul>

          <p className="mt-3">
            I&apos;m passionate about learning, problem-solving, and using
            technology to make a meaningful impact. Always open to collaboration
            and new opportunities to grow!
          </p>

          <p className="mt-3">
            Connect on{" "}
            <a
              href="https://www.linkedin.com/in/anmol-gadade-22885228a"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              LinkedIn
            </a>{" "}
            /{" "}
            <a
              href="https://github.com/anmol2005-coder"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              GitHub
            </a>{" "}
            /{" "}
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{ textDecoration: "none" }}
            >
              Instagram
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
