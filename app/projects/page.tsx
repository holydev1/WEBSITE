import type { Metadata } from 'next';
import Link from 'next/link';
import Illustration from '../illustration';
import PreviewPage from '../preview-page';
import { projects } from './project-content';
import ProjectVisual from './project-visual';
import styles from './projects.module.css';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <>
      <PreviewPage
        title="Projects"
        illustration="projects"
        description="Selected work and project write-ups."
      />
      <ul className={styles.index} aria-label="Project index" role="list">
        {projects.map((project) => {
          const featured = project.id === 'guildite-marketplace';
          const href = `/projects/${project.id}`;

          return (
            <li key={project.id} id={project.id} className={featured ? styles.featured : styles.row}>
              <div className={styles.artwork} aria-hidden="true">
                {project.visual
                  ? <ProjectVisual kind={project.visual} compact />
                  : <Illustration name={project.illustration ?? 'projects'} />}
              </div>
              <div className={styles.entry}>
                <h2><Link href={href}>{project.title}</Link></h2>
                <p>{project.descriptor}</p>
                {(featured || project.link || project.repoPending) && (
                  <div className={styles.actions}>
                    {featured && <Link href={href}>Read write-up</Link>}
                    {project.link && <a href={project.link.href}>{project.link.label}</a>}
                    {project.repoPending && <span>Repository link pending</span>}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
