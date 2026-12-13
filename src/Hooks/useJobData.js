import { useEffect, useState } from "react";
import { getJob, getJobs } from "../Services/jobServices.js";
import sampleJobs from "../../backend/jobs.json";

const sampleCatalog = sampleJobs.filter(job => job.active);

export default function useJobData(jobId) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const request = jobId ? getJob(jobId, signal) : getJobs(signal);

    request.then(data => {
      if (!signal.aborted) setResult({ jobId, data, offline: false });
    }).catch(() => {
      if (signal.aborted) return;
      const data = jobId ? sampleCatalog.find(job => job.id === jobId) : sampleCatalog;
      setResult({ jobId, data, offline: true });
    });

    // Leaving a route or retrying cancels its previous request.
    return () => controller.abort();
  }, [jobId, attempt]);

  function retry() {
    setResult(null);
    setAttempt(previous => previous + 1);
  }

  const loading = !result || result.jobId !== jobId;
  return { loading, data: loading ? null : result.data, offline: !loading && result.offline, retry };
}
