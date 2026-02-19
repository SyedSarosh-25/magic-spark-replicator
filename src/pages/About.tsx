import { Shield, Eye, Heart, Award } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";

const values = [
  { icon: Shield, title: "Quality First", desc: "We never cut corners. Every project receives our full attention to detail and premium materials." },
  { icon: Eye, title: "Transparency", desc: "Clear communication, honest pricing, and no hidden fees. You always know what to expect." },
  { icon: Heart, title: "Customer Focus", desc: "Your satisfaction drives everything we do. We listen, adapt, and deliver beyond expectations." },
  { icon: Award, title: "Professionalism", desc: "Licensed, insured, and committed to the highest standards of workmanship." },
];

const About = () => {
  return (
    <main className="pt-16">
      <PageHeader
        label="About Us"
        title="Building Trust, One Project at a Time"
        description="Magic Renovation is a team of dedicated professionals committed to delivering exceptional property maintenance services."
      />

      {/* Mission */}
      <section className="py-20 bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-label">Our Mission</p>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Transforming Properties, Exceeding Expectations
              </h2>
              <p className="text-muted-foreground mb-4">
                With years of experience serving homeowners, real estate agencies, and commercial property owners across Australia, we've built our reputation on quality craftsmanship and reliable service.
              </p>
              <p className="text-muted-foreground">
                From a fresh coat of paint to a complete renovation, our skilled team approaches every project with the same dedication and attention to detail. We believe your property deserves the best, and that's exactly what we deliver.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-12 flex flex-col items-center justify-center">
              <span className="text-6xl font-bold text-primary">10+</span>
              <span className="text-muted-foreground mt-2">Years of Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ background: "hsl(var(--section-alt))" }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-label">Our Values</p>
            <h2 className="text-3xl font-bold text-foreground">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-card border border-border rounded-lg p-6 text-center">
                <v.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
};

export default About;
