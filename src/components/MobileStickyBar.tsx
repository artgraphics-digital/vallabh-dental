'use client';

import { Calendar } from 'lucide-react';

export default function MobileStickyBar() {
  const whatsappUrl = "https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Vallabh%20Dental%20Care.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="nofollow noopener noreferrer"
      aria-label="Book an appointment slot"
      className="md:hidden fixed bottom-6 right-5 z-50 flex items-center gap-2 px-4 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-bold shadow-xl shadow-emerald-600/40 active:scale-95 transition-all"
    >
      <Calendar className="w-4 h-4 shrink-0" />
      <span>Book Slot</span>
    </a>
  );
}
