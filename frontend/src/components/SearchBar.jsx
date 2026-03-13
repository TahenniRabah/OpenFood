import React from "react";
import axios from "axios";
import { useState } from "react";

export default function SearchBar({ onSearchResult }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (Number.isNaN(parseInt(code))) {
      setError("Il faut entrer un code barre numérique");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const response = await axios.get(`/api/products/${code}`);
      response.data && onSearchResult(response.data);
    } catch (err) {
      setError("Produit introuvable ou erreur serveur");
      console.log(err);
      onSearchResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-600/50 rounded-2xl px-4 py-2 shadow-xl backdrop-blur">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          type="text"
          className="flex-1 bg-transparent text-slate-200 text-sm outline-none placeholder:text-slate-500 py-1"
          placeholder="Entrez le code barre de votre aliment…"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-all duration-200 shadow-md shadow-emerald-500/20 whitespace-nowrap"
        >
          {loading ? "Chargement…" : "Rechercher"}
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-400 ml-2">{error}</p>}
    </div>
  );
}
