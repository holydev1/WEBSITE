import styles from './projects.module.css';

const recipients = 100;
const results = [{ label: 'Clicked', count: 12 }, { label: 'Reported', count: 8 }];

export default function ProjectVisual({ kind, compact = false }: {
  kind: 'homelab' | 'dashboard';
  compact?: boolean;
}) {
  if (compact) {
    return <div className={styles.visualThumb} data-kind={kind} aria-hidden="true"><span /><span /><span /></div>;
  }

  if (kind === 'homelab') {
    return (
      <figure className={styles.projectFigure}>
        <figcaption>Homelab setup</figcaption>
        <div className={styles.host}>
          <p><strong>Dell OptiPlex</strong> · Proxmox VE</p>
          <ul>
            <li>Ubuntu virtual machines</li>
            <li>Jellyfin in a Linux container</li>
          </ul>
        </div>
        <p>Tailscale provides private access to lab services.</p>
      </figure>
    );
  }

  return (
    <figure className={styles.projectFigure}>
      <figcaption>Synthetic phishing simulation</figcaption>
      <p>Example campaign with {recipients} recipients.</p>
      <dl className={styles.metrics}>
        {results.map(({ label, count }) => {
          const rate = `${count / recipients * 100}%`;
          return (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {count} of {recipients} · <strong>{rate}</strong>
                <span className={styles.metricBar} aria-hidden="true"><span style={{ inlineSize: rate }} /></span>
              </dd>
            </div>
          );
        })}
      </dl>
      <p>Each rate uses unique recipients and the full recipient count.</p>
    </figure>
  );
}
