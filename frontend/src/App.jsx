import { useState } from "react";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";

function App() {
  const [resultatRecherche, setResultatRecherche] = useState(null);
  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f2027 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-xl shadow-lg shadow-emerald-500/30">
              🥗
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Food Swap
            </h1>
          </div>
          <p className="text-slate-400 text-sm ml-[52px]">
            Trouvez des alternatives plus saines pour vos produits alimentaires
          </p>
        </div>

        <SearchBar onSearchResult={setResultatRecherche} />

        {resultatRecherche && (
          <div className="mt-10">
            <ProductList produit={resultatRecherche} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
