import { 
  PhoneCall, 
  Calendar, 
  MapPin, 
  Stethoscope, 
  Sparkles, 
  Smile, 
  Heart, 
  Users, 
  Shield, 
  Award, 
  CheckCircle2, 
  MessageCircle, 
  Star, 
  ShieldCheck, 
  ArrowRight, 
  Navigation 
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import HeroCarousel from '@/components/HeroCarousel';
import ClinicStatus from '@/components/ClinicStatus';
import ReviewsSection from '@/components/ReviewsSection';
import FaqSection from '@/components/FaqSection';
import { FAQ_ITEMS } from '@/data/faq';

export default function Home() {
  const whatsappUrl = "https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Vallabh%20Dental%20Care.";

  // Schema.org Structured Data (SEO, AEO, AIO, GEO & SERP CTR)
  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.vallabhdental.in/#website",
        "url": "https://www.vallabhdental.in",
        "name": "Vallabh Dental Care",
        "description": "Where 100% Sterilization Meets Painless Dental Care in Sector 6, Khargapur, Gomti Nagar, Lucknow led by Dr. Medha Upadhyay.",
        "publisher": {
          "@id": "https://www.vallabhdental.in/#dentist"
        }
      },
      {
        "@type": ["Dentist", "DentalClinic", "LocalBusiness"],
        "@id": "https://www.vallabhdental.in/#dentist",
        "name": "Vallabh Dental Care",
        "alternateName": "Vallabh Dental Clinic Gomti Nagar",
        "url": "https://www.vallabhdental.in",
        "logo": "https://www.vallabhdental.in/logo.png",
        "image": [
          "https://www.vallabhdental.in/dr-medha-v1.webp",
          "https://www.vallabhdental.in/hero-bg.webp",
          "https://www.vallabhdental.in/logo.png"
        ],
        "description": "Vallabh Dental Care is a modern, sterilized dental clinic in Sector 6, Khargapur, Gomti Nagar, Lucknow led by Dr. Medha Upadhyay (BDS, MDS Prosthodontics). Painless single-sitting root canals, dental implants, teeth cleaning, clear aligners, crowns & bridges, and family dental care.",
        "telephone": "+919236163027",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Cash, Credit Card, Debit Card, UPI",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "152/6, Geeta Puri, Sector 6, Khargapur",
          "addressLocality": "Gomti Nagar, Lucknow",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "226010",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 26.8358482,
          "longitude": 81.0217227
        },
        "hasMap": "https://www.google.com/maps/search/?api=1&query=Vallabh+Dental+Care,+152/6,+Geeta+Puri,+Sector+6,+Khargapur,+Gomti+Nagar,+Lucknow",
        "sameAs": [
          "https://www.google.com/search?kgmid=/g/11zbfpwv33&q=Vallabh+Dental+Care"
        ],
        "potentialAction": [
          {
            "@type": "ReserveAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": whatsappUrl,
              "actionPlatform": [
                "http://schema.org/DesktopWebPlatform",
                "http://schema.org/MobileWebPlatform"
              ]
            },
            "result": {
              "@type": "Reservation",
              "name": "Book Dental Appointment"
            }
          }
        ],
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday"],
            "opens": "16:30",
            "closes": "20:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Sunday",
            "opens": "11:00",
            "closes": "14:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Friday",
            "opens": "00:00",
            "closes": "00:00"
          }
        ],
        "founder": {
          "@type": "Person",
          "name": "Dr. Medha Upadhyay",
          "jobTitle": "Chief Dental Surgeon & Prosthodontist",
          "medicalSpecialty": "Prosthodontics",
          "knowsAbout": [
            "Prosthodontics",
            "Crown and Bridge",
            "Rotary Endodontics",
            "Root Canal Treatment",
            "Dental Implants",
            "Cosmetic Dentistry"
          ],
          "description": "Experienced Dental Surgeon and Prosthodontist (BDS, MDS Prosthodontics) specializing in painless rotary root canals, crowns, bridges, dental implants, cosmetic smile designing, and preventive dentistry."
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "5.0",
          "reviewCount": "16",
          "bestRating": "5",
          "worstRating": "1"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Dental Treatments & Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "MedicalProcedure",
                "name": "Root Canal Treatment (Single-sitting RCT)",
                "url": "https://www.vallabhdental.in/treatments#root-canal"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "MedicalProcedure",
                "name": "Dental Implants",
                "url": "https://www.vallabhdental.in/treatments#dental-implants"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "MedicalProcedure",
                "name": "Teeth Whitening and Scaling",
                "url": "https://www.vallabhdental.in/treatments#teeth-whitening-cleaning"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "MedicalProcedure",
                "name": "Clear Aligners and Invisible Braces",
                "url": "https://www.vallabhdental.in/treatments#orthodontics-aligners"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "MedicalProcedure",
                "name": "Painless Tooth Extractions",
                "url": "https://www.vallabhdental.in/treatments#painless-extractions"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "MedicalProcedure",
                "name": "Pediatric & Family Dentistry",
                "url": "https://www.vallabhdental.in/treatments#kids-family-dentistry"
              }
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vallabhdental.in/#faq",
        "mainEntity": FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.a
          }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.vallabhdental.in/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.vallabhdental.in"
          }
        ]
      }
    ]
  };

  return (
    <main className="min-h-screen overflow-x-clip max-w-full">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
      />

      {/* Hero Section (Mobile-First Architecture) */}
      <section className="relative overflow-hidden bg-white pt-5 pb-12 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Soft, bounded ambient radial glows */}
        <div className="absolute top-0 right-0 w-80 sm:w-[450px] h-80 sm:h-[450px] bg-[radial-gradient(circle,rgba(219,234,254,0.45)_0%,rgba(255,255,255,0)_70%)] pointer-events-none -z-10" />
        <div className="absolute top-1/3 left-0 w-72 sm:w-[350px] h-72 sm:h-[350px] bg-[radial-gradient(circle,rgba(239,246,255,0.6)_0%,rgba(255,255,255,0)_70%)] pointer-events-none -z-10" />

        <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              {/* Approved Hero Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-200/80 shadow-xs text-emerald-800 text-[11px] sm:text-xs font-semibold mb-4 sm:mb-6 w-fit">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Lucknow&apos;s Benchmark for 100% Sterilized & Painless Care</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.18] sm:leading-[1.15] mb-4 sm:mb-6">
                Gentle &amp; Modern Dentistry in{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  Gomti Nagar, Lucknow
                </span>
              </h1>

              {/* Approved Tagline & Subtext */}
              <p className="text-sm sm:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed max-w-xl">
                <strong className="text-slate-900 font-semibold">Where 100% Sterilization Meets Painless Dental Care.</strong>{' '}
                Led by Dr. Medha Upadhyay (BDS, MDS Prosthodontics), we provide single-sitting root canals, dental implants, teeth cleaning, and aligners with hospital-grade hygiene in Sector 6, Khargapur.
              </p>

              {/* Action Buttons (Dual Conversion CTA) */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8 sm:mb-10">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-full shadow-lg shadow-emerald-600/20 active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Book on WhatsApp</span>
                </a>
                <a
                  href="tel:+919236163027"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 active:bg-slate-100 rounded-full shadow-xs active:scale-[0.98] transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-blue-600" />
                  <span>Call +91 92361 63027</span>
                </a>
              </div>

              {/* Trust Indicators / Badges Bar */}
              <div className="pt-5 border-t border-slate-200/80 grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-6 text-slate-600">
                {/* Location */}
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100/60">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">Khargapur</p>
                    <p className="text-[11px] sm:text-xs text-slate-500">Gomti Nagar, LKO</p>
                  </div>
                </div>

                <div className="hidden sm:block w-px h-8 bg-slate-200"></div>

                {/* Rating */}
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 border border-amber-100/60">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
                  </div>
                  <div>
                    <p className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">5.0 Star</p>
                    <p className="text-[11px] sm:text-xs text-slate-500">16 Google Reviews</p>
                  </div>
                </div>

                <div className="hidden sm:block w-px h-8 bg-slate-200"></div>

                {/* Live Status */}
                <div className="col-span-2 sm:col-span-1">
                  <ClinicStatus />
                </div>
              </div>

            </div>

            {/* Right Visual Carousel Column */}
            <div className="lg:col-span-5 relative mt-4 lg:mt-0">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <HeroCarousel />

                {/* Floating Sterilization Trust Pill */}
                <div className="absolute -top-3 -right-2 sm:-right-4 bg-white/95 backdrop-blur-md py-1.5 px-3 rounded-xl shadow-md border border-slate-100 flex items-center gap-1.5 z-20">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-[11px] sm:text-xs font-bold text-slate-800">100% Autoclaved</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Doctor Section */}
      <section id="about" className="relative z-10 py-12 sm:py-20 bg-slate-50 border-t border-slate-200/70 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Doctor Description Column */}
            <div className="lg:col-span-7 lg:order-2 flex flex-col justify-center">
              {/* Badge + Title — always visible at top of text column */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs sm:text-sm font-semibold mb-3 border border-blue-100 w-fit">
                <Stethoscope className="w-3.5 h-3.5" />
                Meet Chief Dental Surgeon
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mb-1 sm:mb-2 leading-tight">
                Dr. Medha Upadhyay
              </h2>

              {/* Doctor Image — shown here on mobile only, between title and body text */}
              <div className="lg:hidden relative mx-auto w-full max-w-sm mt-4 mb-6">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl bg-slate-200 border border-slate-100">
                  <Image
                    src="/dr-medha-v1.webp"
                    alt="Dr. Medha Upadhyay - Chief Dental Surgeon & Prosthodontist at Vallabh Dental Care Gomti Nagar Lucknow"
                    fill
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
                {/* Floating Credential Badge (mobile) */}
                <div className="absolute -bottom-4 right-3 bg-white py-2.5 px-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3 z-10">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-slate-900 leading-tight">3+ Years</p>
                    <p className="text-[11px] text-slate-500 font-semibold">Clinical Excellence</p>
                  </div>
                </div>
              </div>

              <p className="text-base sm:text-lg text-blue-600 font-bold mb-4 mt-6 lg:mt-0">
                BDS, MDS (Prosthodontics &amp; Crown Bridge)
              </p>

              <div className="space-y-3 text-slate-600 text-xs sm:text-base leading-relaxed mb-6">
                <p>
                  Dr. Medha Upadhyay is a seasoned dental specialist dedicated to gentle, ethical, and hygienic dentistry in Lucknow. Specializing in Prosthodontics and Endodontics, she combines advanced clinical training with a compassionate touch to make every dental treatment stress-free.
                </p>
                <p>
                  Her core clinical philosophy: treat the root cause, educate patients thoroughly, and maintain uncompromising infection control with hospital-grade autoclave sterilization.
                </p>
              </div>

              {/* Core Doctor Competencies */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-xs sm:text-sm">
                {[
                  "Specialized in Painless Rotary Root Canals",
                  "Permanent Implants & Zirconia Crown Fitting",
                  "Member of Indian Dental Association (IDA)",
                  "Hospital-Grade Sterilization Protocols"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20consult%20regarding%20my%20dental%20concern."
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Consult Dr. Medha</span>
                </a>
                <Link
                  href="/treatments"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-semibold transition-all"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Doctor Image Card — desktop only (hidden on mobile, shown inline above) */}
            <div className="hidden lg:block lg:col-span-5 lg:order-1 relative mx-auto w-full max-w-sm sm:max-w-md">
              <div className="relative aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-slate-200 border border-slate-100">
                <Image
                  src="/dr-medha-v1.webp"
                  alt="Dr. Medha Upadhyay - Chief Dental Surgeon & Prosthodontist at Vallabh Dental Care Gomti Nagar Lucknow"
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
              {/* Floating Credential Badge */}
              <div className="absolute -bottom-4 right-6 bg-white py-2.5 px-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3 z-10">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-900 leading-tight">3+ Years</p>
                  <p className="text-[11px] text-slate-500 font-semibold">Clinical Excellence</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Flagship Treatments Grid Section */}
      <section id="services" className="py-12 sm:py-24 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs sm:text-sm font-semibold mb-3 border border-blue-100">
              <Sparkles className="w-3.5 h-3.5" />
              Comprehensive Dental Care
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2 sm:mb-3">
              Our Flagship <span className="text-blue-600">Treatments</span>
            </h2>
            <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
              Targeted, modern, and hygienic dental solutions performed by Dr. Medha Upadhyay in Khargapur, Gomti Nagar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {/* Card 1: Root Canal Treatment */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
                    Single-Sitting RCT
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  Root Canal Treatment (RCT)
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  Virtually painless single-sitting root canals using digital rotary endodontics and apex locators to eliminate tooth pain and preserve your natural tooth.
                </p>
                <div className="space-y-1.5 mb-5 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Single-visit pain relief</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>High-strength zirconia crown capping</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link href="/treatments#root-canal" className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
                  Learn More <ArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href="https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20consult%20regarding%20Root%20Canal%20Treatment."
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Book RCT</span>
                </a>
              </div>
            </div>

            {/* Card 2: Dental Implants */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">
                    Lifelong Solution
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  Permanent Dental Implants
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  Permanent bio-compatible titanium tooth roots that restore 100% natural chewing strength, prevent bone loss, and feel just like your real teeth.
                </p>
                <div className="space-y-1.5 mb-5 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Single &amp; full-arch tooth replacements</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Halts facial sagging &amp; jawbone shrinkage</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link href="/treatments#dental-implants" className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
                  Learn More <ArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href="https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20consult%20regarding%20Dental%20Implants."
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Consult Implants</span>
                </a>
              </div>
            </div>

            {/* Card 3: Teeth Whitening & Cleaning */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-full">
                    Glow &amp; Hygiene
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  Teeth Whitening &amp; Cleaning
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  Advanced ultrasonic tartar scaling, plaque biofilm removal, and safe clinical enamel whitening to reverse staining and maintain pink, healthy gums.
                </p>
                <div className="space-y-1.5 mb-5 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Stops gum bleeding &amp; bad breath</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Quick 30–45 minute brighten session</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link href="/treatments#teeth-whitening-cleaning" className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
                  Learn More <ArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href="https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20consult%20regarding%20Teeth%20Cleaning%20and%20Whitening."
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Book Cleaning</span>
                </a>
              </div>
            </div>

            {/* Card 4: Orthodontics & Clear Aligners */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center">
                    <Smile className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-full">
                    Invisible Braces
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  Clear Aligners &amp; Orthodontics
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  Discreet, custom 3D transparent aligners and modern braces for adults and teens to align crooked teeth and gaps with zero food restrictions.
                </p>
                <div className="space-y-1.5 mb-5 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Nearly invisible removable aligners</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Comfortable with zero wire poking</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link href="/treatments#orthodontics-aligners" className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
                  Learn More <ArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href="https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20consult%20regarding%20Clear%20Aligners."
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Check Aligners</span>
                </a>
              </div>
            </div>

            {/* Card 5: Painless & Wisdom Extractions */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-full">
                    Atraumatic Surgery
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  Painless &amp; Wisdom Extractions
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  Minimally invasive tooth extractions and surgical removal of impacted wisdom teeth with effective local anesthetics for zero procedural pain.
                </p>
                <div className="space-y-1.5 mb-5 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Gentle tissue-preserving extraction</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Rapid post-procedure healing</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link href="/treatments#painless-extractions" className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
                  Learn More <ArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href="https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20consult%20regarding%20Tooth%20Extraction."
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Consult Extraction</span>
                </a>
              </div>
            </div>

            {/* Card 6: Kids & Family Dentistry */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                    Family &amp; Kids
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  Kids &amp; Family Dentistry
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  Fear-free, compassionate dental visits for toddlers, children, adults, and seniors. Fluoride protection, pit &amp; fissure sealants, and holistic oral exams.
                </p>
                <div className="space-y-1.5 mb-5 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Zero dental anxiety for children</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Cavity shields &amp; preventive sealants</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link href="/treatments#kids-family-dentistry" className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
                  Learn More <ArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href="https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20consult%20regarding%20Kids%20and%20Family%20Dentistry."
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Book Visit</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-12 text-center">
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-md shadow-blue-200 transition-all"
            >
              <span>View All Detailed Treatments &amp; Symptoms</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section (Hygiene & Clinical Excellence) */}
      <section id="why-us" className="py-12 sm:py-20 bg-slate-50 scroll-mt-16 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs sm:text-sm font-semibold mb-3 border border-emerald-200/80">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Patient-First Dental Excellence
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2 sm:mb-3">
              Why Patients Choose <span className="text-blue-600">Vallabh Dental Care</span>
            </h2>
            <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
              Recognized as one of the most hygienic, ethical, and patient-recommended dental clinics in Lucknow. Here is why families across Gomti Nagar trust Dr. Medha Upadhyay.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Primary Pillar: Hospital-Grade Hygiene */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full w-fit inline-block mb-2">
                  Hospital-Grade Hygiene
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  100% Autoclave Sterilization
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Multi-tier Class-B vacuum autoclave sterilization, spore-tested safety, and single-use disposable kits for 100% infection-free dental visits.
                </p>
              </div>
            </div>

            {/* Pillar 2: Gentle & Painless Care */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6" />
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 rounded-full w-fit inline-block mb-2">
                  Gentle Protocols
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  Virtually Painless Dentistry
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Say goodbye to dental anxiety. We use computer-controlled rotary instruments and precision local anesthesia for gentle, comfortable procedures.
                </p>
              </div>
            </div>

            {/* Pillar 3: Doctor-Led Care */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6" />
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2.5 py-0.5 rounded-full w-fit inline-block mb-2">
                  Doctor-Led Care
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  Personal Attention Every Visit
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Unlike commercial dental chains, you are personally diagnosed and treated by Dr. Medha Upadhyay with dedicated consultation time.
                </p>
              </div>
            </div>

            {/* Pillar 4: Transparent & Ethical Pricing */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-4">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 rounded-full w-fit inline-block mb-2">
                  Honest Advice
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  Transparent &amp; Ethical
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Upfront treatment plans with zero hidden costs, no surprise add-ons, and zero unnecessary procedures. Patient health is always our priority.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Reviews Section */}
      <ReviewsSection />

      {/* Structured FAQ Section (AEO / AIO) */}
      <FaqSection />

      {/* Contact & Clinic Visit Section (Zero-Jank Maps Experience) */}
      <section id="contact" className="py-12 sm:py-20 bg-slate-50 border-t border-slate-200/70 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden border border-slate-200/80">
            <div className="grid lg:grid-cols-2">
              
              {/* Left Contact Information */}
              <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs sm:text-sm font-semibold mb-3 border border-blue-100 w-fit">
                  <MapPin className="w-3.5 h-3.5" />
                  Clinic Location
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                  Visit Vallabh Dental Care
                </h2>
                <p className="text-xs sm:text-base text-slate-600 mb-6">
                  Conveniently situated in Sector 6, Khargapur, Gomti Nagar. New patients and dental emergencies are always welcomed.
                </p>

                <div className="space-y-4 sm:space-y-5">
                  {/* Address */}
                  <div className="flex gap-3">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 bg-blue-50 rounded-xl flex shrink-0 items-center justify-center text-blue-600 border border-blue-100/60">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">Clinic Address</h3>
                      <p className="text-slate-600 text-xs sm:text-sm mt-0.5 leading-relaxed">
                        152/6, Geeta Puri, Sector 6, Khargapur,<br />
                        Gomti Nagar, Lucknow, UP 226010
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-3">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 bg-blue-50 rounded-xl flex shrink-0 items-center justify-center text-blue-600 border border-blue-100/60">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">Call / WhatsApp</h3>
                      <a href="tel:+919236163027" className="text-blue-600 hover:text-blue-700 font-bold text-sm sm:text-base mt-0.5 inline-block">
                        +91 92361 63027
                      </a>
                      <p className="text-[11px] text-slate-400 mt-0.5">Appointments &amp; dental pain emergencies</p>
                    </div>
                  </div>

                  {/* Timings */}
                  <div className="flex gap-3">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 bg-blue-50 rounded-xl flex shrink-0 items-center justify-center text-blue-600 border border-blue-100/60">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">Consultation Hours</h3>
                      <p className="text-slate-600 text-xs sm:text-sm mt-0.5">Mon – Thu &amp; Sat: 4:30 PM – 8:00 PM</p>
                      <p className="text-slate-600 text-xs sm:text-sm">Sunday: 11:00 AM – 2:00 PM</p>
                      <p className="text-rose-600 text-xs sm:text-sm font-semibold">Friday: Closed (Weekly Off)</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Vallabh+Dental+Care,+152/6,+Geeta+Puri,+Sector+6,+Khargapur,+Gomti+Nagar,+Lucknow"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all"
                  >
                    <Navigation className="w-4 h-4 text-blue-400" />
                    Get Directions on Google Maps
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Book Visit on WhatsApp
                  </a>
                </div>
              </div>

              {/* Right Zero-Jank Maps View */}
              <div className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-full bg-slate-100 p-4 sm:p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-sm border border-slate-200/90 z-10 mb-4">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Gomti Nagar Landmark</h4>
                      <p className="text-[11px] text-slate-500">Sector 6, Khargapur (Near Geeta Puri)</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    Easy parking available. Accessible directly from Khargapur main road and Gomti Nagar extension.
                  </p>
                </div>

                {/* Embedded Responsive Map */}
                <div className="relative flex-1 w-full min-h-[220px] rounded-xl overflow-hidden shadow-inner border border-slate-200">
                  <iframe
                    src="https://maps.google.com/maps?q=Vallabh%20Dental%20Care%2C%20Sector%206%2C%20Gomti%20Nagar%2C%20Lucknow&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="absolute inset-0 w-full h-full border-0"
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Map Location of Vallabh Dental Care Gomti Nagar"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
