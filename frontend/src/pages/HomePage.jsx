import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styling/index.css';

const WEER_API_KEY = '6e8e9f4515';

export default function HomePage() {
  const [locatie, setLocatie] = useState(null);
  const [zoekInput, setZoekInput] = useState('');
  const [weerData, setWeerData] = useState(null);
  const [weerLaden, setWeerLaden] = useState(true);
  const [weerFout, setWeerFout] = useState(null);

  // 1. Vraag bij het openen van de pagina de huidige GPS-locatie op
  useEffect(() => {
    if (!('geolocation' in navigator)) {
      Promise.resolve().then(() => {
        setLocatie('Den Haag');
        setZoekInput('Den Haag');
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocatie(`${latitude},${longitude}`);
      },
      () => {
        setLocatie('Den Haag');
        setZoekInput('Den Haag');
      },
      { timeout: 8000 }
    );
  }, []);

  // 2. Haal het weer op zodra 'locatie' verandert (setState alleen in async callbacks)
  useEffect(() => {
    if (!locatie) return;

    const controller = new AbortController();
    const url = `https://weerlive.nl/api/weerlive_api_v2.php?key=${WEER_API_KEY}&locatie=${encodeURIComponent(locatie)}`;

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Serverfout (status: ${res.status})`);
        return res.json();
      })
      .then((data) => {
        if (!data.liveweer || data.liveweer.length === 0) {
          throw new Error('Geen weergegevens ontvangen.');
        }
        const info = data.liveweer[0];
        setWeerData(info);
        setWeerFout(null);
        if (info.plaats) {
          setZoekInput(info.plaats);
        }
        setWeerLaden(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setWeerFout(err.message || 'Er ging iets mis met het ophalen van het weer.');
        setWeerLaden(false);
      });

    return () => controller.abort();
  }, [locatie]);

  const handleZoek = (e) => {
    e.preventDefault();
    const stad = zoekInput.trim();
    if (!stad) return;

    setWeerLaden(true);
    setWeerFout(null);
    setLocatie(stad);
  };

  const handleHuidigeLocatie = () => {
    setWeerLaden(true);
    setWeerFout(null);

    if (!('geolocation' in navigator)) {
      setLocatie('Den Haag');
      setZoekInput('Den Haag');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocatie(`${latitude},${longitude}`);
      },
      () => {
        setLocatie('Den Haag');
        setZoekInput('Den Haag');
      },
      { timeout: 8000 }
    );
  };

  return (
    <>
      <div className="container-achtergrond">
        <div className="achtergrond-tekst">
          Welkom op het portfolio van Vigo Wentink
        </div>
        <div className="foto-container">
          <img src="/images/VigoWentink.png" alt="Vigo Wentink" />
        </div>
      </div>

      <section className="overmij-sectie">
        <h1>Welkom</h1>
        <p>
          Op deze website vind je meer informatie over wie ik ben, mijn studie en werkervaring,
          mijn projecten en mijn blogposts. Bekijk gerust mijn{' '}
          <Link to="/overmij">Over mij</Link>-pagina of mijn{' '}
          <Link to="/projects">Portfolio</Link>.
        </p>
      </section>

      <section id="weer-sectie">
        <div className="weer-header">
          <h2>Actueel weer</h2>
          <form className="weer-zoekveld" onSubmit={handleZoek}>
            <input
              type="text"
              id="weer-stad-input"
              value={zoekInput}
              onChange={(e) => setZoekInput(e.target.value)}
              placeholder="Voer een stad in..."
              aria-label="Stad voor weerbericht"
            />
            <button type="submit" id="weer-zoek-btn">Zoeken</button>
            <button
              type="button"
              onClick={handleHuidigeLocatie}
              title="Terug naar mijn huidige locatie"
              aria-label="Terug naar mijn huidige locatie"
            >
              <i className="fa fa-map-marker" aria-hidden="true"></i>
            </button>
          </form>
        </div>

        <div id="weer-card" className="weer-card">
          {weerLaden && (
            <p className="weer-status loading">Locatie en weerbericht ophalen...</p>
          )}
          {weerFout && (
            <div className="weer-status error">
              <strong>Fout bij ophalen van het weer: </strong>
              <span>{weerFout}</span>
            </div>
          )}
          {!weerLaden && !weerFout && weerData && (
            <>
              <img
                src={`https://weerlive.nl/images/${weerData.image}.png`}
                alt={weerData.samenv || 'Weer status'}
                className="weer-icoon"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              <div className="weer-info">
                <h3>{weerData.plaats}</h3>
                <p className="weer-temp">{weerData.temp}°C</p>
                <p className="weer-desc">{weerData.samenv}</p>
                <div className="weer-details">
                  <span>Wind: {weerData.windkmh} km/u ({weerData.windr})</span>
                  <span>Luchtvochtigheid: {weerData.lv}%</span>
                  <span>Gevoel: {weerData.gtemp}°C</span>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}