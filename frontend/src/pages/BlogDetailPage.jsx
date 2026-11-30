import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogPostById } from '../api/blogApi';

export default function BlogDetailPage() {
  const { id } = useParams();
  const [state, setState] = useState({ loadedId: null, post: null, error: null });

  useEffect(() => {
    const controller = new AbortController();

    getBlogPostById(id, controller.signal)
      .then((data) => {
        setState({ loadedId: id, post: data, error: null });
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ loadedId: id, post: null, error: err.message });
      });

    return () => controller.abort();
  }, [id]);

  if (state.loadedId !== id) {
    return <p role="status">Blogpost laden...</p>;
  }
  if (state.error === 'NOT_FOUND') {
    return <p role="alert">Deze blogpost bestaat niet (onbekend ID).</p>;
  }
  if (state.error) {
    return <p role="alert">Er ging iets mis: {state.error}</p>;
  }

  const { post } = state;

  return (
    <article>
      <Link to="/blog">← Terug naar overzicht</Link>
      <h1>{post.titel}</h1>
      <p><small>Gepubliceerd op: {new Date(post.publicatiedatum).toLocaleDateString('nl-NL')}</small></p>
      <p>{post.inhoud}</p>
    </article>
  );
}