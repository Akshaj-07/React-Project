import { Link, useParams } from "react-router-dom";
import useJobData from "../Hooks/useJobData.js";
import OfflineNotice from "./OfflineNotice.jsx";

export default function JobDetails() {
  const { jobId } = useParams();
  const { data: job, loading, offline, retry } = useJobData(jobId);

  return (
    <section className="tool-page">
      <Link className="back-link" to="/job-finder">← All jobs</Link>
      {offline && <OfflineNotice onRetry={retry} />}
      {loading && <p className="status-message" role="status">Loading job details…</p>}
      {!loading && !job && (
        <h1>{offline ? "Job unavailable in the sample catalog" : "Job not found"}</h1>
      )}
      {job && (
        <article>
          <header className="tool-title-block">
            <p className="eyebrow">{job.company}</p>
            <h1>{job.title}</h1>
            <p>{[job.location, job.employmentType].filter(Boolean).join(" · ")}</p>
          </header>
          <section className="tool-panel job-description">
            <h2>About the role</h2>
            <p>{job.description || "No description provided."}</p>
            <dl>
              <dt>Required skills</dt><dd>{job.requiredSkills.join(", ") || "None listed"}</dd>
              <dt>Preferred skills</dt><dd>{job.preferredSkills?.join(", ") || "None listed"}</dd>
              <dt>Education</dt><dd>{job.degreeRequirements?.join(", ") || "Not specified"}</dd>
              <dt>Experience</dt><dd>{job.experienceYears == null ? "Not specified" :
                job.experienceYears === 0 ? "Open to beginners" : `${job.experienceYears} years`}</dd>
            </dl>
          </section>
        </article>
      )}
    </section>
  );
}
