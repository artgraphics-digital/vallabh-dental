import Link from 'next/link';
import type { Metadata } from 'next';
import { 
  ShieldCheck, 
  Sparkles, 
  Smile, 
  Activity, 
  HeartHandshake, 
  Baby, 
  CheckCircle2, 
  PhoneCall, 
  MessageCircle, 
  Clock, 
  MapPin,
  HelpCircle,
  BadgeCheck
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Flagship Dental Treatments in Gomti Nagar, Lucknow | Book Appointment",
  description: "⭐ 5.0 Rated. Painless Single-Sitting RCT, Lifelong Dental Implants, Teeth Cleaning & Invisible Aligners at Vallabh Dental Care, Gomti Nagar. 📲 Book Appointment: +91 92361 63027.",
  keywords: [
    "Root Canal Treatment in Gomti Nagar Lucknow",
    "Single Sitting RCT Khargapur",
    "Dental Implants Khargapur Lucknow",
    "Teeth Whitening and Cleaning Gomti Nagar",
    "Clear Aligners and Braces Lucknow",
    "Painless Tooth Extraction Gomti Nagar",
    "Wisdom Tooth Removal Lucknow",
    "Kids and Pediatric Dentist Lucknow",
    "Best Dental Treatments in Gomti Nagar",
    "Vallabh Dental Care Flagship Treatments",
    "Dr Medha Upadhyay Dentist Lucknow"
  ],
  alternates: {
    canonical: "https://www.vallabhdental.in/treatments",
  },
  openGraph: {
    title: "Flagship Dental Treatments | Vallabh Dental Care Lucknow",
    description: "Where 100% Sterilization Meets Painless Dental Care in Khargapur, Gomti Nagar led by Dr. Medha Upadhyay (BDS, MDS Prosthodontics).",
    url: "https://www.vallabhdental.in/treatments",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Vallabh Dental Care Clinic Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Flagship Dental Treatments | Vallabh Dental Care Lucknow",
    description: "Where 100% Sterilization Meets Painless Dental Care in Khargapur, Gomti Nagar led by Dr. Medha Upadhyay (BDS, MDS Prosthodontics).",
    images: ["/logo.png"],
  },
};

