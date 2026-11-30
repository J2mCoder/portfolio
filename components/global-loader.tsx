import { site } from "@/lib/site";
export function GlobalLoader() {
    return (<div role="status" aria-live="polite" className="global-loader">
      <div className="global-loader-inner" aria-hidden="true">
        <span className="pixel-grid pixel-grid-lg">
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
        <p className="global-loader-name font-pixel">
          {site.handle}
          <span className="global-loader-dot">.</span>dev
        </p>
        <p className="global-loader-label">Chargement…</p>
      </div>
      <span className="sr-only">Chargement…</span>
    </div>);
}
