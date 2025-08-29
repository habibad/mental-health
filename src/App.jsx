import React, { useState, useEffect } from "react";
import { Brain, Calendar, Phone, Mail, MapPin, Leaf, CheckCircle2, Menu, X, ChevronRight, Star, ArrowRight } from "lucide-react";

const PALETTE = {
  midnight: "#0B3D4E", // deep calm blue (primary)
  ocean: "#1B6B7A",    // teal-blue accent
  forest: "#1E5F3F",  // forest green
  gum: "#6A7F5B",      // muted eucalyptus
  sand: "#E8E3D7",     // warm neutral background
  cloud: "#F7F8FA",    // light background
  ink: "#0F172A"       // dark text
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1512025759352-c24139b3c5d9?q=80&w=1600&auto=format&fit=crop", // rolling hills sunrise
  river: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1600&auto=format&fit=crop", // river / gum trees
  farm: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",  // Australian farming landscape
  redSoil: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1600&auto=format&fit=crop", // red earth road
  hills: "https://images.unsplash.com/photo-1526481280698-8fcc13fd71e0?q=80&w=1600&auto=format&fit=crop", // rolling hills
  gumTrack: "https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?q=80&w=1600&auto=format&fit=crop", // gum tree path
};

const services = [
  {
    title: "Individual Therapy",
    desc: "One-on-one sessions tailored to anxiety, depression, trauma and life transitions.",
    bullets: ["Evidence-based modalities", "Strengths-focused", "Confidential & compassionate"],
    image: IMAGES.gumTrack,
    icon: Brain
  },
  {
    title: "NDIS & Care Coordination",
    desc: "Support with planning, advocacy and navigating services to meet your goals.",
    bullets: ["Goal setting & reviews", "Reports & assessments", "Team collaboration"],
    image: IMAGES.farm,
    icon: CheckCircle2
  },
  {
    title: "Family & Carer Support",
    desc: "Practical strategies and education for carers and family systems.",
    bullets: ["Psychoeducation", "Communication tools", "Crisis planning"],
    image: IMAGES.river,
    icon: Leaf
  }
];

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-white'}`} style={{borderColor: PALETTE.sand}}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl grid place-items-center transform transition-transform hover:scale-105" style={{background: PALETTE.midnight}}>
            <Brain className="h-6 w-6 text-white"/>
          </div>
          <div>
            <div className="font-bold tracking-tight text-lg" style={{color: PALETTE.midnight}}>Gum Tree Social Work</div>
            <div className="text-sm text-slate-500">Mental Health Social Worker</div>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {['Home','Services','Fees','About','Contact'].map(label => (
            <button key={label} className="hover:text-opacity-80 transition-all duration-200 hover:scale-105" style={{color: PALETTE.midnight}}>
              {label}
            </button>
          ))}
          <a href="https://www.halaxy.com/" target="_blank" rel="noreferrer" 
             className="px-6 py-3 rounded-xl text-white font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg flex items-center gap-2" 
             style={{background: PALETTE.forest}}>
            <Calendar className="h-4 w-4"/> Book Now
          </a>
        </nav>

        <button 
          className="lg:hidden p-2 rounded-lg transition-colors hover:bg-gray-100" 
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t bg-white/95 backdrop-blur-sm" style={{borderColor: PALETTE.sand}}>
          <div className="px-4 py-4 space-y-3">
            {['Home','Services','Fees','About','Contact'].map(label => (
              <button key={label} className="block w-full text-left py-3 text-sm font-medium transition-colors hover:text-opacity-80" 
                      style={{color: PALETTE.midnight}} onClick={() => setMobileOpen(false)}>
                {label}
              </button>
            ))}
            <a href="https://www.halaxy.com/" target="_blank" rel="noreferrer" 
               className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl text-white font-medium" 
               style={{background: PALETTE.forest}}>
              <Calendar className="h-4 w-4"/> Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={IMAGES.hero} 
          alt="Sunrise over rolling Australian hills" 
          className={`w-full h-full object-cover transition-all duration-1000 ${loaded ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`}
          onLoad={() => setLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"/>
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"/>
      </div>
      
      <div className="relative min-h-[75vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className={`transform transition-all duration-1000 delay-300 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white/95 mb-6" 
                 style={{background: `${PALETTE.ocean}aa`}}>
              <Leaf className="h-4 w-4"/> Trauma‑informed • Culturally safe • Evidence‑based
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-4xl leading-[1.1] mb-6">
              Find calm, build 
              <span className="block" style={{color: PALETTE.sand}}>capacity,</span>
              <span className="block">move forward</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mb-8 leading-relaxed">
              Mental Health Social Worker providing therapy, NDIS support and carer guidance across Australia.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://www.halaxy.com/" target="_blank" rel="noreferrer" 
                 className="group px-8 py-4 rounded-2xl text-white font-semibold inline-flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-2xl" 
                 style={{background: PALETTE.forest}}>
                <Calendar className="h-5 w-5 group-hover:rotate-12 transition-transform"/> 
                Book Appointment
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform"/>
              </a>
              
              <button className="group px-8 py-4 rounded-2xl font-semibold inline-flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 backdrop-blur-sm" 
                      style={{background: "rgba(255,255,255,0.15)", color: "white", border: "1px solid rgba(255,255,255,0.3)"}}>
                Learn More
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform"/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="py-20" style={{background: PALETTE.cloud}}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{color: PALETTE.midnight}}>
            How I can help
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Support that respects your story and culture. Practical, strengths‑based care grounded in evidence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <article 
                key={service.title}
                className={`group rounded-3xl overflow-hidden bg-white shadow-lg transition-all duration-500 hover:shadow-2xl cursor-pointer transform ${hoveredIndex === idx ? 'scale-105' : 'hover:scale-102'}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="h-12 w-12 rounded-2xl grid place-items-center backdrop-blur-sm" 
                         style={{background: "rgba(255,255,255,0.2)"}}>
                      <Icon className="h-6 w-6 text-white"/>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3" style={{color: PALETTE.ocean}}>
                    {service.title}
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <ul className="space-y-3 mb-6">
                    {service.bullets.map(bullet => (
                      <li key={bullet} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0" style={{color: PALETTE.forest}}/>
                        <span className="text-slate-700">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <a href="https://www.halaxy.com/" target="_blank" rel="noreferrer" 
                     className="group inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 hover:gap-3" 
                     style={{color: PALETTE.forest}}>
                    Book now 
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1"/>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AccessibilitySection() {
  return (
    <section className="py-20" style={{background: PALETTE.sand}}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <img 
              src={IMAGES.redSoil} 
              alt="Red earth country road with fence" 
              className="rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{color: PALETTE.midnight}}>
              Flexible, accessible care
            </h2>
            
            <p className="text-xl text-slate-700 leading-relaxed">
              Telehealth across Australia, with optional in‑person sessions by arrangement in Victoria. 
              Weekday appointments, with some after‑hours availability.
            </p>
            
            <div className="grid gap-4">
              {[
                "Halaxy secure booking & payments",
                "Medicare & NDIS options",
                "Clear fees, no surprises",
                "Evening & weekend availability"
              ].map(item => (
                <div key={item} className="flex items-center gap-4 p-4 bg-white/70 rounded-2xl backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-md">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0" style={{color: PALETTE.ocean}}/>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            
            <a href="https://www.halaxy.com/" target="_blank" rel="noreferrer"
               className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl mt-8"
               style={{background: PALETTE.forest}}>
              <Calendar className="h-5 w-5 group-hover:rotate-12 transition-transform"/>
              Check Availability
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform"/>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    "I felt heard and supported from day one.",
    "Practical tools I could use straight away.",
    "Culturally respectful and down‑to‑earth approach."
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{color: PALETTE.midnight}}>
            What clients say
          </h2>
          <p className="text-xl text-slate-600">Real feedback from people who've found their path forward</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((quote, idx) => (
            <blockquote key={idx} className="group bg-white border rounded-3xl p-8 shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
              <div className="flex gap-1 mb-4">
                {Array.from({length:5}).map((_,i) => (
                  <Star key={i} className="h-5 w-5 fill-current transition-all duration-200 group-hover:scale-110" 
                        style={{color: PALETTE.forest, animationDelay: `${i * 100}ms`}}/>
                ))}
              </div>
              <p className="text-lg text-slate-700 leading-relaxed font-medium">"{quote}"</p>
              <div className="mt-6 h-1 rounded-full transition-all duration-500 group-hover:w-full w-12" 
                   style={{background: PALETTE.ocean}}/>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden" style={{background: PALETTE.midnight}}>
      <div className="absolute inset-0 opacity-10">
        <img src={IMAGES.hills} alt="" className="w-full h-full object-cover"/>
      </div>
      
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Ready to take the next step?
        </h2>
        
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Book a session today or reach out with any questions. I'm here to support your journey.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://www.halaxy.com/" target="_blank" rel="noreferrer"
             className="group px-10 py-5 rounded-2xl text-white font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
             style={{background: PALETTE.forest}}>
            <Calendar className="h-6 w-6 group-hover:rotate-12 transition-transform"/>
            Book Your Session
            <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform"/>
          </a>
          
          <a href="tel:0400000000"
             className="group px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 backdrop-blur-sm flex items-center justify-center gap-3"
             style={{background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)"}}>
            <Phone className="h-6 w-6 group-hover:animate-pulse"/>
            Call Now
          </a>
        </div>
        
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-white/80">
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5"/>
            <span className="font-medium">0400 000 000</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5"/>
            <span className="font-medium">hello@gumtreesocialwork.au</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5"/>
            <span className="font-medium">Wurundjeri Country, VIC</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white border-t" style={{borderColor: PALETTE.sand}}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl grid place-items-center" style={{background: PALETTE.midnight}}>
                <Brain className="h-6 w-6 text-white"/>
              </div>
              <div>
                <div className="font-bold" style={{color: PALETTE.midnight}}>Gum Tree Social Work</div>
                <div className="text-sm text-slate-500">Mental Health Social Worker</div>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Culturally safe, trauma‑informed care across regional and metro Australia.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" style={{color: PALETTE.midnight}}>Pages</h4>
            <ul className="space-y-3 text-sm">
              {['Home','Services','Fees','About','Contact'].map(label => (
                <li key={label}>
                  <button className="hover:underline underline-offset-4 transition-all duration-200 hover:translate-x-1" style={{color: PALETTE.ocean}}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" style={{color: PALETTE.midnight}}>Contact</h4>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-center gap-3 group cursor-pointer hover:text-opacity-80">
                <Phone className="h-4 w-4 group-hover:animate-pulse" style={{color: PALETTE.ocean}}/>
                <a href="tel:0400000000">0400 000 000</a>
              </li>
              <li className="flex items-center gap-3 group cursor-pointer hover:text-opacity-80">
                <Mail className="h-4 w-4 group-hover:scale-110 transition-transform" style={{color: PALETTE.ocean}}/>
                <a href="mailto:hello@gumtreesocialwork.au">hello@gumtreesocialwork.au</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5" style={{color: PALETTE.ocean}}/>
                <span>Wurundjeri Country, VIC<br/>
                <small className="text-slate-500">(Telehealth Australia‑wide)</small></span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" style={{color: PALETTE.midnight}}>Hours</h4>
            <p className="text-sm text-slate-700 mb-6">
              Mon–Fri 9:00–17:00 AEST<br/>
              <small className="text-slate-500">Some after-hours available</small>
            </p>
            
            <a href="https://www.halaxy.com/" target="_blank" rel="noreferrer" 
               className="group inline-flex items-center gap-3 px-6 py-3 rounded-2xl text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
               style={{background: PALETTE.ocean}}>
              <Calendar className="h-5 w-5 group-hover:rotate-12 transition-transform"/>
              Book via Halaxy
            </a>
          </div>
        </div>
        
        <div className="border-t pt-8 mt-12 text-center text-sm text-slate-500" style={{borderColor: PALETTE.sand}}>
          <p>© {new Date().getFullYear()} Gum Tree Social Work. ABN 00 000 000 000.</p>
          <p className="mt-2">Professional mental health services • AASW Accredited • Medicare Provider</p>
        </div>
      </div>
    </footer>
  );
}

export default function MentalHealthHomepage() {
  return (
    <div className="min-h-screen" style={{background: PALETTE.cloud}}>
      <Header />
      <Hero />
      <ServicesSection />
      <AccessibilitySection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}