import React, { useState, useEffect } from "react";

// Glavna komponenta aplikacije
const Ljubimci = () => {
  // Stanja za unos novog ljubimca
  const [ljubimci, setLjubimci] = useState([]);
  const [ime, setIme] = useState("");
  const [vrsta, setVrsta] = useState("");
  const [slika, setSlika] = useState("");
  const [opis, setOpis] = useState("");

  // Stanja za promenu slike
  const [novaSlika, setNovaSlika] = useState("");
  const [izabraniId, setIzabraniId] = useState(null);

  // Stanje za filtriranje po vrsti
  const [vrstaFilter, setVrstaFilter] = useState("");

  // useEffect se poziva pri učitavanju stranice — dohvat podataka sa servera
  useEffect(() => {
    fetch("http://localhost:5000/ljubimci")
      .then((res) => res.json())
      .then((data) => setLjubimci(data));
  }, []);

  // Dodavanje novog ljubimca — šalje POST zahtev ka backendu
  const dodajLjubimca = () => {
    if (!ime || !vrsta || !slika || !opis || !slika.startsWith("http")) {
      alert("Popuni sva polja i unesi validan URL slike.");
      return;
    }

    const novi = { ime, vrsta, slika, opis };

    fetch("http://localhost:5000/ljubimci", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novi),
    })
      .then((res) => res.json())
      .then((data) => {
        setLjubimci([...ljubimci, data]);
        setIme("");
        setVrsta("");
        setSlika("");
        setOpis("");
      });
  };

  // Brisanje ljubimca — šalje DELETE zahtev
  const obrisiLjubimca = (id) => {
    fetch(`http://localhost:5000/ljubimci/${id}`, { method: "DELETE" }).then(() =>
      setLjubimci(ljubimci.filter((lj) => lj.id !== id))
    );
  };

  // Promena slike ljubimca — šalje PUT zahtev
  const promeniSliku = (id) => {
    if (!novaSlika.startsWith("http")) {
      alert("Unesi validan URL slike.");
      return;
    }

    const ljubimac = ljubimci.find((lj) => lj.id === id);
    if (!ljubimac) return;

    const updated = { ...ljubimac, slika: novaSlika };

    fetch(`http://localhost:5000/ljubimci/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    })
      .then((res) => res.json())
      .then((data) => {
        setLjubimci(
          ljubimci.map((lj) => (lj.id === id ? data : lj))
        );
        setNovaSlika("");
        setIzabraniId(null);
      });
  };

  // Sortiranje ljubimaca po imenu
  const sortirajPoImenu = () => {
    const sortirano = [...ljubimci].sort((a, b) =>
      a.ime.localeCompare(b.ime)
    );
    setLjubimci(sortirano);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center text-primary mb-4">🐾 Udomi ljubimca</h2>

      {/* Forma za dodavanje novog ljubimca */}
      <div className="mb-3">
        <input
          className="form-control mb-2"
          placeholder="Ime"
          value={ime}
          onChange={(e) => setIme(e.target.value)}
        />
        <input
          className="form-control mb-2"
          placeholder="Vrsta"
          value={vrsta}
          onChange={(e) => setVrsta(e.target.value)}
        />
        <input
          className="form-control mb-2"
          placeholder="URL slike"
          value={slika}
          onChange={(e) => setSlika(e.target.value)}
        />
        <textarea
          className="form-control mb-2"
          placeholder="Opis ljubimca"
          value={opis}
          onChange={(e) => setOpis(e.target.value)}
        />
        <button className="btn btn-success" onClick={dodajLjubimca}>
          Dodaj ljubimca
        </button>
      </div>

      {/* Filtriranje i sortiranje */}
      <div className="mb-3">
        <select
          className="form-select mb-2"
          onChange={(e) => setVrstaFilter(e.target.value)}
        >
          <option value="">Prikaži sve</option>
          <option value="mačka">Mačke</option>
          <option value="pas">Psi</option>
        </select>
        <button className="btn btn-secondary" onClick={sortirajPoImenu}>
          Sortiraj po imenu
        </button>
      </div>

      {/* Prikaz ljubimaca u karticama */}
      <div className="row">
        {ljubimci
          .filter((lj) => !vrstaFilter || lj.vrsta === vrstaFilter)
          .map((lj) => (
            <div className="col-md-4 mb-4" key={lj.id}>
              <div className="card h-100 shadow-sm">
                <img src={lj.slika} className="card-img-top" alt={lj.ime} />
                <div className="card-body">
                  <h5 className="card-title">{lj.ime}</h5>
                  <p className="card-text">Vrsta: {lj.vrsta}</p>
                  <p className="card-text">Opis: {lj.opis}</p>

                  {/* Dugmad za brisanje i promenu slike */}
                  <button className="btn btn-danger me-2" onClick={() => obrisiLjubimca(lj.id)}>
                    Obriši
                  </button>
                  <button className="btn btn-outline-info" onClick={() => setIzabraniId(lj.id)}>
                    Promeni sliku
                  </button>

                  {/* Forma za unos nove slike */}
                  {izabraniId === lj.id && (
                    <div className="mt-2">
                      <input
                        className="form-control mb-2"
                        placeholder="Novi URL slike"
                        value={novaSlika}
                        onChange={(e) => setNovaSlika(e.target.value)}
                      />
                      <button className="btn btn-info" onClick={() => promeniSliku(lj.id)}>
                        Sačuvaj novu sliku
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Ljubimci;