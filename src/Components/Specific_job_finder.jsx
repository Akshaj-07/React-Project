import { useRef, useState } from "react";
import ResumeUpload from "./ResumeUpload.jsx";
import Result from "./Result.jsx";
import ToolPage from "./ToolPage.jsx";
import { useResume } from "../Context/ResumeContext.js";
import { matchResumeToJob } from "../Services/jobServices.js";

export default function SpecificJobFinder() {
  const { resume } = useResume();
  const [jobText, setJobText] = useState("");
  const [error, setError] = useState("");
  const [comparison, setComparison] = useState(null);
  const descriptionField = useRef(null);
  const result = comparison && comparison.resume === resume ? comparison.result : null;

  function handleChange(event) {
    setJobText(event.target.value);
    setError("");
    setComparison(null);
  }

  function handleCompare(event) {
    event.preventDefault();
    if (!resume) return;
    if (!jobText.trim()) {
      setError("Enter the job description before comparing.");
      descriptionField.current.focus();
      return;
    }
    setComparison({ resume, result: matchResumeToJob(resume.text, jobText) });
  }

  return (
    <ToolPage title={<>Specific Job <em>Finder.</em></>}
      description="Compare the skills in your resume with the requirements of one job.">
      <section className="tool-panel">
        <h2>Your resume</h2>
        <ResumeUpload />
      </section>
      <form className="tool-panel" onSubmit={handleCompare} noValidate>
        <h2><label htmlFor="job-text">Job description</label></h2>
        <textarea id="job-text" className="job-text-input" rows={6} ref={descriptionField}
          placeholder="Paste the responsibilities and skills from the posting."
          value={jobText} onChange={handleChange} required
          aria-invalid={Boolean(error)} aria-describedby={error ? "job-error" : undefined} />
        {error && <p id="job-error" className="error-message" role="alert">{error}</p>}
        <button className="primary-button" type="submit" disabled={!resume}>
          Compare to This Job <span aria-hidden="true">→</span>
        </button>
      </form>
      {result && (result.totalSkills === 0
        ? <p className="status-message" role="status">{result.review}</p>
        : <Result title="Job Compatibility Analysis" atsScore={result.score}
            matchedSkills={result.matched} missingSkills={result.missing} review={result.review} />
      )}
    </ToolPage>
  );
}
