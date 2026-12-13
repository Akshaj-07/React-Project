import { useCallback, useMemo, useState } from "react";
import { ResumeContext } from "./ResumeContext.js";
import { readTextFile } from "../Utils/resumeParser.js";

export default function ResumeProvider({ children }) {
  const [resume, setResume] = useState(null);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");

  // Every route uses the same upload action and the same current resume.
  const loadFile = useCallback(async (file) => {
    setResume(null);
    setError("");
    setReading(true);
    try {
      if (!file.name.toLowerCase().endsWith(".txt")) {
        throw new Error("Choose a plain text (.txt) resume.");
      }
      if (file.size > 1024 * 1024) {
        throw new Error("Choose a file of 1 MB or less.");
      }
      const text = await readTextFile(file);
      setResume({ name: file.name, text });
    } catch (error) {
      setError(error.message);
    } finally {
      setReading(false);
    }
  }, []);

  const value = useMemo(
    () => ({ resume, reading, error, loadFile }),
    [resume, reading, error, loadFile]
  );

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}
