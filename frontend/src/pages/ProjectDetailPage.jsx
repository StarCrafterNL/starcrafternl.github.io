import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProjectById, updateProject, deleteProject } from '../api/projectsApi';
import { useAuth } from '../context/useAuth';
import '../styling/contact.css';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { canEdit } = useAuth();
  const [state, setState] = useState({ loadedId: null, project: null, error: null });
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    titel: '',
    beschrijving: '',
    categorie: '',
    gitHubUrl: '',
    afbeeldingUrl: '',
    datum: '',
  });
  const [actionError, setActionError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getProjectById(id, controller.signal)
      .then((data) => {
        setState({ loadedId: id, project: data, error: null });
        setFormData({
          titel: data.titel,
          beschrijving: data.beschrijving,
          categorie: data.categorie,
          gitHubUrl: data.gitHubUrl || '',
          afbeeldingUrl: data.afbeeldingUrl || '',
          datum: data.datum.split('T')[0],
        });
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ loadedId: id, project: null, error: err.message });
      });

    return () => controller.abort();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setActionError(null);
    try {
      const payload = {
        ...formData,
        afbeeldingUrl: formData.afbeeldingUrl.trim() || null,
        datum: new Date(formData.datum).toISOString(),
      };
      await updateProject(id, payload);
      setState({ loadedId: id, project: { ...state.project, ...payload }, error: null });
      setIsEditing(false);
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Weet je zeker dat je dit project wilt verwijderen?')) return;
    setActionError(null);
    try {
      await deleteProject(id);
      navigate('/projects');
    } catch (err) {
      setActionError(err.message);
    }
  };

  if (state.loadedId !== id) return <p role="status">Project laden...</p>;
  if (state.error === 'NOT_FOUND') return <p role="alert">Dit project bestaat niet (onbekend ID).</p>;
  if (state.error) return <p role="alert">Er ging iets mis: {state.error}</p>;

  const { project } = state;

  return (
    <article>
      <Link to="/projects">← Terug naar overzicht</Link>
      {actionError && <p role="alert" className="melding fout">{actionError}</p>}

      {isEditing ? (
        <form className="styled-form" onSubmit={handleUpdate}>
          <h2>Project bewerken</h2>
          <div>
            <label htmlFor="edit-proj-titel">Titel</label>
            <input
              id="edit-proj-titel"
              value={formData.titel}
              onChange={(e) => setFormData({ ...formData, titel: e.target.value })}
              required
            />
          </div>
          <div>
            <label htmlFor="edit-proj-beschrijving">Beschrijving</label>
            <textarea
              id="edit-proj-beschrijving"
              rows="5"
              value={formData.beschrijving}
              onChange={(e) => setFormData({ ...formData, beschrijving: e.target.value })}
              required
            />
          </div>
          <div>
            <label htmlFor="edit-proj-categorie">Categorie</label>
            <select
              id="edit-proj-categorie"
              value={formData.categorie}
              onChange={(e) => setFormData({ ...formData, categorie: e.target.value })}
            >
              <option value="Individueel">Individueel</option>
              <option value="Groepsproject">Groepsproject</option>
            </select>
          </div>
          <div>
            <label htmlFor="edit-proj-github">GitHub URL</label>
            <input
              id="edit-proj-github"
              type="url"
              value={formData.gitHubUrl}
              onChange={(e) => setFormData({ ...formData, gitHubUrl: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="edit-proj-afbeelding">Afbeelding pad of URL (bijv. /images/portfolio/webportfolio.png)</label>
            <input
              id="edit-proj-afbeelding"
              type="text"
              placeholder="/images/portfolio/webportfolio.png"
              value={formData.afbeeldingUrl}
              onChange={(e) => setFormData({ ...formData, afbeeldingUrl: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="edit-proj-datum">Datum</label>
            <input
              id="edit-proj-datum"
              type="date"
              value={formData.datum}
              onChange={(e) => setFormData({ ...formData, datum: e.target.value })}
              required
            />
          </div>
          <button type="submit">Wijzigingen opslaan</button>
          <button type="button" className="btn-actie" style={{ width: '100%' }} onClick={() => setIsEditing(false)}>
            Annuleren
          </button>
        </form>
      ) : (
        <>
          <h1>{project.titel}</h1>
          {project.afbeeldingUrl && (
            <img
              src={project.afbeeldingUrl}
              alt={project.titel}
              style={{ maxWidth: '400px', width: '100%', borderRadius: '8px', marginBottom: '16px' }}
            />
          )}
          <p><strong>Categorie:</strong> {project.categorie}</p>
          <p><strong>Datum:</strong> {new Date(project.datum).toLocaleDateString('nl-NL')}</p>
          <p>{project.beschrijving}</p>
          {project.gitHubUrl && (
            <p><a href={project.gitHubUrl} target="_blank" rel="noreferrer">Bekijk op GitHub</a></p>
          )}
          {canEdit && (
            <div className="detail-acties">
              <button type="button" className="btn-actie" onClick={() => setIsEditing(true)}>Bewerken</button>
              <button type="button" className="btn-verwijder" onClick={handleDelete}>Verwijderen</button>
            </div>
          )}
        </>
      )}
    </article>
  );
}