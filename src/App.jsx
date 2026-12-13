import { useEffect } from "react";
import { Link, NavLink, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Home from "./Components/Home.jsx";
import QuickScan from "./Components/Quick_Scan.jsx";
import JobFinder from "./Components/Job_Finder.jsx";
import JobDetails from "./Components/JobDetails.jsx";
import SpecificJobFinder from "./Components/Specific_job_finder.jsx";

function Workspace() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="analyze-page">
      <header className="analyze-header">
        <Link className="brand" to="/" aria-label="Recruiter Vision home">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>Recruiter<span className="brand-light">Vision</span></span>
        </Link>
        <nav className="site-nav" aria-label="Career tools">
          <NavLink to="/quick-scan">Quick Scan</NavLink>
          <NavLink to="/job-finder">Job Finder</NavLink>
          <NavLink to="/specific-job">Specific Job Finder</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="analyze-footer">Recruiter Vision</footer>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Workspace />}>
        <Route index element={<Home />} />
        <Route path="quick-scan" element={<QuickScan />} />
        <Route path="specific-job" element={<SpecificJobFinder />} />
        <Route path="job-finder">
          <Route index element={<JobFinder />} />
          <Route path=":jobId" element={<JobDetails />} />
        </Route>
        <Route path="*" element={
          <section className="tool-page">
            <h1>Page not found</h1>
            <Link to="/">Return to the workspace</Link>
          </section>
        } />
      </Route>
    </Routes>
  );
}
