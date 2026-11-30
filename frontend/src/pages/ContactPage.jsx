import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { sendContactMessage } from '../api/contactApi';
import '../styling/contact.css';

export default function ContactPage() {
  const { user } = useAuth();
  const [bericht, setBericht] = useState('');
  const [fout, setFout] = useState(null);
  const [status, setStatus] = useState(null);
  const [bezig, setBezig] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFout(null);
    setStatus(null);

    if (bericht.trim().length < 10) {
      setFout('Het bericht moet minimaal 10 tekens bevatten.');
      return;
    }

    setBezig(true);
    try {
      const res = await sendContactMessage(bericht);
      setStatus({ type: 'succes', tekst: res.bericht || 'Bedankt! Je bericht is succesvol verstuurd.' });
      setBericht('');
    } catch (err) {
      setStatus({ type: 'fout', tekst: err.message });
    } finally {
      setBezig(false);
    }
  };

  return (
    <div className="contact-pagina">
      <h1>Contact formulier</h1>

      {!user ? (
        <div className="styled-form">
          <p>Je moet ingelogd zijn om een bericht te versturen, zodat je accountgegevens automatisch worden gekoppeld.</p>
          <p><Link to="/login">Log hier in</Link> of <Link to="/register">maak een account aan</Link>.</p>
        </div>
      ) : (
        <form id="contactformulier" onSubmit={handleSubmit} noValidate>
          {status && (
            <div id="form-melding" className={`melding ${status.type}`} role="alert" aria-live="assertive">
              {status.tekst}
            </div>
          )}

          <p><strong>Ingelogd als:</strong> {user.email}</p>

          <label htmlFor="bericht-form">Bericht</label>
          <textarea
            id="bericht-form"
            name="bericht"
            rows="8"
            placeholder="Vul hier je bericht in (minimaal 10 tekens)"
            value={bericht}
            onChange={(e) => setBericht(e.target.value)}
            className={fout ? 'input-ongeldig' : ''}
            aria-invalid={!!fout}
            required
          />
          {fout && <span className="veld-fout">{fout}</span>}

          <input type="submit" value={bezig ? 'Bezig met verzenden...' : 'Verzenden'} disabled={bezig} />
        </form>
      )}
    </div>
  );
}