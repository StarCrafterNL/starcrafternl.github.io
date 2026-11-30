import { useEffect, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { getContactMessages, deleteContactMessage } from '../api/contactApi';
import '../styling/contact.css';

export default function AdminContactPage() {
  const { user } = useAuth();
  const [berichten, setBerichten] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isAdmin = user?.rol === 'Admin';

  useEffect(() => {
    if (!isAdmin) return;

    const controller = new AbortController();

    getContactMessages(controller.signal)
      .then((data) => {
        setBerichten(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [isAdmin]);

  const handleDelete = async (id) => {
    if (!window.confirm('Weet je zeker dat je dit bericht wilt verwijderen?')) return;
    try {
      await deleteContactMessage(id);
      setBerichten((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (!isAdmin) {
    return <p role="alert">Geen toegang. Deze pagina is alleen beschikbaar voor beheerders (Admin).</p>;
  }

  if (loading) return <p role="status">Berichten laden...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <section className="contact-pagina">
      <h1>Ingekomen contactberichten</h1>

      {berichten.length === 0 ? (
        <p style={{ textAlign: 'center' }}>Er zijn nog geen berichten binnengekomen.</p>
      ) : (
        berichten.map((item) => (
          <div key={item.id} className="styled-form">
            <p><strong>Van:</strong> {item.afzenderEmail}</p>
            <p><small>Verzonden op: {new Date(item.verzondenOp).toLocaleString('nl-NL')}</small></p>
            <p style={{ whiteSpace: 'pre-wrap', marginTop: '12px' }}>{item.bericht}</p>
            <div className="detail-acties">
              <button type="button" className="btn-verwijder" onClick={() => handleDelete(item.id)}>
                Verwijderen
              </button>
            </div>
          </div>
        ))
      )}
    </section>
  );
}