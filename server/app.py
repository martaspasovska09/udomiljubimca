import os
import json
from flask import Flask, jsonify, request, abort
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Path to db.json (one level up from server/)
BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DB_PATH = os.path.join(BASE_DIR, 'db.json')


def _load_db():
    """Load the JSON DB and return the parsed dict.

    If the file doesn't exist or is malformed, initialize with an empty structure.
    """
    if not os.path.exists(DB_PATH):
        return {'ljubimci': []}
    try:
        with open(DB_PATH, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception:
        # If file is corrupted, fallback to empty structure
        return {'ljubimci': []}


def _save_db(data):
    """Save the given dict to db.json atomically (simple overwrite)."""
    with open(DB_PATH, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def _get_next_id(items):
    if not items:
        return 1
    return max(item.get('id', 0) for item in items) + 1


@app.route('/ljubimci', methods=['GET'])
def get_ljubimci():
    db = _load_db()
    return jsonify(db.get('ljubimci', []))


@app.route('/ljubimci', methods=['POST'])
def dodaj_ljubimca():
    payload = request.get_json() or {}
    ime = payload.get('ime')
    vrsta = payload.get('vrsta')
    slika = payload.get('slika')
    opis = payload.get('opis', '')

    if not ime or not vrsta:
        return jsonify({'error': 'Polja "ime" i "vrsta" su obavezna.'}), 400

    db = _load_db()
    items = db.setdefault('ljubimci', [])
    novi_id = _get_next_id(items)
    novi = {
        'id': novi_id,
        'ime': ime,
        'vrsta': vrsta,
        'slika': slika or '',
        'opis': opis
    }
    items.append(novi)
    _save_db(db)
    return jsonify(novi), 201


@app.route('/ljubimci/<int:item_id>', methods=['PUT'])
def azuriraj_ljubimca(item_id):
    """Update an existing pet. Accepts JSON with any of: ime, vrsta, slika, opis.

    Returns 200 and the updated item, 400 for bad request, 404 if not found.
    """
    payload = request.get_json() or {}

    # Require at least one updatable field
    if not any(k in payload for k in ('ime', 'vrsta', 'slika', 'opis')):
        return jsonify({'error': 'Nema polja za ažuriranje.'}), 400

    db = _load_db()
    items = db.get('ljubimci', [])
    for idx, it in enumerate(items):
        if it.get('id') == item_id:
            # Update only provided fields
            if 'ime' in payload:
                it['ime'] = payload.get('ime')
            if 'vrsta' in payload:
                it['vrsta'] = payload.get('vrsta')
            if 'slika' in payload:
                it['slika'] = payload.get('slika') or ''
            if 'opis' in payload:
                it['opis'] = payload.get('opis') or ''

            items[idx] = it
            db['ljubimci'] = items
            _save_db(db)
            return jsonify(it), 200

    return jsonify({'error': 'Ljubimac nije pronađen.'}), 404


@app.route('/ljubimci/<int:item_id>', methods=['DELETE'])
def obrisi_ljubimca(item_id):
    db = _load_db()
    items = db.get('ljubimci', [])
    before = len(items)
    items = [it for it in items if it.get('id') != item_id]
    if len(items) == before:
        return jsonify({'error': 'Ljubimac nije pronađen.'}), 404
    db['ljubimci'] = items
    _save_db(db)
    return '', 204


if __name__ == '__main__':
    # Run on port 5000 to match frontend expectations
    app.run(host='0.0.0.0', port=5000, debug=True)