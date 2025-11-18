import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import logoImage from "@assets/image_1763449537390.png";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center gap-2">
            <img src={logoImage} alt="Jujars Mechanics" className="h-10 w-auto" data-testid="img-logo" />
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("services")}
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("booking")}
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-book"
            >
              Book Now
            </button>
            <button
              onClick={() => scrollToSection("team")}
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-team"
            >
              About
            </button>
            <a href="tel:+1234567890" className="text-foreground hover:text-primary transition-colors font-medium flex items-center gap-2" data-testid="link-phone">
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">(123) 456-7890</span>
            </a>
            <Button onClick={() => scrollToSection("booking")} data-testid="button-book-now">
              Book Service
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background" data-testid="menu-mobile">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => scrollToSection("services")}
              className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-mobile-services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("booking")}
              className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-mobile-book"
            >
              Book Now
            </button>
            <button
              onClick={() => scrollToSection("team")}
              className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-mobile-team"
            >
              About
            </button>
            <a href="tel:+1234567890" className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium" data-testid="link-mobile-phone">
              Call (123) 456-7890
            </a>
            <Button className="w-full" onClick={() => scrollToSection("booking")} data-testid="button-mobile-book">
              Book Service
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
