export default function OfflineNotice({ onRetry }) {
  return (
    <aside className="offline-note" role="status">
      <p>The jobs API is unavailable. Showing the bundled sample catalog.</p>
      <button className="secondary-button" type="button" onClick={onRetry}>Retry live API</button>
    </aside>
  );
}
