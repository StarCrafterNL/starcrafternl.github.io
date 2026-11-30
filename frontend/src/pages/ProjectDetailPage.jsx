import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjectById } from '../api/projectsApi';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [state, setState] = useState({ loadedId: null, project: null, error: null });

  useEffect(() => {
    const controller = new AbortController();

    getProjectById(id, controller.signal)
      .then((data) => {
        setState({ loadedId: id, project: data, error: null });
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ loadedId: id, project: null, error: err.message });
      });

    return () => controller.abort();
  }, [id]);

  if (state.loadedId !== id) {
    return <p role="status">Project laden...</p>;
  }
  if (state.error === 'NOT_FOUND') {
    return <p role="alert">Dit project bestaat niet (onbekend ID).</p>;
  }
  if (state.error) {
    return <p role="alert">Er ging iets mis: {state.error}</p>;
  }

  const { project } = state;

  return (
    <article>
      <Link to="/projects">← Terug naar overzicht</Link>
      <h1>{project.titel}</h1>
      <p><strong>Categorie:</strong> {project.categorie}</p>
      <p><strong>Datum:</strong> {new Date(project.datum).toLocaleDateString('nl-NL')}</p>
      <p>{project.beschrijving}</p>
      {project.gitHubUrl && (
        <p>
          <a href={project.gitHubUrl} target="_blank" rel="noreferrer">
            Bekijk op GitHub
          </a>
        </p>
      )}
    </article>
  );
}