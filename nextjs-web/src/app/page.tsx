"use client";

import { useState } from "react";
import Link from "next/link";
import { CARS } from "@/data/cars";

export default function DashboardPage() {
  const [filter, setFilter] = useState<"all" | "under1l" | "suv">("all");
  const filtered = CARS.filter((c) => (filter === "all" ? true : c.category === filter));

  return (
    <div className="space-y-6">
      <div className="rounded-3xl p-5 sm:p-7 border border-blue-100 bg-gradient-to-b from-[#dff0ff] via-[#f5faff] to-white shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#092c6c]">
            Cars Under Your <span className="text-[#1d6fe8]">Budget</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1">Select a budget tier to inspect verified cars and create a deal.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "under1l", "suv"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                filter === f ? "bg-[#092c6c] text-white" : "bg-white text-slate-700 border border-blue-200"
              }`}
            >
              {f === "all" ? "All Budgets" : f === "under1l" ? "Under ₹1L" : "SUVs"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
        {filtered.map((car) => (
          <Link
            key={car.id}
            href={`/cars/${car.id}`}
            className="group bg-white rounded-3xl p-3 sm:p-4 border border-blue-100 shadow-sm hover:border-blue-300 transition flex flex-col justify-between"
          >
            <div className="rounded-2xl overflow-hidden bg-slate-50 mb-3">
              <img src={car.images[0]} alt={car.name} className="w-full h-28 sm:h-36 object-cover group-hover:scale-105 transition duration-300" />
            </div>
            <div className="text-xs font-semibold text-slate-500 mb-1.5 truncate">
              {car.name} • {car.year}
            </div>
            <div className="w-full py-2 px-3 rounded-full navy-gradient text-white font-bold text-sm sm:text-base flex items-center justify-between">
              <span>{car.budgetLabel}</span>
              <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-sm">›</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
