import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ResumeUpload from "./ResumeUpload.jsx";
import ToolPage from "./ToolPage.jsx";
import OfflineNotice from "./OfflineNotice.jsx";
import { useResume } from "../Context/ResumeContext.js";
import useJobData from "../Hooks/useJobData.js";
import { rankJobs } from "../Services/jobServices.js";

function JobCard({ job }) {
  const { id, title, company, location, score, matched, missing } = job;
  return (
    <article className="tool-panel job-result-card">
      <div className="job-result-top">
        <div>
          <h3><Link to={encodeURIComponent(id)}>{title}</Link></h3>
          <p className="job-company">{company} · {location || "Location unspecified"}</p>
        </div>
        {score !== undefined && <strong className="match-score">{score}% match</strong>}
      </div>
      {matched?.length > 0 && <p><strong>Matched</strong> · {matched.join(", ")}</p>}
      {missing?.length > 0 && <p><strong>Missing required skills</strong> · {missing.join(", ")}</p>}
    </article>
  );
}

export default function JobFinder() {
  const { resume } = useResume();
  const { data: jobs, loading, offline, retry } = useJobData();
  const [query, setQuery] = useState("");

  // Typing in the filter should not repeat the more expensive ranking step.
  const ranked = useMemo(() => {
    if (!jobs) return [];
    return resume ? rankJobs(resume.text, jobs) : jobs;
  }, [jobs, resume]);

  const search = query.trim().toLowerCase();
  const visible = ranked.filter(({ title, company }) =>
    `${title} ${company}`.toLowerCase().includes(search)
  );

  return (
    <ToolPage title={<>Job <em>Finder.</em></>}
      description="Browse active jobs, or choose your resume to rank them by skill match.">
      <section className="tool-panel">
        <h2>Match jobs to your resume</h2>
        <ResumeUpload />
      </section>

      <section className="job-list" aria-labelledby="list-title">
        <h2 id="list-title">{resume ? "Best-matching jobs" : "Available jobs"}</h2>
        <label className="field-label" htmlFor="job-filter">Filter by title or company</label>
        <input id="job-filter" type="search" value={query} onChange={e => setQuery(e.target.value)} />
        {offline && <OfflineNotice onRetry={retry} />}
        {loading && <p className="status-message" role="status">Loading jobs…</p>}
        {!loading && (
          <>
            <p className="status-message" role="status">
              {jobs.length === 0 ? "No active jobs are available." :
                visible.length === 0 ? "No jobs match your filter." :
                `${visible.length} of ${jobs.length} jobs shown`}
            </p>
            {visible.map(job => <JobCard key={job.id} job={job} />)}
          </>
        )}
      </section>
    </ToolPage>
  );
}
