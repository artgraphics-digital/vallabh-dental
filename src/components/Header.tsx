'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  PhoneCall, 
  Menu, 
  X, 
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Clock
} from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close mobile drawer on route change (React 19 pattern without effect)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith('/#')) {
      const targetId = href.replace('/#', '');
      if (pathname === '/') {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.pushState(null, '', href);
        }
      }
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Treatments', href: '/treatments' },
    { name: 'About Doctor', href: '/#about' },
    { name: 'Why Us', href: '/#why-us' },
    { name: 'Reviews', href: '/#reviews' },
    { name: 'Contact', href: '/#contact' },
  ];

  const whatsappUrl = "https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Vallabh%20Dental%20Care.";

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all">
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
        {/* Brand with official logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
          <div className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 flex-shrink-0 rounded-full overflow-hidden bg-white shadow-sm ring-1 ring-slate-200/90 group-hover:ring-blue-400 transition-all flex items-center justify-center p-0.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-128.png"
              alt="Vallabh Dental Care Clinic Logo"
              width={48}
              height={48}
              className="w-full h-full object-contain rounded-full"
              loading="eager"
            />
          </div>
          <div className="flex flex-col justify-center max-w-[170px] sm:max-w-[195px] lg:max-w-[230px]">
            <span className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors leading-tight truncate">
              Vallabh Dental Care
            </span>
            {/* Desktop / Tablet tagline - constrained strictly to name width, max 2 lines */}
            <span className="hidden sm:block text-[10px] lg:text-[11px] font-semibold text-emerald-700 leading-tight line-clamp-2 mt-0.5">
              Where 100% Sterilization Meets Painless Dental Care
            </span>
            {/* Mobile compact tagline */}
            <span className="sm:hidden text-[10px] font-semibold text-emerald-700 tracking-tight flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              100% Sterilized • Gomti Nagar
            </span>
          </div>
        </Link>

        {/* Desktop / Tablet Nav Links (Strictly single line) */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1.5 xl:gap-2">
          {navLinks.map((item) => {
            const isTreatments = item.href === '/treatments';
            const isActive = isTreatments ? pathname === '/treatments' : pathname === '/' && item.href === '/';

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={`px-2 py-1.5 lg:px-2.5 lg:py-2 xl:px-3 text-xs lg:text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-blue-600 bg-blue-50/70'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop / Tablet Action Buttons */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="group/wa inline-flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-2 lg:py-2.5 text-xs lg:text-sm font-semibold text-emerald-700 hover:text-white bg-emerald-50 hover:bg-emerald-600 active:bg-emerald-700 border border-emerald-200/80 hover:border-emerald-600 rounded-full shadow-sm whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5"
          >
            <MessageCircle className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-emerald-600 group-hover/wa:text-white transition-colors" />
            <span><span className="hidden xl:inline">Book on </span>WhatsApp</span>
          </a>

          <a
            href="tel:+919236163027"
            className="inline-flex items-center justify-center gap-1.5 lg:gap-2 px-3.5 lg:px-5 py-2 lg:py-2.5 text-xs lg:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-full shadow-sm shadow-blue-200 whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5"
          >
            <PhoneCall className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Header Actions (Clean 2-button layout: Quick Call + Hamburger) */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <a
            href="tel:+919236163027"
            aria-label="Call Vallabh Dental Care"
            className="w-9 h-9 rounded-full bg-blue-50 active:bg-blue-100 text-blue-600 border border-blue-200/80 flex items-center justify-center transition-transform active:scale-95"
          >
            <PhoneCall className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 h-9 rounded-full bg-slate-100 active:bg-slate-200 text-slate-700 flex items-center justify-center transition-transform active:scale-95"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white/98 backdrop-blur-xl px-4 pt-3 pb-6 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Hygiene Banner inside mobile menu */}
          <div className="mb-3 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center gap-2 text-xs font-semibold text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Where 100% Sterilization Meets Painless Care</span>
          </div>

          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50/70 hover:text-blue-600 transition-colors"
              >
                {item.name}
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}
          </nav>

          {/* Quick Clinic Timings Chip */}
          <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Mon–Thu, Sat: 4:30–8:00 PM | Sun: 11:00 AM–2:00 PM</span>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md shadow-emerald-600/20 text-center transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Book on WhatsApp
            </a>
            <a
              href="tel:+919236163027"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-sm font-semibold border border-blue-200 text-center transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              Call +91 92361 63027
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
