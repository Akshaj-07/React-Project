import ChipList from "./ChipList.jsx";
import { getMatchLabel } from "../Utils/resumeAnalyser.js";

function Result({
  atsScore = 0,
  matchedSkills = [],
  missingSkills = [],
  review = "",
  title = "Match overview"
}) {
  return (
    <section className="result-section">
      <div className="result-section-heading">
        <div>
          <div className="eyebrow">ANALYSIS COMPLETE</div>
          <h2>{title}</h2>
        </div>
        <span className="result-state">Rule-based result</span>
      </div>

      <div className="result-score-card">
        <div className="score-number">{atsScore}%</div>

        <div className="score-explanation">
          <strong>{getMatchLabel(atsScore)}</strong>
          <p>{review}</p>
        </div>

        <div className="score-track">
          <span style={{ width: `${atsScore}%` }} />
        </div>
      </div>

      <div className="skills-result-grid">
        <div className="skills-result-card">
          <div className="skills-card-heading">
            <span className="skill-status matched-status">✓</span>
            <h3>Matched skills</h3>
          </div>

          <ChipList
            items={matchedSkills}
            type="matched"
            emptyText="No tracked skills matched yet."
          />
        </div>

        <div className="skills-result-card">
          <div className="skills-card-heading">
            <span className="skill-status missing-status">＋</span>
            <h3>Skills to strengthen</h3>
          </div>

          <ChipList
            items={missingSkills}
            type="missing"
            emptyText="No missing tracked skills were found."
          />
        </div>
      </div>

      <p className="score-disclaimer">
        The score is the percentage of recognized job skills also found in your resume.
      </p>
    </section>
  );
}

export default Result;
