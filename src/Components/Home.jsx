import { Link } from "react-router-dom";
const features = [
  {
    id: "quick-scan",
    title: "Quick Scan",
    description:
      "Check your resume for spelling mistakes, formatting issues, missing sections, and areas that need improvement.",
    icon: "✳",
    action: "Analyze resume",
  },
  {
    id: "job-finder",
    title: "Job Finder",
    description:
      "Discover suitable opportunities and get a ranked list of jobs based on the skills in your resume.",
    icon: "⌕",
    action: "Find matching jobs",
  },
  {
    id: "specific-job",
    title: "Specific Job Finder",
    description:
      "Compare your resume against a specific job description to identify matching skills and missing requirements.",
    icon: "◎",
    action: "Check job compatibility",
  },
];

function Home() {
  return (
    <section className="analyze-hero">
      <h1>
        Make your resume
        <br />
        <span>work for you.</span>
      </h1>

      <p className="hero-description">
        Understand your strengths, discover relevant opportunities,
        and prepare your resume for the roles you want.
      </p>

      <h2 className="workflow-heading">What would you like to do?</h2>

      <nav className="feature-grid" aria-label="Choose a workflow">
        {features.map((feature) => (
          <Link
            key={feature.id}
            to={`/${feature.id}`}
            className="feature-card"
          >
            <span className="feature-icon" aria-hidden="true">{feature.icon}</span>

            <h3>{feature.title}</h3>

            <p className="feature-description">
              {feature.description}
            </p>

            <div className="card-action">
              <span>{feature.action}</span>
              <span className="action-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </Link>
        ))}
      </nav>

      <div className="privacy-note">
        <span aria-hidden="true">◇</span>
        <p>
          Choose a resume once and use it in all three tools. Your resume stays in this tab and clears when you refresh.
        </p>
      </div>
    </section>
  );
}

export default Home;
