import { extractSkills } from "./resumeParser.js";

// Alias extractSkills as detectSkills for backward compatibility
export const detectSkills = extractSkills;

function normalize(skill) {
  return String(skill).toLowerCase().trim();
}

export function matchJobs(resume, jobs) {
  const resumeSkills = new Set(
    (resume?.skills || []).map(normalize)
  );

  const results = jobs
    .filter(job => job.active !== false)
    .map(job => {
      const required = job.requiredSkills || [];
      const preferred = job.preferredSkills || [];

      const matchedRequired = required.filter(skill =>
        resumeSkills.has(normalize(skill))
      );

      const matchedPreferred = preferred.filter(skill =>
        resumeSkills.has(normalize(skill))
      );

      const missingRequired = required.filter(skill =>
        !resumeSkills.has(normalize(skill))
      );

      // Use an 80:20 split when both groups are listed.
      const requiredWeight = required.length ? 80 : 0;
      const preferredWeight = preferred.length ? 20 : 0;
      const possible = requiredWeight + preferredWeight;
      const earned = (matchedRequired.length / (required.length || 1)) * requiredWeight
        + (matchedPreferred.length / (preferred.length || 1)) * preferredWeight;
      const score = possible ? Math.round(100 * earned / possible) : 0;

      const allMatched = [
        ...matchedRequired,
        ...matchedPreferred
      ];

      return {
        id: job.id,
        jobId: job.id,
        title: job.title,
        company: job.company,
        location: job.location || "Not specified",
        score,
        matchScore: score,
        matched: allMatched,
        matchedSkills: allMatched,
        missing: missingRequired,
        missingRequiredSkills: missingRequired
      };
    });

  return results.sort(
    (a, b) => b.score - a.score
  );
}