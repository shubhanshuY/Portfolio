import { useEffect } from "react";
import "./index.css";

function App() {
  // --- scroll fade animation ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-inner">
          <div className="nav-logo">&lt;Shubhanshu Yadav /&gt;</div>
          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#internship">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="main">
        {/* HERO SECTION */}
        <section id="home" className="section hero fade-section" data-animate>
          <div className="hero-inner">
            {/* left photo */}
            <div className="hero-left">
              <div className="hero-photo-wrap">
                <img src="/profile.jpg" alt="Shubhanshu Yadav" className="hero-photo" />
                <div className="hero-photo-glow" />
              </div>
            </div>

            {/* right text */}
            <div className="hero-right">
              <p className="eyebrow">HELLO, I&apos;M</p>
              <h1 className="hero-title">
                <span className="gold-text">Shubhanshu </span>Yadav
              </h1>
              <p className="hero-subtitle">AI & ML Engineer | Full-Stack Developer</p>
              <p className="hero-description">
                Building intelligent systems that merge data-driven insights with real-world functionality.  
                Passionate about creating scalable AI-based solutions, GenAI apps, and REST API-driven products.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">View Work</a>
                <a href="#contact" className="btn btn-outline">Connect</a>
              </div>

              <div className="hero-links">
                <a href="https://linkedin.com/in/shubhanshuyadav20" target="_blank" rel="noreferrer" className="social-link">
                  <span className="social-icon">in</span>
                  LinkedIn
                </a>
                <a href="https://github.com/shubhanshuY" target="_blank" rel="noreferrer" className="social-link">
                  <span className="social-icon">&lt;/&gt;</span>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="section fade-section" data-animate>
          <div className="section-header">
            <p className="eyebrow gold-text-small">About</p>
            <h2 className="section-title">
              About <span className="gold-text">Me</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              I’m a Computer Science graduate focused on Artificial Intelligence, Machine Learning, and REST API development.  
              I enjoy turning data and logic into real-world intelligent systems.
            </p>
            <p>
              Experienced with Scikit-learn, Streamlit, and FastAPI for ML model integration and deployment.  
              Skilled in data preprocessing, feature engineering, and model evaluation.
            </p>
            <p>
              Currently exploring LLMs, Computer Vision, and AI-driven automation projects.
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section fade-section" data-animate>
          <div className="section-header">
            <p className="eyebrow gold-text-small">Portfolio</p>
            <h2 className="section-title">
              Selected <span className="gold-text">Projects</span>
            </h2>
          </div>

          <div className="project-grid">
            <ProjectCard
              title="SoundMind VSR (Video Speech Recognition)"
              desc="CNN–LSTM model for lip-reading and speech prediction from silent videos."
              tech="TensorFlow · OpenCV · Deep Learning"
            />
            <ProjectCard
              title="Real Estate Price Prediction"
              desc="Linear Regression model predicting housing prices with optimized feature engineering."
              tech="Python · Pandas · Scikit-learn"
            />
            <ProjectCard
              title="WeatherPulse"
              desc="Weather web app using REST API for real-time data visualization."
              tech="JavaScript · REST API · Bootstrap"
            />
            <ProjectCard
              title="Healthcare Prediction System"
              desc="Predicts diabetes risk using Logistic Regression and Streamlit deployment."
              tech="Python · Scikit-learn · Streamlit"
            />
          </div>
        </section>

        {/* INTERNSHIP */}
        <section id="internship" className="section fade-section" data-animate>
          <div className="section-header">
            <p className="eyebrow gold-text-small">Experience</p>
            <h2 className="section-title">
              Internship <span className="gold-text">Experience</span>
            </h2>
          </div>

          <div className="about-content">
            <h3 className="project-title">AI Intern — AICTE (Oct – Dec 2024)</h3>
            <p>
              Developed and tested ML models such as Naive Bayes and Logistic Regression, achieving ~91% accuracy.  
              Applied TF-IDF vectorization and cross-validation to improve robustness and reduce overfitting.
            </p>
            <p>
              Designed visualizations using Matplotlib and Seaborn to enhance model interpretability and reporting efficiency by 20%.
            </p>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section fade-section" data-animate>
          <div className="section-header">
            <p className="eyebrow gold-text-small">Technical Stack</p>
            <h2 className="section-title">
              My <span className="gold-text">Skills</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              <strong>Languages :</strong> Python, C++, SQL, JavaScript, HTML, CSS  
              <br />
              <strong>Frameworks :</strong> REST APIs, Streamlit, Scikit-learn, Machine Learning, Deep Learning  
              <br />
              <strong>Tools :</strong> VS Code, Git/GitHub, Postman, Colab, Data Visualization  
              <br />
              <strong>Core :</strong> DSA, OS, OOP, SDLC, API Development, AI/ML
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section fade-section" data-animate>
          <div className="section-header">
            <p className="eyebrow gold-text-small">Contact</p>
            <h2 className="section-title">
              Contact <span className="gold-text">Me</span>
            </h2>
          </div>

          <div className="contact-grid">
            <div className="contact-text">
              <p>
                Interested in collaborating or discussing AI, ML or backend projects?  
                Use the form below or connect directly via LinkedIn or GitHub.
              </p>
              <div className="contact-links">
                <a
                  href="https://linkedin.com/in/shubhanshuY"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <span className="social-icon">in</span> LinkedIn
                </a>
                <a
                  href="https://github.com/shubhanshuyadav20"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <span className="social-icon">&lt;/&gt;</span> GitHub
                </a>
              </div>
            </div>

            <div className="contact-form-wrap">
              <form
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thanks for reaching out! I’ll get back to you soon.");
                  e.currentTarget.reset();
                }}
              >
                <label>
                  <span>Your Name</span>
                  <input type="text" required />
                </label>
                <label>
                  <span>Your Email</span>
                  <input type="email" required />
                </label>
                <label>
                  <span>Message</span>
                  <textarea rows="4" required />
                </label>
                <button type="submit" className="btn btn-primary full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Shubhanshu Yadav · Portfolio
      </footer>
    </div>
  );
}

function ProjectCard({ title, desc, tech }) {
  return (
    <article className="project-card">
      <h3 className="project-title">{title}</h3>
      <p className="project-desc">{desc}</p>
      <p className="project-tech">{tech}</p>
    </article>
  );
}

export default App;
