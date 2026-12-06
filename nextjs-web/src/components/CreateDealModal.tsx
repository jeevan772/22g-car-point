"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { CarListing } from "@/data/cars";

export default function CreateDealModal({
  car,
  open,
  onClose
}: {
  car: CarListing;
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [offer, setOffer] = useState(String(car.priceNum));
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setPhone("");
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[#092c6c]">Create a Deal</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100 text-sm font-semibold text-[#092c6c]">
          {car.name} • Listed at {car.budgetLabel}
        </div>

        {submitted ? (
          <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-sm font-semibold text-center">
            Deal request sent! Our 22G CAR POINT team will contact you shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Full Name" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
            <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile Number" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
            <input type="number" required value={offer} onChange={(e) => setOffer(e.target.value)} placeholder="Offer Price (₹)" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
            <button type="submit" className="w-full py-3 rounded-full navy-gradient text-white font-bold text-sm">
              Confirm Deal Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