export default function TreatmentsPage() {
  const treatments = [
    {
      id: "root-canal",
      title: "Root Canal Treatment (RCT)",
      category: "Endodontics",
      shortDesc: "Single-sitting, microscopic rotary endodontics to relieve acute pain and preserve natural teeth permanently.",
      detailedDesc:
        "Root Canal Treatment at Vallabh Dental Care eliminates deep pulp infections, throbbing toothaches, and abscesses while saving your natural tooth from extraction. Utilizing rotary endodontic micro-files, electronic apex locators, and bio-ceramic hermetic obturation, Dr. Medha Upadhyay performs virtually painless single-sitting and multi-visit root canals, followed by custom-fitted high-strength zirconia or ceramic crowns.",
      highlights: [
        "Single-sitting RCT capability",
        "Rotary endodontics for pinpoint accuracy",
        "Bio-ceramic hermetic canal sealing",
        "Durable zirconia & porcelain crown options"
      ],
      symptoms: ["Severe throbbing or radiating toothache", "Lingering sensitivity to hot or cold foods", "Gum swelling, pimple, or tenderness near tooth", "Darkening or discoloration of a single tooth"],
      duration: "1–2 Sessions (Single-sitting available)",
      icon: <Activity className="w-7 h-7 sm:w-8 sm:h-8" />,
      badge: "Single-Sitting RCT",
    },
    {
      id: "dental-implants",
      title: "Dental Implants",
      category: "Implantology",
      shortDesc: "Permanent, medical-grade titanium roots that restore 100% natural chewing strength, jawbone health, and aesthetic perfection.",
      detailedDesc:
        "Dental implants represent the modern gold standard in restorative dentistry for replacing lost or extracted teeth. Surgically anchored into the jawbone, bio-inert titanium posts osseointegrate with living bone tissue, halting bone resorption and preserving facial symmetry. From single missing front or back teeth to implant-supported bridges and full-mouth rehabilitations, our Khargapur clinic offers world-class implant solutions.",
      highlights: [
        "100% bio-compatible titanium fixtures",
        "Preserves adjacent teeth without shaving",
        "Prevents jawbone shrinkage and facial sagging",
        "Natural chewing power matching natural teeth"
      ],
      symptoms: ["Missing one or multiple natural teeth", "Loose, uncomfortable, or clicking dentures", "Difficulty chewing healthy fruits, nuts, or meats", "Premature aging or sunken cheeks from bone loss"],
      duration: "Multi-stage with lifelong longevity",
      icon: <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8" />,
      badge: "Permanent Replacement",
    },
    {
      id: "teeth-whitening-cleaning",
      title: "Teeth Whitening & Cleaning",
      category: "Preventive & Cosmetic",
      shortDesc: "Ultrasonic tartar scaling and clinical enamel whitening to reverse staining, stop bleeding gums, and refresh oral health.",
      detailedDesc:
        "Sub-gingival calculus (tartar) and dental plaque biofilm are the root causes of bleeding gums, bad breath (halitosis), and destructive periodontal disease. Our professional dental prophylaxis combines state-of-the-art ultrasonic scaling to safely remove hardened deposits without enamel abrasion, paired with medical-grade whitening protocols that brighten teeth 3–5 shades safely.",
      highlights: [
        "Gentle ultrasonic calculus scaling",
        "Stain removal from tea, coffee & tobacco",
        "Immediate relief for bleeding or inflamed gums",
        "Zero long-term enamel damage or erosion"
      ],
      symptoms: ["Bleeding gums when brushing or flossing", "Persistent bad breath (halitosis)", "Yellowish, brown, or tobacco surface staining", "Hard, gritty calculus accumulation along gumlines"],
      duration: "Single Session: 30–45 Minutes",
      icon: <Sparkles className="w-7 h-7 sm:w-8 sm:h-8" />,
      badge: "Glow & Hygiene",
    },
    {
      id: "orthodontics-aligners",
      title: "Clear Aligners & Braces",
      category: "Orthodontics",
      shortDesc: "Discreet transparent aligners and modern brackets for adults and teens seeking straight teeth with zero food restrictions.",
      detailedDesc:
        "Crooked, crowded, or spaced teeth do not just impact your smile's aesthetics—they trap food, create difficult-to-clean pockets, and cause uneven bite wear. Vallabh Dental Care offers advanced digital clear aligners—custom 3D-fabricated transparent trays that gently align your teeth. Removable, virtually invisible, and exceptionally comfortable.",
      highlights: [
        "Nearly invisible transparent aligner trays",
        "100% removable for eating, flossing & brushing",
        "Zero painful metal wires or cheek abrasions",
        "Predictable digital treatment tracking"
      ],
      symptoms: ["Crooked, overlapping, or rotated teeth", "Noticeable gaps (diastema) between teeth", "Overbite, underbite, or crossbite issues", "Difficulty flossing tight, crowded spaces"],
      duration: "6–18 Months (Personalized protocol)",
      icon: <Smile className="w-7 h-7 sm:w-8 sm:h-8" />,
      badge: "Invisible Aligners",
    },
    {
      id: "painless-extractions",
      title: "Painless & Wisdom Extractions",
      category: "Oral Surgery",
      shortDesc: "Atraumatic surgical protocols and precision anesthesia for comfortable, fear-free tooth and wisdom teeth removals.",
      detailedDesc:
        "When a tooth is severely damaged beyond restorative salvage or when impacted third molars (wisdom teeth) cause agonizing pain and gum infections, Dr. Medha Upadhyay performs gentle, atraumatic extractions. Using tissue-preserving instruments and modern local anesthetics, we ensure patient comfort during surgery and rapid post-operative socket healing.",
      highlights: [
        "Gentle, minimally invasive atraumatic techniques",
        "Surgical expertise for complex impacted wisdom teeth",
        "Advanced localized anesthesia for zero pain",
        "Comprehensive post-operative recovery support"
      ],
      symptoms: ["Severe jaw ache or difficulty opening mouth", "Partially erupted or horizontally impacted wisdom tooth", "Recurrent swelling or food impaction at rear gums", "Severely fractured or non-restorable tooth root"],
      duration: "20–40 Minutes",
      icon: <HeartHandshake className="w-7 h-7 sm:w-8 sm:h-8" />,
      badge: "Zero-Fear Surgery",
    },
    {
      id: "kids-family-dentistry",
      title: "Kids & Family Dentistry",
      category: "Pediatric & Preventive",
      shortDesc: "Compassionate, stress-free dental care for children, teens, and whole families—including fluoride shields and pit sealants.",
      detailedDesc:
        "Vallabh Dental Care creates a joyful, comforting environment designed to eliminate dental phobia from a child's earliest visits. We focus on preventive pedodontics—applying dental sealants over deep molars, fluoride remineralization treatments to stop early decay, and gentle tooth-colored fillings. We also provide routine family screenings and geriatric dental maintenance in Khargapur.",
      highlights: [
        "Child-friendly, fear-free compassionate consultations",
        "Cavity-preventing fluoride varnishes & pit sealants",
        "Habit counseling (thumb sucking, mouth breathing)",
        "Comprehensive whole-family preventive screenings"
      ],
      symptoms: ["Early childhood dental cavities (bottle caries)", "Sensitivity in young erupting permanent molars", "Routine first dental visit for toddlers & children", "Preventive bi-annual family oral examinations"],
      duration: "Routine session: 30 Minutes",
      icon: <Baby className="w-7 h-7 sm:w-8 sm:h-8" />,
      badge: "Child & Family Care",
    },
  ];

  const faqs = [
    {
      question: "Are root canal treatments painful at Vallabh Dental Care?",
      answer: "No. With advanced localized anesthetics, digital rotary endodontics, and gentle clinical protocols practiced by Dr. Medha Upadhyay, root canal therapy at Vallabh Dental Care is comfortable and painless—comparable to receiving a routine composite filling."
    },
    {
      question: "How long do dental implants last and what is the success rate?",
      answer: "With proper oral hygiene and regular dental checkups, titanium dental implants have an over 95% clinical success rate and are engineered to last a lifetime. They integrate directly with your jawbone to prevent bone deterioration."
    },
    {
      question: "What are the advantages of Clear Aligners over traditional metal braces?",
      answer: "Clear aligners are nearly invisible, smooth, and fully removable. You can take them out while eating, drinking, and brushing your teeth, ensuring no dietary restrictions and significantly easier oral hygiene compared to metal wires and brackets."
    },
    {
      question: "How often should I get ultrasonic teeth cleaning done?",
      answer: "Dentists recommend professional ultrasonic scaling and polishing every 6 months to remove hardened calculus (tartar) and bacterial plaque that normal brushing cannot reach, protecting against bleeding gums, pyorrhea, and bad breath."
    },
    {
      question: "Do you offer consultations for children and whole families?",
      answer: "Yes, Vallabh Dental Care is a family-first dental clinic located in Khargapur, Gomti Nagar. We provide gentle pediatric treatments for toddlers and kids, alongside specialized adult and geriatric dental care."
    },
    {
      question: "How do I schedule an appointment with Dr. Medha Upadhyay?",
      answer: "You can book directly by calling +91 92361 63027 or by messaging us on WhatsApp (+91 92361 63027). Our clinic is open Monday to Thursday and Saturday (4:30 PM – 8:00 PM) and Sunday (11:00 AM – 2:00 PM)."
    }
  ];

  // Schema.org MedicalWebPage & FAQPage for AI & Search Engine Rich Snippets
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vallabhdental.in/treatments#webpage",
        "url": "https://www.vallabhdental.in/treatments",
        "name": "Flagship Dental Treatments in Gomti Nagar, Lucknow | Vallabh Dental Care",
        "description": "Comprehensive guide to flagship dental treatments by Dr. Medha Upadhyay at Vallabh Dental Care, Khargapur, Gomti Nagar, Lucknow.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://www.vallabhdental.in/#website",
          "name": "Vallabh Dental Care",
          "url": "https://www.vallabhdental.in"
        },
        "about": {
          "@id": "https://www.vallabhdental.in/#dentist"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.vallabhdental.in/treatments#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.vallabhdental.in"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Treatments",
            "item": "https://www.vallabhdental.in/treatments"
          }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Flagship Dental Treatments at Vallabh Dental Care",
        "itemListElement": treatments.map((treatment, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": treatment.title,
          "description": treatment.detailedDesc,
          "url": `https://www.vallabhdental.in/treatments#${treatment.id}`
        }))
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vallabhdental.in/treatments#faq",
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <main className="min-h-screen flex flex-col bg-slate-50 overflow-x-clip max-w-full">
      {/* JSON-LD Schema markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header Section */}
      <section className="bg-white py-8 sm:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Where 100% Sterilization Meets Painless Dental Care</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-3 sm:mb-4 leading-tight">
            Flagship Dental <span className="text-blue-600">Treatments &amp; Care</span>
          </h1>
          <p className="text-xs sm:text-base text-slate-600 max-w-3xl mx-auto leading-relaxed">
            From single-sitting painless root canals and lifelong dental implants to invisible aligners and gentle family dentistry—experience world-class, hygienic dental care led by Dr. Medha Upadhyay in Khargapur, Gomti Nagar.
          </p>

          <div className="mt-5 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Hospital-Grade Sterilization
            </span>
            <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Gentle &amp; Pain-Free Care
            </span>
            <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Transparent Upfront Pricing
            </span>
          </div>

          {/* Quick jump navigation for treatments */}
          <div className="mt-6 sm:mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {treatments.map((t) => (
              <a
                key={t.id}
                href={`#${t.id}`}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 transition-colors shrink-0"
              >
                {t.title.split('(')[0].trim()}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Treatments Grid Section */}
      <section className="py-8 sm:py-16 flex-grow">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {treatments.map((treatment) => (
              <article
                key={treatment.id}
                id={treatment.id}
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs border border-slate-200/90 flex flex-col h-full hover:shadow-lg transition-all scroll-mt-24"
              >
                {/* Header Badge & Icon */}
                <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-xs">
                    {treatment.icon}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                      {treatment.badge}
                    </span>
                    <span className="text-[9px] sm:text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
                      {treatment.category}
                    </span>
                  </div>
                </div>

                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  {treatment.title}
                </h2>

                <p className="text-xs sm:text-sm font-semibold text-slate-700 mb-3 leading-normal">
                  {treatment.shortDesc}
                </p>

                <p className="text-xs sm:text-sm text-slate-500 mb-4 leading-relaxed">
                  {treatment.detailedDesc}
                </p>

                {/* Treatment Highlights */}
                <div className="mb-4 space-y-1.5">
                  <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-1.5">
                    Key Features
                  </h3>
                  {treatment.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-xs text-slate-600">
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Common Symptoms / Key Indicators */}
                <div className="bg-slate-50 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 mb-5 border border-slate-100 mt-auto">
                  <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-2">
                    When is this treatment needed?
                  </h3>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {treatment.symptoms.map((symptom, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 pt-2.5 border-t border-slate-200/60 text-[11px] text-slate-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Duration: <strong className="text-slate-700">{treatment.duration}</strong></span>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                  <a
                    href={`https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20consult%20regarding%20${encodeURIComponent(treatment.title)}%20at%20Vallabh%20Dental%20Care.`}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Book Consultation
                  </a>
                  <a
                    href="tel:+919236163027"
                    className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Call Clinic at +91 92361 63027"
                    aria-label="Call Clinic at +91 92361 63027"
                  >
                    <PhoneCall className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-10 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs sm:text-sm font-semibold mb-2">
              <HelpCircle className="w-4 h-4" /> Patient Questions Answered
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Clear, expert clinical answers verified by Dr. Medha Upadhyay.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1.5">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          {/* Bottom Consultation Banner */}
          <div className="mt-10 sm:mt-12 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
            <div className="space-y-1">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full text-white inline-block">
                Khargapur • Gomti Nagar
              </span>
              <h2 className="text-xl sm:text-2xl font-bold">Ready to consult Dr. Medha Upadhyay?</h2>
              <p className="text-blue-100 text-xs sm:text-sm">
                152/6, Geeta Puri, Sector 6, Khargapur, Gomti Nagar, Lucknow.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href="/#contact"
                className="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm hover:bg-slate-100 transition-all inline-flex items-center gap-1.5 shadow-sm"
              >
                <MapPin className="w-4 h-4 text-blue-600" />
                Clinic Map &amp; Hours
              </Link>
              <a
                href="https://wa.me/919236163027?text=Hello%20Dr.%20Medha%2C%20I%20would%20like%20to%20book%20a%20dental%20appointment."
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-1.5 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
