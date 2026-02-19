import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-primary text-primary-foreground font-bold text-sm rounded px-2 py-1">MR</span>
              <span className="font-bold text-lg text-foreground">Magic Renovation</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Professional property maintenance and renovation services across Australia.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/services" className="hover:text-primary transition-colors">Interior Painting</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Exterior Painting</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Cabinet Painting</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Handyman Services</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +61 458 658 817</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> muhammad.arfan4022@gmail.com</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Melbourne, VIC</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          © 2024 Magic Renovation. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
