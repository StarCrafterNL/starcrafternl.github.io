import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getBlogPostById, updateBlogPost, deleteBlogPost } from '../api/blogApi';
import { useAuth } from '../context/useAuth';
import '../styling/contact.css';

export default function BlogDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { canEdit } = useAuth();
  const [state, setState] = useState({ loadedId: null, post: null, error: null });
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ titel: '', inhoud: '', publicatiedatum: '' });
  const [actionError, setActionError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getBlogPostById(id, controller.signal)
      .then((data) => {
        setState({ loadedId: id, post: data, error: null });
        setFormData({
          titel: data.titel,
          inhoud: data.inhoud,
          publicatiedatum: data.publicatiedatum.split('T')[0],
        });
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ loadedId: id, post: null, error: err.message });
      });

    return () => controller.abort();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setActionError(null);
    try {
      const payload = { ...formData, publicatiedatum: new Date(formData.publicatiedatum).toISOString() };
      await updateBlogPost(id, payload);
      setState({ loadedId: id, post: { ...state.post, ...payload }, error: null });
      setIsEditing(false);
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Weet je zeker dat je deze blogpost wilt verwijderen?')) return;
    setActionError(null);
    try {
      await deleteBlogPost(id);
      navigate('/blog');
    } catch (err) {
      setActionError(err.message);
    }
  };

  if (state.loadedId !== id) return <p role="status">Blogpost laden...</p>;
  if (state.error === 'NOT_FOUND') return <p role="alert">Deze blogpost bestaat niet (onbekend ID).</p>;
  if (state.error) return <p role="alert">Er ging iets mis: {state.error}</p>;

  const { post } = state;

  return (
    <article>
      <Link to="/blog">← Terug naar overzicht</Link>
      {actionError && <p role="alert" className="melding fout">{actionError}</p>}

      {isEditing ? (
        <form className="styled-form" onSubmit={handleUpdate}>
          <h2>Blogpost bewerken</h2>
          <div>
            <label htmlFor="edit-blog-titel">Titel</label>
            <input id="edit-blog-titel" value={formData.titel} onChange={(e) => setFormData({ ...formData, titel: e.target.value })} required />
          </div>
          <div>
            <label htmlFor="edit-blog-inhoud">Inhoud</label>
            <textarea id="edit-blog-inhoud" rows="6" value={formData.inhoud} onChange={(e) => setFormData({ ...formData, inhoud: e.target.value })} required />
          </div>
          <div>
            <label htmlFor="edit-blog-datum">Publicatiedatum</label>
            <input id="edit-blog-datum" type="date" value={formData.publicatiedatum} onChange={(e) => setFormData({ ...formData, publicatiedatum: e.target.value })} required />
          </div>
          <button type="submit">Wijzigingen opslaan</button>
          <button type="button" className="btn-actie" style={{ width: '100%' }} onClick={() => setIsEditing(false)}>
            Annuleren
          </button>
        </form>
      ) : (
        <>
          <h1>{post.titel}</h1>
          <p><small>Gepubliceerd op: {new Date(post.publicatiedatum).toLocaleDateString('nl-NL')}</small></p>
          <p>{post.inhoud}</p>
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