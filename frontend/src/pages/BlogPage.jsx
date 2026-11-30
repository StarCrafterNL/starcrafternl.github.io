import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogPosts } from '../api/blogApi';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  if (loading) return <p role="status">Blogposts laden...</p>;
  if (error) return <p role="alert">Er ging iets mis: {error}</p>;

  return (
    <section>
      <h1>Blogposts</h1>
      {posts.length === 0 ? (
        <p>Er zijn momenteel geen blogposts gevonden.</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <Link to={`/blog/${post.id}`}>{post.titel}</Link>{' '}
              <small>({new Date(post.publicatiedatum).toLocaleDateString('nl-NL')})</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}