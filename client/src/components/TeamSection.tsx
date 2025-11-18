import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import teamImage from "@assets/image_1763449348739.png";
import mechanicImage from "@assets/image_1763449343576.png";

const features = [
  "ASE Certified Mechanics",
  "15+ Years Experience",
  "Quality Parts Guaranteed",
  "Honest, Transparent Pricing",
];

export default function TeamSection() {
  return (
    <section id="team" className="py-16 sm:py-24 scroll-mt-16" data-testid="section-team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold" data-testid="text-team-heading">
              Meet Your Trusted Mechanics
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-team-description">
              At Jujars Mechanics, we're more than just a repair shop. We're your trusted partners in keeping your vehicle safe, reliable, and running at its best. Our team of certified professionals brings decades of combined experience to every job.
            </p>
            
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3" data-testid={`feature-${index}`}>
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-base font-medium">{feature}</p>
                </div>
              ))}
            </div>

            <Card className="bg-muted/30">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">OUR COMMITMENT</p>
                <p className="text-lg font-semibold">
                  "We treat every vehicle like it's our own, ensuring the highest quality service and customer satisfaction."
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col gap-6">
            <div className="relative rounded-lg overflow-hidden flex-1">
              <img
                src={teamImage}
                alt="Our professional mechanics team"
                className="w-full h-auto object-cover aspect-video rounded-lg"
                data-testid="img-team-main"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-lg overflow-hidden h-48">
                <img
                  src={mechanicImage}
                  alt="Experienced mechanic"
                  className="w-full h-full object-cover rounded-lg"
                  data-testid="img-team-secondary"
                />
              </div>
              <Card className="h-48 flex items-center justify-center p-6 bg-primary text-primary-foreground">
                <div className="text-center">
                  <p className="text-4xl font-bold mb-2" data-testid="text-stat-customers">500+</p>
                  <p className="text-sm">Happy Customers</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
