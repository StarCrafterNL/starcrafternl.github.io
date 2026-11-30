import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects, createProject } from '../api/projectsApi';
import { useAuth } from '../context/useAuth';
import '../styling/portfolio.css';
import '../styling/contact.css';

export default function ProjectsPage() {
  const { canEdit } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [actieveCategorie, setActieveCategorie] = useState('alles');
  const [sorteerKeuze, setSorteerKeuze] = useState('nieuwste');

  const [titel, setTitel] = useState('');
  const [beschrijving, setBeschrijving] = useState('');
  const [categorie, setCategorie] = useState('Individueel');
  const [gitHubUrl, setGitHubUrl] = useState('');
  const [afbeeldingUrl, setAfbeeldingUrl] = useState('');
  const [datum, setDatum] = useState(new Date().toISOString().split('T')[0]);
  const [formError, setFormError] = useState(null);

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

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError(null);
    try {
      const nieuwProject = await createProject({
        titel,
        beschrijving,
        categorie,
        gitHubUrl,
        afbeeldingUrl: afbeeldingUrl.trim() || null,
        datum: new Date(datum).toISOString(),
      });
      setProjects((prev) => [...prev, nieuwProject]);
      setTitel('');
      setBeschrijving('');
      setGitHubUrl('');
      setAfbeeldingUrl('');
    } catch (err) {
      setFormError(err.message);
    }
  };

  const gefilterdeProjecten = projects
    .filter((item) => actieveCategorie === 'alles' || item.categorie === actieveCategorie)
    .sort((a, b) => {
      if (sorteerKeuze === 'nieuwste') return new Date(b.datum) - new Date(a.datum);
      if (sorteerKeuze === 'oudste') return new Date(a.datum) - new Date(b.datum);
      return a.titel.localeCompare(b.titel);
    });

  if (loading) return <p role="status">Projecten laden...</p>;
  if (error) return <p role="alert">Er ging iets mis: {error}</p>;

  return (
    <>
      <h1>Mijn Portfolio</h1>
      <p>Hier is een overzicht van mijn laatste projecten waar ik aan heb gewerkt:</p>

      <div className="portfolio-controls">
        <div className="filter-knoppen">
          {['alles', 'Groepsproject', 'Individueel'].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${actieveCategorie === cat ? 'active' : ''}`}
              onClick={() => setActieveCategorie(cat)}
            >
              {cat === 'alles' ? 'Alles' : cat === 'Groepsproject' ? 'Groepsprojecten' : 'Individueel'}
            </button>
          ))}
        </div>

        <div className="sorteer-wrapper">
          <label htmlFor="sorteer-select">Sorteer op:</label>
          <select id="sorteer-select" value={sorteerKeuze} onChange={(e) => setSorteerKeuze(e.target.value)}>
            <option value="nieuwste">Nieuwste eerst</option>
            <option value="oudste">Oudste eerst</option>
            <option value="titel-az">Titel (A-Z)</option>
          </select>
        </div>
      </div>

      <div id="projecten-container">
        {gefilterdeProjecten.length === 0 ? (
          <p>Er zijn momenteel geen projecten gevonden.</p>
        ) : (
          gefilterdeProjecten.map((project) => (
            <div key={project.id} className="portfolio-project">
              <div className="tekst">
                <h2>
                  <Link to={`/projects/${project.id}`}>{project.titel}</Link>
                </h2>
                <p>{project.beschrijving}</p>
                <br />
                {project.gitHubUrl && (
                  <a href={project.gitHubUrl} target="_blank" rel="noopener noreferrer">
                    Bekijk de code op GitHub
                  </a>
                )}
              </div>
              {project.afbeeldingUrl && (
                <img src={project.afbeeldingUrl} alt={project.titel} />
              )}
            </div>
          ))
        )}
      </div>

      {canEdit && (
        <section>
          <h2>Nieuw project toevoegen</h2>
          {formError && <p role="alert" className="melding fout">{formError}</p>}
          <form className="styled-form" onSubmit={handleCreate}>
            <div>
              <label htmlFor="proj-titel">Titel</label>
              <input id="proj-titel" value={titel} onChange={(e) => setTitel(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="proj-beschrijving">Beschrijving</label>
              <textarea id="proj-beschrijving" value={beschrijving} onChange={(e) => setBeschrijving(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="proj-categorie">Categorie</label>
              <select id="proj-categorie" value={categorie} onChange={(e) => setCategorie(e.target.value)}>
                <option value="Individueel">Individueel</option>
                <option value="Groepsproject">Groepsproject</option>
              </select>
            </div>
            <div>
              <label htmlFor="proj-github">GitHub URL</label>
              <input id="proj-github" type="url" value={gitHubUrl} onChange={(e) => setGitHubUrl(e.target.value)} />
            </div>
            <div>
              <label htmlFor="proj-afbeelding">Afbeelding pad of URL (bijv. /images/portfolio/webportfolio.png)</label>
              <input
                id="proj-afbeelding"
                type="text"
                placeholder="/images/portfolio/webportfolio.png"
                value={afbeeldingUrl}
                onChange={(e) => setAfbeeldingUrl(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="proj-datum">Datum</label>
              <input id="proj-datum" type="date" value={datum} onChange={(e) => setDatum(e.target.value)} required />
            </div>
            <button type="submit">Project opslaan</button>
          </form>
        </section>
      )}
    </>
  );
}