"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ChevronDown } from "lucide-react";
import { VEHICLE_BRANDS, VEHICLE_MODELS, VEHICLE_YEARS } from "@/lib/data";

export default function VehicleSelector() {
  const router = useRouter();
  const [year, setYear] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");

  const models = brand ? VEHICLE_MODELS[brand] ?? [] : [];

  const handleSearch = () => {
    if (!brand) return;
    const params = new URLSearchParams();
    if (year) params.set("annee", year);
    if (brand) params.set("marque", brand);
    if (model) params.set("modele", model);
    router.push(`/pieces?${params.toString()}`);
  };

  return (
    <section className="bg-brand-dark border-y border-brand-border py-8">
      <div className="container-custom">
        <p className="text-brand-gray text-sm font-medium uppercase tracking-widest mb-4 text-center">
          Trouver les pièces compatibles avec votre moto
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <SelectField
            value={year}
            onChange={(v) => setYear(v)}
            placeholder="Année"
            options={VEHICLE_YEARS}
          />
          <SelectField
            value={brand}
            onChange={(v) => { setBrand(v); setModel(""); }}
            placeholder="Marque"
            options={VEHICLE_BRANDS}
          />
          <SelectField
            value={model}
            onChange={(v) => setModel(v)}
            placeholder="Modèle"
            options={models}
            disabled={!brand}
          />
          <button
            onClick={handleSearch}
            disabled={!brand}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-orange text-white font-semibold rounded-lg hover:bg-brand-orange-light disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 active:scale-95 shrink-0"
          >
            <Search size={18} />
            <span>Rechercher</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function SelectField({
  value,
  onChange,
  placeholder,
  options,
  disabled = false,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: string[];
  disabled?: boolean;
}) {
  return (
    <div className="relative flex-1 min-w-0">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full appearance-none bg-brand-card border border-brand-border text-brand-light rounded-lg px-4 py-3 pr-10 text-sm focus:outline-none focus:border-brand-orange transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray pointer-events-none"
      />
    </div>
  );
}
