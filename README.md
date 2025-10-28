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


