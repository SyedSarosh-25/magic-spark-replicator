import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container-custom text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Ready to Transform Your Property?
        </h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
          Get a free, no-obligation quote today. Our team is ready to bring your vision to life.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-md font-medium hover:bg-orange-hover transition-colors"
        >
          Book a Free Consultation
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
