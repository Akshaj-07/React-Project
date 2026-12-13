import { useResume } from "../Context/ResumeContext.js";

export default function ResumeUpload() {
  const { resume, reading, error, loadFile } = useResume();

  function handleChange(event) {
    const file = event.target.files[0];
    if (file) loadFile(file);
    event.target.value = ""; // Let the user select the same file again.
  }

  return (
    <div className="upload-control">
      <label className="field-label" htmlFor="resume-file">Resume file</label>
      <p id="file-help">Choose a .txt file with at least 20 characters, up to 1 MB.</p>
      <input id="resume-file" type="file" accept=".txt,text/plain"
        onChange={handleChange} disabled={reading} aria-invalid={Boolean(error)}
        aria-describedby={error ? "file-help file-error" : "file-help"} />
      <p role="status" className="selected-file">
        {reading ? "Reading resume…" : resume && `Current resume: ${resume.name}`}
      </p>
      {error && <p id="file-error" className="error-message" role="alert">{error}</p>}
    </div>
  );
}
