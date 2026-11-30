import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/authApi';
import '../styling/contact.css';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [wachtwoord, setWachtwoord] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await register(email, wachtwoord);
      setSuccess(res.bericht || 'Registratie geslaagd! Je kunt nu inloggen.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h1>Registreren</h1>
      <form className="styled-form" onSubmit={handleSubmit}>
        {error && <p role="alert" className="melding fout">{error}</p>}
        {success && <p role="status" className="melding succes">{success}</p>}
        <div>
          <label htmlFor="reg-email">E-mailadres</label>
          <input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="reg-password">Wachtwoord (min. 6 tekens + cijfer)</label>
          <input
            id="reg-password"
            type="password"
            value={wachtwoord}
            onChange={(e) => setWachtwoord(e.target.value)}
            required
          />
        </div>
        <button type="submit">Account aanmaken</button>
        <p>Heb je al een account? <Link to="/login">Log hier in</Link></p>
      </form>
    </section>
  );
}