import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import heroImage from "@assets/image_1763449354110.png";

export default function Hero() {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[70vh] flex items-center scroll-mt-16" data-testid="section-hero">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="flex" data-testid="rating-stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-white/90 font-medium">Trusted by 500+ customers</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6" data-testid="text-hero-heading">
            Expert Auto Care You Can Trust
          </h1>

          <p className="text-xl text-white/90 mb-8 max-w-2xl" data-testid="text-hero-subheading">
            Professional mechanics dedicated to keeping your vehicle running smoothly. Quality service, honest pricing, and customer satisfaction guaranteed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={scrollToBooking}
              className="text-lg h-12"
              data-testid="button-hero-book"
            >
              Book Service Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToBooking}
              className="text-lg h-12 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
              data-testid="button-hero-learn"
            >
              Learn More
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-white/80">
            <div data-testid="info-hours">
              <p className="text-sm text-white/60">HOURS</p>
              <p className="font-semibold">Mon-Fri: 8AM - 6PM</p>
            </div>
            <div data-testid="info-location">
              <p className="text-sm text-white/60">LOCATION</p>
              <p className="font-semibold">Downtown Auto Center</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
