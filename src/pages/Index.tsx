import { Link } from "react-router-dom";
import { ArrowRight, Shield, Star, Clock, CheckCircle, Paintbrush, Home, Hammer, Fence, Wrench, HardHat, Quote } from "lucide-react";
import heroImage from "@/assets/hero-renovation.jpg";
import CTASection from "@/components/CTASection";

const services = [
  { icon: Paintbrush, title: "Interior Painting", desc: "Flawless interior finishes for every room in your home or office." },
  { icon: Home, title: "Exterior Painting", desc: "Weather-resistant coatings that protect and beautify your property." },
  { icon: Hammer, title: "Cabinet Painting", desc: "Refresh your kitchen and bathroom cabinets with premium paint." },
  { icon: Fence, title: "Deck & Fence", desc: "Restore and protect your outdoor timber structures." },
  { icon: Wrench, title: "Handyman Services", desc: "General repairs and maintenance for your home or business." },
  { icon: HardHat, title: "Flooring & Carpentry", desc: "Expert flooring installation and custom carpentry work." },
];

const whyUs = [
  { title: "Licensed & Insured", desc: "Fully licensed professionals with comprehensive insurance coverage." },
  { title: "Experienced Team", desc: "Over 10 years of combined experience in property maintenance." },
  { title: "Quality Guarantee", desc: "We stand behind every job with a 100% satisfaction guarantee." },
  { title: "Free Estimates", desc: "Transparent pricing with no hidden fees. Get a free quote today." },
];

const testimonials = [
  { text: "Magic Renovation transformed our home. The painting work was flawless and the team was incredibly professional. Highly recommend!", name: "Sarah M.", location: "Melbourne, VIC" },
  { text: "Best handyman service we've ever used. They fixed everything on time and within budget. Will definitely use again.", name: "James T.", location: "Sydney, NSW" },
  { text: "Our deck looks brand new! The team was punctual, tidy, and delivered exceptional quality work. Outstanding service.", name: "Linda K.", location: "Brisbane, QLD" },
];

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Professional renovation work" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="container-custom relative z-10 py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary border border-primary/30 rounded-full px-4 py-1.5 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Trusted by 500+ Australian Homeowners
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6">
              Transform Your Property with{" "}
              <span className="text-primary">Expert Renovation</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              From painting to carpentry, we deliver premium property maintenance services with unmatched quality and professionalism.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:bg-orange-hover transition-colors"
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-foreground/30 text-foreground px-6 py-3 rounded-md font-medium hover:bg-secondary transition-colors"
              >
                Our Services
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Fully Insured</span>
              <span className="flex items-center gap-2"><Star className="w-4 h-4 text-primary" /> 5-Star Rated</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> On-Time Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-label">What We Do</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Professional Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.title}
                to="/services"
                className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all hover:-translate-y-1"
              >
                <service.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{service.desc}</p>
                <span className="text-primary text-sm font-medium group-hover:underline">Learn More</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20" style={{ background: "hsl(var(--section-alt))" }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-label">Why Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Choose Magic Renovation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item) => (
              <div key={item.title} className="text-center">
                <CheckCircle className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-label">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-card border border-border rounded-lg p-6">
                <Quote className="w-8 h-8 text-primary/40 mb-4" />
                <p className="text-muted-foreground text-sm mb-6 italic">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
};

export default Index;
