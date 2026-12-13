# Recruiter Vision

A frontend engineering project with three tools. **Quick Scan** checks resume basics, typos and repeated words. **Job Finder** retrieves active jobs and ranks them against your resume. **Specific Job Finder** compares your resume with a pasted job description.

## Run locally

Use Node.js 24 and npm. Extract the ZIP and open the folder containing `package.json`.

1. Run `npm ci` to install the versions in the lockfile.
2. In the same terminal, run `npm run server` for the existing Express API on port 3000. Leave it running.
3. Open a second terminal in the same folder and run `npm run dev`. Open the local URL Vite prints, usually `http://localhost:5173`.

Vite forwards `/api` requests to the local server. The repository includes 16 sample jobs and a sample resume. No API keys are needed. The app reads resume files inside the browser. A page refresh clears the resume.

## Try the three workflows

1. Open **Quick Scan**, choose `sample_resume.txt` and click **Run Quick Scan**. Inspect the checklist, suggestions and recognized skills. Try a short or non-text file to see validation.
2. Open **Job Finder**. The same resume is already selected. Results are ranked automatically. Filter by a company or role, then open its title to see the job description. The address includes its ID, such as `/job-finder/JOB-001`. Paste that address into a new tab to open the posting directly.
3. Open **Specific Job Finder** in the original tab. Try submitting a blank description, then paste “We need React, JavaScript and Kubernetes.” The sample resume matches two of these three skills. Editing the description clears the old result.

## Syllabus map

| Criterion | Where to look | What to demonstrate |
| --- | --- | --- |
| Semantic HTML5 and CSS3 | `src/App.jsx`, `src/Components/Home.jsx`, `src/App.css` | Header, nav, main, section, article and footer. The box model controls card padding, borders and spacing. Flexbox aligns the header and controls. Grid starts at one column and expands with minimum-width media queries. |
| ES6+ and events | `src/Utils/resumeParser.js`, `src/Services/jobServices.js`, `src/Hooks/useJobData.js` | ES modules, arrow functions, destructuring, spread and rest parameters. File reads and API calls use promises and async/await. React handles changes, clicks and form submission. |
| Components, props and composition | `src/Components/ToolPage.jsx`, `ResumeUpload.jsx`, `ChipList.jsx`, `Result.jsx` | Functional components render JSX. ToolPage wraps each workflow with children. ChipList renders both scan findings and matched or missing skills from props. |
| React hooks and shared state | `src/Context/ResumeProvider.jsx`, `src/Components/Job_Finder.jsx`, `src/Components/Specific_job_finder.jsx`, `src/Hooks/useJobData.js` | useState tracks input and results. useEffect loads jobs and cancels obsolete requests. useRef focuses the invalid description. useMemo caches skill rankings while you filter. useCallback keeps the shared upload action stable. The Context API shares the resume between routes. |
| Routing and forms | `src/App.jsx`, `src/Components/JobDetails.jsx`, `src/Components/Specific_job_finder.jsx` | Nested routes render through Outlet. A dynamic job ID comes from useParams. The job filter and description are controlled inputs. The form validates blank or whitespace-only descriptions. The file picker validates type, size and text length. |
| REST and asynchronous rendering | `src/Services/jobServices.js`, `src/Hooks/useJobData.js`, `backend/server.js` | Fetch reads `GET /api/jobs` and `GET /api/jobs/:id`. The UI shows loading, live data, empty lists, missing jobs and errors. After an API failure, a notice identifies the sample catalog and offers a retry. |

To demonstrate error recovery, stop the API terminal and reopen Job Finder. Restart the API and click **Retry live API**. To demonstrate an empty filter, type a title that does not exist. An empty live response displays “No active jobs are available.”

## Project checks

- `npm run lint` checks JavaScript and JSX.
- `npm run build` creates the production frontend in `dist/`.
- `npm run preview` serves the build locally. Keep the API terminal running for live job data.

Job Finder gives required skills 80% of the weight and preferred skills 20% when both are listed. Specific Job Finder scores the percentage of recognized job skills present in the resume. Quick Scan scores its eight checklist items.
