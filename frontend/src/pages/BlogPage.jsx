import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogPosts, createBlogPost } from '../api/blogApi';
import { useAuth } from '../context/useAuth';
import '../styling/blog.css';
import '../styling/contact.css';

export default function BlogPage() {
  const { canEdit } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [titel, setTitel] = useState('');
  const [inhoud, setInhoud] = useState('');
  const [publicatiedatum, setPublicatiedatum] = useState(new Date().toISOString().split('T')[0]);
  const [formError, setFormError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getBlogPosts(controller.signal)
      .then((data) => {
        setPosts(data);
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
      const nieuwePost = await createBlogPost({
        titel,
        inhoud,
        publicatiedatum: new Date(publicatiedatum).toISOString(),
      });
      setPosts((prev) => [...prev, nieuwePost]);
      setTitel('');
      setInhoud('');
    } catch (err) {
      setFormError(err.message);
    }
  };

  if (loading) return <p role="status">Blogposts laden...</p>;
  if (error) return <p role="alert">Er ging iets mis: {error}</p>;

  return (
    <>
      <h1>Blog</h1>
      <p>Hier vindt je mijn laatste blogposts</p>

      {posts.length === 0 ? (
        <p>Er zijn momenteel geen blogposts gevonden.</p>
      ) : (
        posts.map((post) => (
          <Link key={post.id} to={`/blog/${post.id}`} className="blogpost1">
            <h2>{post.titel}</h2>
            <p>{post.inhoud.slice(0, 120)}...</p>
            <small>{new Date(post.publicatiedatum).toLocaleDateString('nl-NL')}</small>
          </Link>
        ))
      )}

      {canEdit && (
        <section>
          <h2>Nieuwe blogpost toevoegen</h2>
          {formError && <p role="alert" className="melding fout">{formError}</p>}
          <form className="styled-form" onSubmit={handleCreate}>
            <div>
              <label htmlFor="blog-titel">Titel</label>
              <input id="blog-titel" value={titel} onChange={(e) => setTitel(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="blog-inhoud">Inhoud</label>
              <textarea id="blog-inhoud" value={inhoud} onChange={(e) => setInhoud(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="blog-datum">Publicatiedatum</label>
              <input id="blog-datum" type="date" value={publicatiedatum} onChange={(e) => setPublicatiedatum(e.target.value)} required />
            </div>
            <button type="submit">Blogpost opslaan</button>
          </form>
        </section>
      )}
    </>
  );
}