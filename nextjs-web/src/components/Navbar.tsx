"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Home, Headphones, MapPin } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const isDash = pathname === "/" || pathname.startsWith("/cars");

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-blue-100">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl navy-gradient flex items-center justify-center text-white font-bold">
              22G
            </div>
            <div>
              <div className="text-base sm:text-lg font-extrabold text-[#092c6c] leading-none">22G CAR POINT</div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">Drive Your Dream</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            <Link href="/" className={`px-4 py-2 rounded-full text-sm font-semibold transition ${isDash ? "bg-[#092c6c] text-white" : "text-slate-600 hover:bg-blue-50"}`}>
              Dashboard
            </Link>
            <Link href="/support" className={`px-4 py-2 rounded-full text-sm font-semibold transition ${pathname === "/support" ? "bg-[#092c6c] text-white" : "text-slate-600 hover:bg-blue-50"}`}>
              Contact &amp; Support
            </Link>
            <Link href="/location" className={`px-4 py-2 rounded-full text-sm font-semibold transition ${pathname === "/location" ? "bg-[#092c6c] text-white" : "text-slate-600 hover:bg-blue-50"}`}>
              Location
            </Link>
          </nav>

          <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center text-slate-700">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2.5 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white" />
          </button>
        </div>
      </header>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-blue-100 px-3 py-2 flex items-center justify-around shadow-lg">
        <Link href="/" className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-full text-xs font-semibold ${isDash ? "bg-[#092c6c] text-white" : "text-slate-600"}`}>
          <Home className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <Link href="/support" className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-full text-xs font-semibold ${pathname === "/support" ? "bg-[#092c6c] text-white" : "text-slate-600"}`}>
          <Headphones className="w-5 h-5" />
          <span>Contact &amp; Support</span>
        </Link>
        <Link href="/location" className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-full text-xs font-semibold ${pathname === "/location" ? "bg-[#092c6c] text-white" : "text-slate-600"}`}>
          <MapPin className="w-5 h-5" />
          <span>Location</span>
        </Link>
      </nav>
    </>
  );
}
