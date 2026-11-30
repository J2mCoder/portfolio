export function Loader({ label = "Chargement…" }: {
    label?: string;
}) {
    return (<span role="status" aria-live="polite" className="inline-flex items-center gap-2.5">
      <span aria-hidden="true" className="pixel-grid">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="sr-only">{label}</span>
    </span>);
}
