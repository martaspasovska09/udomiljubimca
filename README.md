# 🐾 Udomi ljubimca – Web aplikacija

## O projektu
Aplikacija omogućava korisnicima da pregledaju, dodaju, menjaju i brišu ljubimce dostupne za udomljavanje. Napravljena je kao studentski zadatak korišćenjem React-a i Python (Flask) backenda.

## Šta je u projektu
- Frontend (React) u `client/`
- Mock baza (JSON) u `db.json` - koristi se sa `json-server`
- Opcioni Python Flask backend u `server/`

## Zahtevi (prethodno instalirati)
- Node.js
- npm (dolazi sa Node.js) ili yarn
- Flask backend: Python 3.8+, virtualenv

## Docker (brzi start)
Najjednostavnije: koristi Docker Compose. Jedna komanda podigne oba servisa (server + client) i podaci iz `db.json` se čuvaju na tvom disku.

1) Start sa Compose

```bash
docker compose up -d --build
```

2) Otvori aplikaciju

- Frontend: http://localhost:3000
- Backend (API): http://localhost:5000

3) Zaustavi sve

```bash
docker compose down
```

Napomena: U Docker Desktop‑u možeš otvoriti projekat (folder sa `docker-compose.yml`) i kliknuti „Up/Play“ za pokretanje ili „Down/Stop“ za zaustavljanje. Portovi su već podešeni (3000 i 5000), a `db.json` je montiran u kontejneru radi trajnosti.

Alternativa (ručno, bez Compose):

```bash
# Build
docker build -f server/Dockerfile -t udomi-server .
docker build -f client/Dockerfile -t udomi-client ./client

# Run
docker run --name udomi-server -p 5000:5000 -v "$(pwd)/db.json:/app/db.json" -d udomi-server
docker run --name udomi-client -p 3000:80 -d udomi-client
```


## Pokretanje backend-a 

### Python Flask backend
Ako želim da koristim Flask server koji je uključen u `server/` direktorijumu:

1. Kreira se i aktivira virtuelno okruženje (Windows cmd):

```cmd
cd server
python -m venv venv
venv\Scripts\activate
```

2. Instaliraju se zavisnosti i pokrece se:

```cmd
pip install -r requirements.txt
python app.py
```

Flask aplikacija će default da sluša na portu koji je konfigurisan u `server/app.py` (obično 5000). 

## Pokretanje frontend-a (React)
1. Otvora se novi terminal i ide u folder `client`:

```cmd
cd client
npm install
npm start
```

2. `npm start` obično otvara http://localhost:3000 automatski.

## Struktura (bitni fajlovi)
- `client/` — React aplikacija (pokretanje sa `npm start`)
- `db.json` — mock baza podataka (koristi se sa `json-server`)
- `server/app.py` — opciono: Flask backend

--
