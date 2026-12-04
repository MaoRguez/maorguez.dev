import { useMemo, useState } from 'react';
import type { Project, ProjectsUi } from '../data/profile';
import './ProjectGrid.css';

type Props = { projects: Project[]; t: ProjectsUi };

export default function ProjectGrid({ projects, t }: Props) {
  const ALL = t.all;
  const [filter, setFilter] = useState(ALL);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
    return [ALL, ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t)];
  }, [projects, ALL]);

  const visible = filter === ALL ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <div>
      <div className="pg-filters" role="toolbar" aria-label={t.filterLabel}>
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            className="pg-chip"
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="pg-grid">
        {visible.map((p) => (
          <li key={p.repo} className="pg-card">
            <div className="pg-top">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
              </svg>
              <div className="pg-links">
                <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${t.codeOf} ${p.name}`}>
                  {t.code}
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${t.demoOf} ${p.name}`}>
                    {t.demo} ↗
                  </a>
                )}
              </div>
            </div>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <ul className="pg-tags">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
