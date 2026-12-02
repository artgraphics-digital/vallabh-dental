'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle, PhoneCall } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/faq';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-12 sm:py-20 bg-slate-50 border-t border-slate-200/70 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs sm:text-sm font-semibold mb-3 border border-blue-100">
            <HelpCircle className="w-3.5 h-3.5" />
            Patient Questions Answered
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2 sm:mb-3">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-600">
            Clear, honest answers about our painless treatments, hospital-grade hygiene, and appointment scheduling in Gomti Nagar.
          </p>
        </div>

        <div className="space-y-2.5 sm:space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full text-left px-4 sm:px-6 py-4 flex items-center justify-between gap-3 font-bold text-slate-900 text-sm sm:text-base hover:text-blue-600 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="leading-snug">{item.q}</span>
                  <div className={`w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center shrink-0 border border-slate-200 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-blue-50 text-blue-600 border-blue-200' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-6 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Consultation CTA */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-6 rounded-2xl bg-white border border-blue-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900">Have a specific dental query or throbbing pain?</h4>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Speak directly to Dr. Medha Upadhyay for expert guidance.</p>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <a
              href="https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20have%20a%20question%20regarding%20dental%20treatment%20at%20Vallabh%20Dental%20Care."
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Ask on WhatsApp
            </a>
            <a
              href="tel:+919236163027"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-xs sm:text-sm font-semibold transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
