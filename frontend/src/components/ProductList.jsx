import { useState, useEffect } from "react"; // 1. Ajoute useEffect ici
import axios from "axios";
import React from "react";
import Product from "./Product";

export default function ProductList({ produit }) {
  const [loading, setLoading] = useState(false);
  const [recommandations, setRecommandations] = useState([]);
  function getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }
  useEffect(() => {
    const fetchAlternatives = async () => {
      if (!produit || !produit.categories_tags_en) return;

      try {
        setLoading(true);
        const index = getRandomInt(produit.categories_tags_en.length);
        const category = produit.categories_tags_en[index];
        const score = produit.nutrition_grades;

        const response = await axios.get(
          `/api/products/search/categories/${category}?score=${score}`
        );
        const avecImages = response.data.filter(
          (p) => p.selected_images?.front?.display?.en
        );
        const melange = avecImages.sort(() => Math.random() - 0.5);

        setRecommandations(melange);
      } catch (err) {
        console.error("Erreur lors de la récup des alternatives:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAlternatives();
  }, [produit]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
          Produit Original
        </p>
        <div className="w-64">
          <Product produit={produit} />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-slate-700" />
        <span className="text-xs text-slate-500 font-medium uppercase tracking-widest">
          {loading
            ? "Chargement des alternatives..."
            : "Alternatives recommandées"}
        </span>
        <div className="flex-1 h-px bg-slate-700" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {!loading &&
          recommandations
            .slice(0, 3)
            .map((alt, index) => (
              <Product key={alt.id || index} produit={alt} />
            ))}

        {!loading && recommandations.length === 0 && (
          <p className="col-span-3 text-center text-slate-500 italic">
            Aucune meilleure alternative trouvée.
          </p>
        )}
      </div>
    </div>
  );
}
