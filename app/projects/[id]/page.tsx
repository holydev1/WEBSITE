import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Illustration from '../../illustration';
import { projects } from '../project-content';
import ProjectVisual from '../project-visual';
import styles from '../projects.module.css';

type ProjectPageProps = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

async function getProject(params: ProjectPageProps['params']) {
  const { id } = await params;
  const project = projects.find((entry) => entry.id === id);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params);
  return { title: project.title, description: project.descriptor };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);

  return (
    <article className={styles.detail}>
      <Link href={`/projects#${project.id}`} className={styles.back}>Back to Projects</Link>
      <header className={styles.detailHeader}>
        <div className={styles.entry}>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          {(project.link || project.repoPending) && (
            <div className={styles.evidence}>
              {project.evidence && <p>{project.evidence}</p>}
              {project.link && <a href={project.link.href}>{project.link.label}</a>}
              {project.repoPending && <p>Repository link pending</p>}
            </div>
          )}
          <ul className={styles.tags} aria-label="Project tags" role="list">
            {project.tags.map((tag) => <li key={tag}>#{tag}</li>)}
          </ul>
        </div>
        {project.visual ? <ProjectVisual kind={project.visual} /> : (
          <div className={styles.artwork} aria-hidden="true">
            <Illustration name={project.illustration ?? 'projects'} />
          </div>
        )}
      </header>
      <div className={styles.writeup}>
        <section>
          <h2>My role</h2>
          <p>{project.role}</p>
        </section>
        <section>
          <h2>My contributions</h2>
          <ul>
            {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
          </ul>
        </section>
        {project.note && (
          <section>
            <h2>{project.note.label}</h2>
            <p>{project.note.text}</p>
          </section>
        )}
      </div>
    </article>
  );
}
