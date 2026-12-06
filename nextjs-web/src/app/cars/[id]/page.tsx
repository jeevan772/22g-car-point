"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Heart, Phone, Share2, Check } from "lucide-react";
import { CARS } from "@/data/cars";
import CreateDealModal from "@/components/CreateDealModal";

export default function CarDetailsPage() {
  const params = useParams<{ id: string }>();
  const car = CARS.find((c) => c.id === params.id) || CARS[0];
  const [photoIdx, setPhotoIdx] = useState(0);
  const [fav, setFav] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 flex items-center justify-between border-b border-slate-100">
        <Link href="/" className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h2 className="text-lg font-bold text-[#092c6c]">Car Details</h2>
        <button onClick={() => setFav(!fav)} className="w-10 h-10 rounded-full hover:bg-red-50 flex items-center justify-center">
          <Heart className={`w-6 h-6 ${fav ? "fill-red-500 text-red-500" : "text-slate-700"}`} />
        </button>
      </div>

      <div className="relative bg-slate-100">
        <img src={car.images[photoIdx]} alt={car.name} className="w-full h-56 sm:h-72 object-cover" />
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/75 text-white text-xs font-semibold">
          {photoIdx + 1}/{car.images.length}
        </div>
        <button onClick={() => setPhotoIdx((photoIdx - 1 + car.images.length) % car.images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 flex items-center justify-center shadow">‹</button>
        <button onClick={() => setPhotoIdx((photoIdx + 1) % car.images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 flex items-center justify-center shadow">›</button>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#092c6c] text-xs font-semibold mb-2">
            <Check className="w-3.5 h-3.5 text-[#1d6fe8]" />
            Verified Seller
          </div>
          <div className="text-3xl font-extrabold text-[#092c6c]">{car.budgetLabel}</div>
          <div className="text-xl font-bold text-slate-800 mt-0.5">{car.name}</div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#f3f7ff] border border-blue-100 rounded-2xl p-3 text-center">
            <div className="text-xs text-slate-500">Model</div>
            <div className="text-sm font-bold text-[#092c6c] mt-1">{car.model}</div>
          </div>
          <div className="bg-[#f3f7ff] border border-blue-100 rounded-2xl p-3 text-center">
            <div className="text-xs text-slate-500">Year</div>
            <div className="text-sm font-bold text-[#092c6c] mt-1">{car.year}</div>
          </div>
          <div className="bg-[#f3f7ff] border border-blue-100 rounded-2xl p-3 text-center">
            <div className="text-xs text-slate-500">Fuel</div>
            <div className="text-sm font-bold text-[#092c6c] mt-1">{car.fuel}</div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-[#092c6c]">About This Car</h3>
          <p className="text-sm text-slate-600 mt-1">{car.about}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <a href={`tel:${car.phone}`} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-[#092c6c] flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Contact Seller</div>
              <div className="text-sm font-bold text-[#092c6c]">{car.phone}</div>
            </div>
          </a>
          <button onClick={() => navigator.clipboard?.writeText(window.location.href)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>

        <button onClick={() => setModalOpen(true)} className="w-full py-3.5 px-6 rounded-full navy-gradient text-white font-bold text-base flex items-center justify-between">
          <span>🤝 Create a Deal</span>
          <span>›</span>
        </button>
      </div>

      <CreateDealModal car={car} open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
