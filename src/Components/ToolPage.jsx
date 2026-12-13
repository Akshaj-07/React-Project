import { Link } from "react-router-dom";

export default function ToolPage({ title, description, children }) {
  return (
    <section className="tool-page">
      <Link className="back-link" to="/">← Workspace</Link>
      <header className="tool-title-block">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      {children}
    </section>
  );
}
