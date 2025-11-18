import { MapPin, Phone, Mail, Clock } from "lucide-react";
import logoImage from "@assets/image_1763449537390.png";

export default function Footer() {
  return (
    <footer className="bg-card border-t" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <img src={logoImage} alt="Jujars Mechanics" className="h-12 w-auto mb-4" data-testid="img-footer-logo" />
            <p className="text-muted-foreground mb-4">
              Your trusted partner for professional auto care and maintenance.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-services"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-booking"
                >
                  Book Now
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("team")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-about"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-phone">
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <a href="mailto:info@jujarsmechanics.com" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-email">
                  info@jujarsmechanics.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground" data-testid="text-footer-address">
                  123 Auto Street<br />Downtown, ST 12345
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Hours</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-muted-foreground">
                  <p data-testid="text-hours-weekday">Mon-Fri: 8:00 AM - 6:00 PM</p>
                  <p data-testid="text-hours-saturday">Sat: 9:00 AM - 4:00 PM</p>
                  <p data-testid="text-hours-sunday">Sun: Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <p data-testid="text-copyright">
            © {new Date().getFullYear()} Jujars Mechanics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
