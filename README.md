# Portfolio – React en Backend

## 1. Beschrijving

Dit project is een portfolioapplicatie die bestaat uit een React-frontend en een ASP.NET Core-backend.

Bezoekers kunnen projecten en blogposts bekijken. Gebruikers met de rol Editor of Admin kunnen daarnaast projecten en blogposts toevoegen, wijzigen en verwijderen.

De gegevens worden opgeslagen in een SQL Server-database. De applicatie gebruikt ASP.NET Core Identity voor gebruikersregistratie, inloggen en rollenbeheer.

## 2. Gebruikte technologieën

### Frontend
- React
- JavaScript
- Vite
- React Router
- Fetch API
- CSS

### Backend
- C#
- ASP.NET Core Web API
- .NET 10
- Entity Framework Core
- ASP.NET Core Identity
- SQL Server
- Swagger

## 3. Projectstructuur

De repository heeft de volgende structuur:

```text
Portfolio/
│
├── React_Backend/
│   ├── Controllers/
│   ├── Data/
│   ├── Dtos/
│   ├── Models/
│   ├── Services/
│   ├── Migrations/
│   ├── Program.cs
│   └── appsettings.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 4. Benodigdheden

Om het project lokaal te starten zijn de volgende programma's nodig:

- .NET SDK 10
- Node.js en npm
- SQL Server Express
- SQL Server Management Studio (SSMS), om de database te bekijken

## 5. Database instellen

De applicatie gebruikt SQL Server als database.

Pas in `backend/appsettings.json` de connection string aan naar je eigen SQL Server-instance.

Voorbeeld:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=.\\SQLEXPRESS;Database=PortfolioDb;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

De database wordt aangemaakt of bijgewerkt met Entity Framework Core migrations.

Open een terminal in de backendmap en voer uit:

```bash
dotnet ef database update
```

## 6. Backend starten

Open een terminal in de map `backend`.

Installeer of herstel de benodigde NuGet-packages:

```bash
dotnet restore
```

Start vervolgens de backend:

```bash
dotnet run
```

De backend is bereikbaar op het adres dat in de terminal wordt weergegeven.

Swagger kan worden gebruikt om de API-endpoints te bekijken en te testen.

## 7. Frontend starten

Open een tweede terminal in de map `frontend`.

Installeer de benodigde npm-packages:

```bash
npm install
```

Start de React-frontend:

```bash
npm run dev
```

De frontend is standaard bereikbaar via:

http://localhost:5173

## 8. Frontend en backend koppeling

De frontend communiceert met de backend via de Fetch API.

De API-aanroepen zijn ondergebracht in aparte bestanden in `src/Api/`:

- `projectApi.js`
- `blogApi.js`
- `authApi.js`

Vite gebruikt een proxy om verzoeken naar de backend door te sturen.

Hierdoor kan de frontend bijvoorbeeld `/Project` aanroepen zonder het volledige backendadres in iedere API-functie te hoeven zetten.

De proxy-instellingen staan in `vite.config.js`.

## 9. Gebruikers en rollen

De applicatie gebruikt ASP.NET Core Identity voor authenticatie en autorisatie.

Er zijn drie rollen:

| Rol | Rechten |
|---|---|
| Gast | Projecten en blogposts bekijken |
| Editor | Bekijken, toevoegen, wijzigen en verwijderen |
| Admin | Bekijken, toevoegen, wijzigen en verwijderen |

Nieuwe gebruikers krijgen automatisch de rol Gast.

Editors en Admins kunnen de beheerpagina's gebruiken.

De backend controleert met autorisatiebeleid `CanEdit` of een gebruiker toestemming heeft om gegevens te wijzigen.

## 10. Authenticatie en beveiliging

De applicatie gebruikt cookie-authenticatie via ASP.NET Core Identity.

De frontend gebruikt `credentials: 'include'` bij beveiligde API-aanroepen, zodat de browser de authenticatiecookie meestuurt.

Wachtwoorden worden niet opgeslagen in localStorage of sessionStorage.

De backend controleert de rechten van iedere beveiligde aanvraag.

De volgende HTTP-statuscodes worden gebruikt:

- `401 Unauthorized`: de gebruiker is niet ingelogd.
- `403 Forbidden`: de gebruiker is ingelogd, maar heeft onvoldoende rechten.
- `404 Not Found`: het opgevraagde project of de blogpost bestaat niet.
- `400 Bad Request`: de aangeleverde gegevens voldoen niet aan de validatie.

## 11. Functionaliteiten

### Projecten
- Projecten bekijken.
- Projectdetails bekijken.
- Projecten toevoegen.
- Projecten wijzigen.
- Projecten verwijderen.

### Blogposts
- Blogposts bekijken.
- Blogpostdetails bekijken.
- Blogposts toevoegen.
- Blogposts wijzigen.
- Blogposts verwijderen.

### Gebruikersbeheer
- Account registreren.
- Inloggen.
- Uitloggen.
- Huidige gebruiker en rol opvragen.
- Verschillende rechten voor Gast, Editor en Admin.

## 12. Validatie en foutafhandeling

De applicatie bevat validatie aan zowel de frontend- als backendzijde.

De frontend toont meldingen wanneer een actie mislukt of succesvol is uitgevoerd.

De backend controleert de binnenkomende gegevens met Data Annotations.

Ook worden laadstatussen, lege lijsten, onbekende ID's en API-fouten afgehandeld.

