import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container-max px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
              <span className="text-accent-foreground font-heading font-bold text-sm">PC</span>
            </div>
            <span className="font-heading font-semibold text-lg">PakConstruct</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Building Pakistan's future with excellence, transparency, and unwavering commitment to quality.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {["Home", "About", "Services", "Projects", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="hover:text-accent transition-colors">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {["Residential Construction", "Commercial Projects", "Real Estate", "Project Management"].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/70">
            <li className="flex items-start gap-2"><MapPin size={14} className="mt-1 flex-shrink-0" /> 45-C, Main Boulevard, Gulberg III, Lahore</li>
            <li className="flex items-center gap-2"><Phone size={14} /> +92 300 1234567</li>
            <li className="flex items-center gap-2"><Mail size={14} /> info@pakconstruct.pk</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center text-sm text-primary-foreground/50">
        © {new Date().getFullYear()} PakConstruct. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
