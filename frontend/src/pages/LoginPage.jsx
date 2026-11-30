import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import '../styling/contact.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [wachtwoord, setWachtwoord] = useState('');
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, wachtwoord);
      navigate('/projects');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h1>Inloggen</h1>
      <form className="styled-form" onSubmit={handleSubmit}>
        {error && <p role="alert" className="melding fout">{error}</p>}
        <div>
          <label htmlFor="login-email">E-mailadres</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="login-password">Wachtwoord</label>
          <input
            id="login-password"
            type="password"
            value={wachtwoord}
            onChange={(e) => setWachtwoord(e.target.value)}
            required
          />
        </div>
        <button type="submit">Inloggen</button>
        <p>Nog geen account? <Link to="/register">Registreer hier</Link></p>
      </form>
    </section>
  );
}