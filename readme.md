# Portfolio Full-Stack Applicatie (React + ASP.NET Core Web API)

Een full-stack portfolio-applicatie bestaande uit een **React (Vite)** frontend en een backend API gebouwd met **ASP.NET Core Minimal API**, **Entity Framework Core** en **ASP.NET Core Identity**, georganiseerd volgens de **Vertical Slice Architecture**.

---

## 🚀 Benodigdheden

Om dit project lokaal uit te voeren heb je het volgende nodig:
* [.NET 10 SDK](https://dotnet.microsoft.com/) (of .NET 8/9)
* [Node.js](https://nodejs.org/) (LTS-versie, inclusief `npm`)
* [SQL Server Express](https://www.microsoft.com/sql-server) of SQL Server Management Studio (SSMS)
* Visual Studio Code of Visual Studio

---

## 🛠️ Installatie & Lokaal Starten (API + React)

Volg onderstaande stappen om de database, backend en frontend lokaal te starten:

### 1. Repository klonen
```bash
git clone https://github.com/StarCrafterNL/starcrafternl.github.io.git
```

### 2. SQL Server & Connection String controleren
Zorg dat je lokale SQL Server-instantie draait en controleer in `WEBAPI/WEBAPI/appsettings.json` of de `DefaultConnection` overeenkomt met jouw instantie (gebruik geen wachtwoorden of geheime sleutels in de repository):
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=LAPTOP-VIGO-SAM\\SQLEXPRESS;Database=PortfolioDb;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true"
}
```
Voer vervolgens vanuit `WEBAPI/WEBAPI` de migraties uit om de database, domeintabellen (`Projects`, `BlogPosts`) en Identity-tabellen (`AspNetUsers`, `AspNetRoles`, `AspNetUserRoles`) aan te maken:
```bash
cd starcrafternl.github.io/WEBAPI/WEBAPI
dotnet ef database update
```

### 3. Backend API starten (`dotnet run`)
Start de ASP.NET Core Web API vanuit de map `WEBAPI/WEBAPI`:
```bash
dotnet run
```
* De API draait standaard op `https://localhost:7017` (en `http://localhost:5152`, afhankelijk van `launchSettings.json`).
* Swagger UI is bereikbaar via `https://localhost:7017/swagger`.
* Bij het opstarten worden de rollen **`Gast`**, **`Editor`** en **`Admin`** automatisch aangemaakt in SQL Server als deze nog niet bestaan.

### 4. React Frontend starten (`npm run dev`)
Open een **tweede terminal**, navigeer naar de map van de React-frontend en installeer en start de ontwikkelserver:
```bash
cd starcrafternl.github.io # (of de submap waar package.json staat)
npm install
npm run dev
```
* De React-applicatie start via Vite (doorgaans op `http://localhost:5173`).

---

## 🔄 Hoe Frontend, API en Database Lokaal Samenwerken

Tijdens lokale ontwikkeling werken de drie lagen als volgt samen:

1. **React Frontend & Vite-proxy (`vite.config.js` / `vite.config.ts`):**
   * De browser laadt de React-app vanaf de Vite dev-server (`http://localhost:5173`).
   * API-aanroepen vanuit React (bijvoorbeeld `fetch('/api/projects', { credentials: 'include' })`) worden door de **Vite-proxy** onderschept en doorgestuurd naar de ASP.NET Core backend (`https://localhost:7017`).
   * **Wat dit inhoudt:** Omdat zowel de frontend als de geproxyte `/api`-verzoeken voor de browser vanaf dezelfde origin (`localhost:5173`) lijken te komen, vermijd je CORS-blokkades en stuurt de browser HTTP-only sessiecookies zonder problemen mee.
2. **ASP.NET Core Web API:**
   * Ontvangt het verzoek van de proxy, valideert de authenticatiecookie en controleert via ASP.NET Core Identity of de gebruiker de juiste rol (`Gast`, `Editor` of `Admin`) heeft.
3. **SQL Server (`PortfolioDb`):**
   * Entity Framework Core vertaalt de acties naar SQL-query's richting de lokale SQL Server-instantie en stuurt het resultaat als JSON terug via de API en Vite-proxy naar React.

---

## 🔐 Authenticatie, Rollen & Testaccounts (`Gast`, `Editor`, `Admin`)

De API gebruikt **ASP.NET Core Identity** met cookie-authenticatie:
* **Registratie (`POST /api/auth/register`):** Maakt via `UserManager` een nieuw gebruikersaccount aan en kent altijd standaard de rol **`Gast`** toe. Publieke registratie kent nooit `Editor` of `Admin` toe.
* **Login (`POST /api/auth/login`):** Controleert de inloggegevens via `SignInManager` en geeft bij een geldige aanmelding een HTTP-only authenticatiecookie terug.
* **Autorisatieregels:**
  * Alle `GET`-routes voor `/api/projects` en `/api/blogposts` zijn **publiek** toegankelijk.
  * Alle `POST`-, `PUT`- en `DELETE`-routes vereisen expliciet de rol **`Editor`** of **`Admin`**.
  * Zonder aanmelding geeft een schrijfverzoek **`401 Unauthorized`** terug; een aangemelde `Gast` krijgt **`403 Forbidden`**.

### Lokaal testrollen (`Gast`, `Editor`, `Admin`) beschikbaar maken
1. **Registreer drie testaccounts** via Swagger UI (`POST /api/auth/register`) of de frontend:
   * `gast@portfolio.nl`
   * `editor@portfolio.nl`
   * `admin@portfolio.nl`
   *(Alle drie krijgen bij registratie standaard de rol `Gast`.)*
2. **Wijs `Editor` en `Admin` toe in SQL Server:** Open SQL Server Management Studio (SSMS), selecteer `PortfolioDb` en voer onderstaand script uit:
```sql
-- Verwijder de standaard 'Gast'-rol bij de Editor en Admin
DELETE FROM AspNetUserRoles
WHERE UserId IN (
    SELECT Id FROM AspNetUsers WHERE Email IN ('editor@portfolio.nl', 'admin@portfolio.nl')
);

-- Ken de rol 'Editor' toe
INSERT INTO AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM AspNetUsers u, AspNetRoles r
WHERE u.Email = 'editor@portfolio.nl' AND r.Name = 'Editor';

-- Ken de rol 'Admin' toe
INSERT INTO AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM AspNetUsers u, AspNetRoles r
WHERE u.Email = 'admin@portfolio.nl' AND r.Name = 'Admin';
```
3. **Sessie vernieuwen:** Log na het wijzigen van een rol opnieuw in via `POST /api/auth/login` zodat de authenticatiecookie wordt vernieuwd met de nieuwe rolclaims.

---

## ⚠️ Aandachtspunten voor Deployment (Cookies, CORS & CSRF)

Vóórdat de applicatie naar een productieomgeving wordt gedeployed (waar de Vite-proxy niet meer actief is en frontend en API mogelijk op aparte subdomeinen of domeinen draaien), vragen de volgende beveiligingsinstellingen expliciete aandacht:

* **Cookie-instellingen (`ConfigureApplicationCookie`):**
  * **`Secure = CookieSecurePolicy.Always`:** Zorg dat cookies uitsluitend over HTTPS worden verstuurd.
  * **`HttpOnly = true`:** Blijft verplicht zodat JavaScript (XSS) het sessiecookie niet kan uitlezen.
  * **`SameSite`:** Staat lokaal (dankzij de Vite-proxy op dezelfde origin) veilig op `SameSiteMode.Lax` of `Strict`. Draaien frontend en API in productie op verschillende domeinen (cross-site), dan is `SameSiteMode.None` (verplicht gecombineerd met `Secure = true`) nodig, of moeten beide achter dezelfde reverse proxy / hetzelfde hoofddomein worden gehost.
* **CSRF-bescherming (Cross-Site Request Forgery):**
  * Omdat de API gebruikmaakt van cookie-authenticatie, stuurt een browser cookies automatisch mee bij verzoeken naar de API.
  * Configureer vóór livegang **Anti-Forgery tokens** (`IAntiforgery` in ASP.NET Core) voor alle muterende endpoints (`POST`, `PUT`, `DELETE`) of dwing strikte `SameSite`-regels en custom request-headers af, zodat kwaadaardige externe websites geen ongeautoriseerde acties kunnen uitvoeren namens een ingelogde `Editor` of `Admin`.
* **CORS-beleid (`AddCors`):**
  * Vervang eventuele ruime lokale ontwikkelinstellingen door een strikte whitelist met uitsluitend het exacte productie-URL van de frontend, gecombineerd met `.AllowCredentials()` (noodzakelijk voor cookies).
* **Productie-database & Secrets:**
  * Verplaats de SQL Server connection string uit `appsettings.json` naar omgevingsvariabelen (Environment Variables) of een secret manager, en schakel Swagger UI uit in de productieomgeving.

---

## 🧪 Testen met xUnit

In `WEBAPI/WEBAPI.Tests` staat een afzonderlijk xUnit-testproject dat met `WebApplicationFactory` en een geïsoleerde EF Core InMemory-database (los van SQL Server) alle CRUD- en authenticatieroutes via HTTP test:
* `AUTHTEST.cs` – tests voor registratie (standaardrol `Gast`), geldige login (cookie) en geweigerde login (`401`).
* `PROJECTTEST.cs` – tests voor alle 5 project-routes (`GET`, `POST`, `PUT`, `DELETE`), inclusief `401`, `403`, onbekend ID (`404`), ongeldige invoer (`400`) en database-effect voor `Editor` en `Admin`.
* `BLOGPOSTTEST.cs` – tests voor alle 5 blogpost-routes (`GET`, `POST`, `PUT`, `DELETE`), inclusief autorisatiechecks en database-effect.

### Tests uitvoeren
Ga naar de hoofdmap van de repository (waar het `.sln`-bestand staat) en draai:
```bash
dotnet test
```