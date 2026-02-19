import { Paintbrush, Home, Hammer, Fence, Wrench, HardHat, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import serviceInterior from "@/assets/service-interior.jpg";
import serviceExterior from "@/assets/service-exterior.jpg";
import serviceCabinet from "@/assets/service-cabinet.jpg";
import serviceDeck from "@/assets/service-deck.jpg";
import serviceHandyman from "@/assets/service-handyman.jpg";
import serviceFlooring from "@/assets/service-flooring.jpg";

const services = [
  {
    icon: Paintbrush, title: "Interior Painting", image: serviceInterior,
    desc: "Transform your living spaces with our expert interior painting services. We use premium paints and meticulous techniques to deliver smooth, long-lasting finishes.",
    features: ["Walls & ceilings", "Trim & molding", "Colour consultation", "Eco-friendly paints"],
  },
  {
    icon: Home, title: "Exterior Painting", image: serviceExterior,
    desc: "Protect and beautify your property exterior with weather-resistant coatings applied by experienced professionals.",
    features: ["Surface preparation", "Weather-resistant coatings", "Brick & render painting", "Gutter painting"],
  },
  {
    icon: Hammer, title: "Cabinet Painting", image: serviceCabinet,
    desc: "Give your kitchen or bathroom a fresh, modern look without the cost of a full renovation.",
    features: ["Kitchen cabinets", "Bathroom vanities", "Custom colour matching", "Durable finishes"],
  },
  {
    icon: Fence, title: "Deck & Fence Painting", image: serviceDeck,
    desc: "Restore and protect your outdoor timber structures with quality stains and sealants.",
    features: ["Deck staining", "Fence painting", "Timber restoration", "Protective sealants"],
  },
  {
    icon: Wrench, title: "Handyman Services", image: serviceHandyman,
    desc: "From small repairs to maintenance tasks, our skilled handymen handle it all with efficiency.",
    features: ["General repairs", "Door & window fixes", "Shelving & mounting", "Plaster patching"],
  },
  {
    icon: HardHat, title: "Flooring & Carpentry", image: serviceFlooring,
    desc: "Expert flooring installation and custom carpentry solutions for residential and commercial properties.",
    features: ["Timber flooring", "Laminate installation", "Custom shelving", "Deck building"],
  },
];

const Services = () => {
  return (
    <main className="pt-16">
      <PageHeader
        label="Our Expertise"
        title="Professional Services"
        description="We offer a comprehensive range of property maintenance and renovation services across Australia."
      />

      <section className="py-20 bg-background">
        <div className="container-custom space-y-20">
          {services.map((service, i) => {
            const isReversed = i % 2 === 1;
            return (
              <div
                key={service.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}
              >
                <div className={isReversed ? "lg:order-2" : ""}>
                  <service.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="inline-flex items-center bg-primary text-primary-foreground px-6 py-2.5 rounded-md text-sm font-medium hover:bg-orange-hover transition-colors"
                  >
                    Get a Quote
                  </Link>
                </div>
                <div className={isReversed ? "lg:order-1" : ""}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-64 lg:h-80 object-cover rounded-lg"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection />
    </main>
  );
};

export default Services;
