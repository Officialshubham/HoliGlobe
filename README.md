# 🌍 Holiglobe — Global Holiday Calendar

A full-stack web application that helps global and remote teams plan meetings by visualising public holidays across multiple countries on a shared calendar.

---

## What It Does

- Search and add multiple countries to a shared calendar view
- See each country's public holidays colour-coded on the calendar
- Automatically highlights dates when **all selected teams are off** — ideal for scheduling global meetings
- Shows a stats panel with total holidays, shared days off, and country-specific holidays
- Holiday data is fetched from the [Nager.Date API](https://date.nager.at) and cached in PostgreSQL so repeat lookups are instant

---

## Tech Stack

| Layer | Technology                              |
|---|-----------------------------------------|
| Backend | Java 26, Spring Boot 4, Spring Data JPA |
| Database | PostgreSQL                              |
| Holiday Data | Nager.Date public API (free, no auth)   |
| Frontend | React 19, Vite                          |
| Calendar UI | FullCalendar.js                         |
| HTTP Client | Axios                                   |
| Styling | Tailwind CSS v4                         |
| Build | Maven (backend), npm (frontend)         |

---

## Project Structure

```
holiglobe/
├── backend/
│   └── src/main/java/io/github/holiglobe/
│       ├── HoliglobeApplication.java
│       ├── config/
│       │   ├── AppConfig.java          # RestTemplate + ObjectMapper beans
│       │   └── CorsConfig.java         # CORS for frontend origin
│       ├── controller/
│       │   ├── CountryController.java
│       │   └── HolidayController.java
│       ├── entity/
│       │   ├── Country.java
│       │   └── Holiday.java
│       ├── repository/
│       │   ├── CountryRepository.java
│       │   └── HolidayRepository.java
│       ├── service/
│       │   ├── CountryService.java
│       │   ├── CountryServiceImpl.java
│       │   ├── HolidayService.java
│       │   └── HolidayServiceImpl.java
│       ├── dto/
│       │   ├── external/
│       │   │   ├── NagerCountryDto.java
│       │   │   └── NagerHolidayDto.java
│       │   ├── request/
│       │   │   └── HolidayRequest.java
│       │   └── response/
│       │       ├── ApiResponse.java
│       │       ├── CountryResponse.java
│       │       └── HolidayResponse.java
│       ├── mapper/
│       │   ├── CountryMapper.java
│       │   └── HolidayMapper.java
│       └── exception/
│           ├── GlobalExceptionHandler.java
│           ├── ResourceNotFoundException.java
│           └── ExternalApiException.java
│
├── backend/src/main/resources/
│   ├── application.yml
│   └── application-prod.yml
│
└── frontend/
    └── src/
        ├── api/
        │   └── holidayApi.js
        ├── components/
        │   ├── CountrySelector.jsx
        │   ├── YearSelector.jsx
        │   ├── HolidayCalendar.jsx
        │   └── HolidayListPanel.jsx
        ├── hooks/
        │   └── useHolidays.js
        ├── pages/
        │   └── HomePage.jsx
        └── App.jsx
```

---

## Prerequisites

| Tool | Version | Install |
|---|-------|---|
| Java | 26+   | [adoptium.net](https://adoptium.net) |
| Maven | 3.8+  | [maven.apache.org](https://maven.apache.org) |
| Node.js | 26    | [nodejs.org](https://nodejs.org) |
| PostgreSQL | 18+   | [postgresql.org](https://www.postgresql.org) |

---

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/officialshubham/holiglobe.git
cd holiglobe
```

### 2. Set up PostgreSQL

```bash
psql -U postgres
```
In below query, remove the '{}' braces before using it.
```sql
CREATE DATABASE holiday_db;
CREATE USER {user_name} WITH PASSWORD '{password}';
GRANT ALL PRIVILEGES ON DATABASE holiday_db TO user_name;
\q
```
Note:
Make sure that user_name is chosen and password is set in resources > secrets > .env file.

### 3. Configure the backend

Edit `backend/src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/holiday_db
    username: user_name
    password: password

nager:
  api:
    base-url: https://date.nager.at/api/v3
```

### 4. Start the backend

```bash
cd backend
mvn clean install -DskipTests
mvn spring-boot:run
```

Backend runs on **http://localhost:8080**

### 5. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:5173**

---

## API Endpoints

All responses follow the shape `{ success, message, data }`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/countries` | List all countries (auto-syncs from Nager if DB is empty) |
| `POST` | `/api/v1/countries/sync` | Force re-sync countries from Nager API |
| `GET` | `/api/v1/countries/{code}` | Get a single country by ISO code |
| `GET` | `/api/v1/holidays?countryCode=AU&year=2026` | Get holidays for a country and year |
| `POST` | `/api/v1/holidays/sync` | Force re-fetch holidays `{ countryCode, year }` |

### Example

```bash
# Get all countries
curl http://localhost:8080/api/v1/countries

# Get Australian holidays for 2026
curl "http://localhost:8080/api/v1/holidays?countryCode=AU&year=2026"
```

---

## How Caching Works

```
Request for AU/2026 holidays
        │
        ▼
existsByCountryCodeAndYear("AU", 2026)?
        │
   YES ─┤──► Return from PostgreSQL (instant)
        │
   NO ──┤──► Call Nager.Date API
        │         │
        │         ▼
        │    Deduplicate entries (handles countries
        │    like US with per-state holiday duplicates)
        │         │
        │         ▼
        └──► Save to PostgreSQL ──► Return to client
```

---

## Key Design Decisions

| Decision | Reason |
|---|---|
| DB caching per country+year | Avoids repeated external API calls; second load is instant |
| Deduplication before DB insert | The US and some other countries return the same holiday multiple times (once per state/county) |
| `ON CONFLICT DO NOTHING` on insert | Race-condition safety if two requests arrive simultaneously |
| Vite proxy in dev | Routes `/api` calls from port 5173 → 8080 without CORS issues |
| Shared holiday detection by unique country set | Counts distinct countries per date, not total holiday entries — avoids false positives when one country has two holidays on the same day |

---

## Architecture Overview

```
Browser (React + FullCalendar)
        │  Vite proxy in dev 
        ▼
Spring Boot REST API (port 8080)
        │
        ├── CountryController  ──► CountryService ──► CountryRepository ──► PostgreSQL
        │                                         └──► Nager.Date API (on cache miss)
        │
        └── HolidayController  ──► HolidayService ──► HolidayRepository ──► PostgreSQL
                                                   └──► Nager.Date API (on cache miss)
```

---

## Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## License

MIT License — free to use, modify, and distribute.

---

## Acknowledgements

- [Nager.Date](https://date.nager.at) for the free public holiday API
- [FullCalendar](https://fullcalendar.io) for the calendar component