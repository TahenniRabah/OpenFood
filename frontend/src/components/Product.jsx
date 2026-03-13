import React from "react";

const gradeColors = {
  a: "bg-green-500",
  b: "bg-lime-500",
  c: "bg-yellow-400 text-slate-800",
  d: "bg-orange-500",
  e: "bg-red-500",
};

export default function Product({ produit }) {
  const grade = produit?.nutrition_grades?.toLowerCase();

  return (
    <div className="flex flex-col items-center bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5 hover:border-slate-500/60 transition-all duration-200 hover:shadow-xl hover:shadow-black/30 w-full">
      <div className="w-28 h-28 flex items-center justify-center mb-4">
        {produit?.selected_images?.front?.display?.en ? (
          <img
            className="max-w-full max-h-full object-contain drop-shadow-lg"
            src={produit.selected_images.front.display.en}
            alt={produit.product_name}
          />
        ) : (
          <div className="w-24 h-24 rounded-xl bg-slate-700/60 flex items-center justify-center text-3xl">
            🛒
          </div>
        )}
      </div>

      <p className="text-sm text-slate-200 font-medium text-center leading-snug mb-3 line-clamp-2">
        {produit?.product_name ?? <span className="text-slate-600">—</span>}
      </p>
      <p className="text-sm text-slate-200 font-medium text-center leading-snug mb-3 line-clamp-2">
        {produit?.code ?? <span className="text-slate-600">—</span>}
      </p>

      {grade && (
        <span
          className={`text-xs font-bold text-white px-3 py-1 rounded-full ${
            gradeColors[grade] ?? "bg-slate-600"
          }`}
        >
          Nutri-Score {grade.toUpperCase()}
        </span>
      )}
    </div>
  );
}
