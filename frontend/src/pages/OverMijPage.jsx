import '../styling/overmij.css';

export default function OverMijPage() {
  return (
    <div className="overmij-pagina">
      <h1>Algemene informatie</h1>
      <p>
        Mijn naam is Vigo Wentink, ik ben 23 jaar oud. Ik woon in Den Haag en ik studeer aan de Haagsche Hogeschool.
        Ik ben net klaar met een minor educatie in Leiden en ben nu bezig met het 3de semester van de opleiding ICT op de Haagsche Hogeschool.
        Ik ben werkzaam bij een Albert Heijn als servicemedewerker en vrijwilliger bij stichting Autstede,
        wil je meer weten over mijn huidige werk en studie zie mijn{' '}
        <a href="https://www.linkedin.com/in/vigowentink/">LinkedIn</a>.
      </p>

      <h2>Studie</h2>
      <h3>Haagsche Hogeschool</h3>
      <div className="HHS">
        <p>
          Ik ben op het moment bezig met mijn studie in de opleiding ICT op HBO-niveau. Helaas door omstandigheden heb ik 1 jaar studievertraging.
          Ik ben nu bezig met het 3de semester wat gaat over Webapplicaties maken. Het doel van dit semester is om een webapplicatie te maken die een probleem oplost.
          Het probleem die ik met een groep ga oplossen is een webapplicatie waar alle avond4daagse informatie op 1 plek kunnen zetten zodat dit overzichtelijk is
          voor de deelnemers en de organisatie. De webapplicatie zal een overzicht geven van alle routes, starttijden en andere belangrijke informatie.
          Ik heb wel al het 1ste, 2de en 4de semester afgerond. Het 1ste semester ging over de basis van programmeren,
          het 2de semester ging over het maken van een java-applicatie en het 4de semester ging over Data Engineering en AI.
        </p>
        <img src="/images/overmij/HHS.jpeg" alt="logo Haagsche Hogeschool" />
      </div>

      <h3>Minor Educatie</h3>
      <div className="Hogeschool-Leiden">
        <p>
          Ik heb tijdens het spring semester van 25/26 de minor educatie gevolgd en afgerond om te kijken of ik mogelijk zelf het onderwijs in zou willen gaan.
          Ik heb tijdens deze minor veel geleerd over het onderwijs en de verschillende manieren van lesgeven. Ik heb ook veel geleerd over hoe ik nu zelf voor de klas
          stond als beginnende docent. Dit is vooral in de praktijk geleerd omdat ik stage liep op mijn oude middelbare school. Ik heb hier lesgegeven aan meerdere klassen
          van mavo 1 tot vwo 3 tijdens lessen wiskunde, science en T&amp;T.
        </p>
        <img src="/images/overmij/Hogeschool-Leiden.png" alt="logo Hogeschool Leiden" />
      </div>

      <div className="studie">
        <img src="/images/overmij/organogram-hoofdvestiging-avond.jpeg" alt="Haagse Hogeschool in de avond" style={{ width: '100%', height: 'auto' }} />
      </div>

      <h2>Werk</h2>
      <h3>Albert Heijn</h3>
      <div className="AH">
        <p>
          Ik werk bij Albert Heijn als servicemedewerker op de servicebalie en bij de zelfscan.
          Ik ben hier inmiddels zeven jaar werkzaam en heb veel verschillende verantwoordelijkheden gehad,
          zoals geldafhandeling, klantenservice en het aansturen van collega&apos;s. Daarnaast heb ik aanvullende
          projecten opgepakt; dit houdt in: het aansturen van de overstap naar een nieuwe bloemenleverancier
          en het opzetten van een volledig nieuwe bloemenafdeling. Ook beheerde ik de emballageacties
          binnen mijn filiaal. Hiervoor was ik het eerste contactpersoon voor geïnteresseerde stichtingen
          en draagde ik de zorg voor hun validatie en de afhandeling van de acties.
        </p>
        <img src="/images/overmij/ah.png" alt="logo Albert Heijn" />
      </div>

      <h3>Stichting Autstede</h3>
      <div className="Autstede">
        <p>
          Stichting Autstede is een stichting die weekenden organiseert voor kinderen met een mentale beperking (meestal ADHD of autisme).<br />
          Ik ben sinds 2020 vrijwilliger bij stichting Autstede. Ik ben hier werkzaam als kinderbegeleider.
          De Autstede weekenden zijn 4 keer per jaar en duren van vrijdag tot zondag. Tijdens de weekenden kunnen
          de kinderen een leuk weekend hebben en de ouders een weekend rust. Daarnaast wordt er als gevraagd door
          de ouders ook nog extra aandacht besteed aan specifieke doelen meestal gericht op sociale interacties.
        </p>
        <img src="/images/overmij/autstede.png" alt="logo Stichting Autstede" />
      </div>

      <div className="vrijwilligerswerk">
        <img src="/images/overmij/autstedewerk.jpg" alt="vrijwilligerswerk bij stichting Autstede" style={{ width: '100%', height: 'auto' }} />
      </div>
    </div>
  );
}