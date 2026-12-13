import { parseResume, extractSkills } from "../Utils/resumeParser.js";
import { matchJobs } from "../Utils/jobMatcher.js";

const API = "/api/jobs";

// Handle API responses
async function handleResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// The client only sends requests for jobs. Resume text stays in the browser.
export async function getJobs(signal) {
  const response = await fetch(API, { signal });
  const data = await handleResponse(response);
  if (!Array.isArray(data.jobs)) throw new Error("Invalid job list.");
  return data.jobs;
}

export async function getJob(id, signal) {
  const response = await fetch(`${API}/${encodeURIComponent(id)}`, { signal });
  if (response.status === 404 && response.headers.get("content-type")?.includes("application/json")) {
    return null;
  }
  const data = await handleResponse(response);
  if (data.job?.id !== id) throw new Error("Invalid job details.");
  return data.job;
}

// Add a job
export async function addJob(job) {
  const response = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(job)
  });

  return handleResponse(response);
}

// Update a job
export async function updateJob(id, changes) {
  const response = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes)
  });

  return handleResponse(response);
}

// Delete a job
export async function deleteJob(id) {
  const response = await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  return handleResponse(response);
}

// Include skills from the current catalog, even when a new role adds a new skill.
export function rankJobs(resumeText, jobs) {
  const skills = jobs.flatMap(({ requiredSkills = [], preferredSkills = [] }) => [
    ...requiredSkills, ...preferredSkills
  ]);
  return matchJobs(parseResume(resumeText, ...skills), jobs);
}

// Compare resume directly against a specific job description
export function matchResumeToJob(resumeText, jobText) {
  const resumeSkills = new Set(
    (extractSkills(resumeText) || []).map(s => s.toLowerCase().trim())
  );
  const jobSkills = extractSkills(jobText) || [];

  const matched = jobSkills.filter(skill =>
    resumeSkills.has(skill.toLowerCase().trim())
  );
  const missing = jobSkills.filter(skill =>
    !resumeSkills.has(skill.toLowerCase().trim())
  );

  const totalSkills = jobSkills.length;
  const score = totalSkills > 0
    ? Math.round((matched.length / totalSkills) * 100)
    : 0;

  let review;
  if (totalSkills === 0) {
    review = "No tracked skills were detected in the job description. Try adding explicit skill keywords.";
  } else if (score >= 90) {
    review = "Outstanding! Your resume shows high alignment with the required skills.";
  } else if (score >= 75) {
    review = "Strong match! You meet most key requirements with only minor skill gaps.";
  } else if (score >= 50) {
    review = "Moderate match. Highlighting the missing skills can boost your chances significantly.";
  } else {
    review = "Low match for this role. Consider acquiring or highlighting the key missing skills.";
  }

  return {
    score,
    matched,
    missing,
    totalSkills,
    review
  };
}
