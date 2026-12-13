import { useState } from "react";
import ChipList from "./ChipList.jsx";
import ResumeUpload from "./ResumeUpload.jsx";
import ToolPage from "./ToolPage.jsx";
import { useResume } from "../Context/ResumeContext.js";
import { analyseResume, getScanLabel } from "../Utils/resumeAnalyser.js";

function ScanReport({ result }) {
  const { score, wordCount, checklist, suggestions, typoIssues, repeatedWords, detectedSkills } = result;
  const passedCount = checklist.filter(item => item.passed).length;
  const corrections = typoIssues.map(({ found, suggestion }) => `${found} → ${suggestion}`);

  return (
    <section className="scan-results" aria-label="Quick Scan results">
      <header className="scan-score-panel">
        <div className="scan-score-number">{score}<span>%</span></div>
        <div>
          <h2>{getScanLabel(score)}</h2>
          <p>{wordCount} words found in the uploaded file.</p>
        </div>
      </header>

      <div className="section-heading result-list-heading">
        <h2>What we found</h2>
        <span className="result-state">{passedCount} of {checklist.length} checks passed</span>
      </div>
      <div className="checklist-grid">
        {checklist.map(({ label, passed, detail }) => (
          <article className={`checklist-item ${passed ? "check-passed" : "check-failed"}`} key={label}>
            <span className="checklist-icon" role="img" aria-label={passed ? "Passed" : "Needs work"}>
              {passed ? "✓" : "!"}
            </span>
            <div><h3>{label}</h3><p>{detail}</p></div>
          </article>
        ))}
      </div>

      <div className="scan-detail-grid">
        <section className="tool-panel scan-detail-panel">
          <h3>Suggestions</h3>
          {suggestions.length > 0 ? (
            <ul className="suggestion-list">
              {suggestions.map(suggestion => <li key={suggestion}>{suggestion}</li>)}
            </ul>
          ) : <p className="success-note">All current checks passed.</p>}
        </section>
        <section className="tool-panel scan-detail-panel">
          <h3>Possible typos</h3>
          <ChipList items={corrections} emptyText="No words from the built-in typo list were found." />
          <h3 className="subsection-title">Repeated words</h3>
          <ChipList items={repeatedWords} emptyText="No adjacent repeated words detected." />
        </section>
      </div>
      <section className="tool-panel">
        <h3>Recognized skills</h3>
        <ChipList items={detectedSkills} emptyText="No skills from the built-in list were detected." />
      </section>
    </section>
  );
}

export default function QuickScan() {
  const { resume } = useResume();
  const [scan, setScan] = useState(null);

  function handleScan() {
    setScan({ resume, result: analyseResume(resume.text) });
  }

  return (
    <ToolPage title={<>Quick <em>Scan.</em></>}
      description="Check the sections, spelling and formatting of your resume.">
      <section className="tool-panel">
        <h2>Start with your resume</h2>
        <ResumeUpload />
        <button className="primary-button" onClick={handleScan} disabled={!resume}>
          Run Quick Scan <span aria-hidden="true">→</span>
        </button>
      </section>
      {scan && scan.resume === resume && <ScanReport result={scan.result} />}
    </ToolPage>
  );
}
