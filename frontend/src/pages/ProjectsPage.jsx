import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../api/projectsApi';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getProjects(controller.signal)
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  if (loading) return <p role="status">Projecten laden...</p>;
  if (error) return <p role="alert">Er ging iets mis: {error}</p>;

  return (
    <section>
      <h1>Projecten</h1>
      {projects.length === 0 ? (
        <p>Er zijn momenteel geen projecten gevonden.</p>
      ) : (
        <ul>
          {projects.map((project) => (
            <li key={project.id}>
              <Link to={`/projects/${project.id}`}>{project.titel}</Link>{' '}
              {project.categorie && <span>({project.categorie})</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}