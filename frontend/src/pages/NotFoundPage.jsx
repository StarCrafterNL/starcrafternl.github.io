import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section>
      <h1>404 – Pagina niet gevonden</h1>
      <p>De opgevraagde pagina bestaat niet.</p>
      <Link to="/projects">Ga terug naar de startpagina</Link>
    </section>
  );
}