"use client";

import { useState } from "react";
import { CheckCircle, ChevronRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { VEHICLE_BRANDS, VEHICLE_MODELS, VEHICLE_YEARS } from "@/lib/data";

const TIME_SLOTS = ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"];

const AVAILABLE_DAYS = [
  { date: "2026-06-17", label: "Mar 17 juin" },
  { date: "2026-06-18", label: "Mer 18 juin" },
  { date: "2026-06-19", label: "Jeu 19 juin" },
  { date: "2026-06-23", label: "Lun 23 juin" },
  { date: "2026-06-24", label: "Mar 24 juin" },
  { date: "2026-06-25", label: "Mer 25 juin" },
];

const UNAVAILABLE = ["09:00", "14:00"];

const STEPS = ["Prestation", "Ma moto", "Date & Heure", "Coordonnées", "Confirmation"];

export default function RendezVousPage() {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState("");
  const [vehicle, setVehicle] = useState({ year: "", brand: "", model: "" });
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", phone: "", notes: "" });
  const [confirmed, setConfirmed] = useState(false);

  const canNext = [
    !!serviceId,
    !!(vehicle.brand && vehicle.model),
    !!(selectedDay && selectedTime),
    !!(contact.name && contact.email && contact.phone),
  ];

  const selectedService = SERVICES.find((s) => s.id === serviceId);
  const models = vehicle.brand ? (VEHICLE_MODELS[vehicle.brand] ?? []) : [];

  if (confirmed) {
    return (
      <div className="container-custom py-24 flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-brand-green/10 border border-brand-green/30 rounded-full flex items-center justify-center mb-6">
          <CheckCircle size={40} className="text-brand-green" />
        </div>
        <h1 className="text-3xl font-bold text-brand-light mb-3">Rendez-vous confirmé !</h1>
        <p className="text-brand-gray max-w-md mb-2">
          Un email de confirmation a été envoyé à <strong className="text-brand-light">{contact.email}</strong>.
        </p>
        <p className="text-brand-gray text-sm mb-8">
          {selectedService?.name} · {AVAILABLE_DAYS.find((d) => d.date === selectedDay)?.label} à {selectedTime}
        </p>
        <a href="/" className="btn-primary">Retour à l&apos;accueil</a>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <section className="bg-brand-dark border-b border-brand-border py-10">
        <div className="container-custom">
          <h1 className="section-title mb-2">Prendre rendez-vous</h1>
          <p className="section-subtitle">Réservez votre créneau en quelques étapes.</p>
        </div>
      </section>

      <div className="container-custom py-12 max-w-3xl">
        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-10 overflow-x-auto pb-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center shrink-0">
              <button
                onClick={() => i < step && setStep(i)}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  i === step
                    ? "text-brand-orange"
                    : i < step
                    ? "text-brand-green cursor-pointer"
                    : "text-brand-gray cursor-default"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border shrink-0 ${
                    i < step
                      ? "bg-brand-green/10 border-brand-green text-brand-green"
                      : i === step
                      ? "bg-brand-orange text-white border-brand-orange"
                      : "bg-transparent border-brand-border text-brand-gray"
                  }`}
                >
                  {i < step ? "✓" : i + 1}
                </span>
                <span className="hidden sm:inline">{label}</span>
              </button>
              {i < STEPS.length - 1 && (
                <ChevronRight size={14} className="mx-2 text-brand-border shrink-0" />
              )}
            </div>
          ))}
        </div>

        {/* Step 0 — Prestation */}
        {step === 0 && (
          <div>
            <h2 className="text-xl font-bold text-brand-light mb-6">Choisissez une prestation</h2>
            <div className="grid gap-4">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setServiceId(s.id)}
                  className={`text-left card p-5 flex gap-4 items-start transition-all ${
                    serviceId === s.id
                      ? "border-brand-orange bg-brand-orange/5"
                      : "hover:border-brand-orange/40"
                  }`}
                >
                  <span className="text-3xl shrink-0">{s.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-brand-light font-semibold">{s.name}</p>
                      <p className="text-brand-orange text-sm font-semibold">{s.price}</p>
                    </div>
                    <p className="text-brand-gray text-sm mt-1">{s.description}</p>
                    <p className="text-brand-gray text-xs mt-2">Durée : {s.duration}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1 — Moto */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-brand-light mb-6">Votre moto</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              {(["year", "brand", "model"] as const).map((field) => (
                <div key={field}>
                  <label className="text-brand-gray text-sm mb-1.5 block capitalize">
                    {field === "year" ? "Année" : field === "brand" ? "Marque" : "Modèle"}
                  </label>
                  <select
                    value={vehicle[field]}
                    onChange={(e) =>
                      setVehicle((v) => ({
                        ...v,
                        [field]: e.target.value,
                        ...(field === "brand" ? { model: "" } : {}),
                      }))
                    }
                    disabled={field === "model" && !vehicle.brand}
                    className="w-full bg-brand-card border border-brand-border text-brand-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange disabled:opacity-40"
                  >
                    <option value="">
                      {field === "year" ? "Année" : field === "brand" ? "Marque *" : "Modèle *"}
                    </option>
                    {(field === "year"
                      ? VEHICLE_YEARS
                      : field === "brand"
                      ? VEHICLE_BRANDS
                      : models
                    ).map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <div>
              <label className="text-brand-gray text-sm mb-1.5 block">Kilométrage</label>
              <input
                type="number"
                placeholder="Ex: 15 000"
                className="w-full sm:w-48 bg-brand-card border border-brand-border text-brand-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange"
              />
            </div>
          </div>
        )}

        {/* Step 2 — Date & Heure */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-brand-light mb-6">Choisissez une date et un horaire</h2>
            <div className="mb-6">
              <p className="text-brand-gray text-sm mb-3">Date</p>
              <div className="flex flex-wrap gap-3">
                {AVAILABLE_DAYS.map((d) => (
                  <button
                    key={d.date}
                    onClick={() => { setSelectedDay(d.date); setSelectedTime(""); }}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium border transition-all ${
                      selectedDay === d.date
                        ? "bg-brand-orange text-white border-brand-orange"
                        : "border-brand-border text-brand-gray hover:border-brand-orange/50 hover:text-brand-light"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
            {selectedDay && (
              <div>
                <p className="text-brand-gray text-sm mb-3">Horaire</p>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {TIME_SLOTS.map((t) => {
                    const busy = UNAVAILABLE.includes(t);
                    return (
                      <button
                        key={t}
                        disabled={busy}
                        onClick={() => setSelectedTime(t)}
                        className={`py-2 rounded-lg text-sm font-medium border transition-all ${
                          busy
                            ? "border-brand-border text-brand-border cursor-not-allowed line-through"
                            : selectedTime === t
                            ? "bg-brand-orange text-white border-brand-orange"
                            : "border-brand-border text-brand-gray hover:border-brand-orange/50 hover:text-brand-light"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3 — Contact */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold text-brand-light mb-6">Vos coordonnées</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(
                [
                  { field: "name", label: "Nom complet *", type: "text", placeholder: "Jean Dupont", full: false },
                  { field: "phone", label: "Téléphone *", type: "tel", placeholder: "+41 79 XXX XX XX", full: false },
                  { field: "email", label: "Email *", type: "email", placeholder: "jean@exemple.ch", full: true },
                ] as const
              ).map(({ field, label, type, placeholder, full }) => (
                <div key={field} className={full ? "sm:col-span-2" : ""}>
                  <label className="text-brand-gray text-sm mb-1.5 block">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={contact[field as keyof typeof contact]}
                    onChange={(e) => setContact((c) => ({ ...c, [field]: e.target.value }))}
                    className="w-full bg-brand-card border border-brand-border text-brand-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange placeholder:text-brand-border"
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="text-brand-gray text-sm mb-1.5 block">Notes (optionnel)</label>
                <textarea
                  rows={3}
                  placeholder="Décrivez le problème ou toute information utile…"
                  value={contact.notes}
                  onChange={(e) => setContact((c) => ({ ...c, notes: e.target.value }))}
                  className="w-full bg-brand-card border border-brand-border text-brand-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange placeholder:text-brand-border resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-brand-border">
          <button
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
            className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Retour
          </button>
          {step < 3 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext[step]}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continuer <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={() => setConfirmed(true)}
              disabled={!canNext[3]}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Confirmer le rendez-vous <CheckCircle size={16} />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
