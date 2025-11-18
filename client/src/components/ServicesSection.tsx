import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench, Gauge, Battery, Wind, Settings, Droplet } from "lucide-react";

const services = [
  {
    icon: Droplet,
    title: "Oil Change",
    description: "Regular oil changes to keep your engine running smoothly and efficiently.",
    price: "From $49",
  },
  {
    icon: Gauge,
    title: "Brake Service",
    description: "Complete brake inspection, repair, and replacement for your safety.",
    price: "From $89",
  },
  {
    icon: Settings,
    title: "Tire Rotation",
    description: "Extend tire life and improve handling with regular rotations.",
    price: "From $35",
  },
  {
    icon: Wrench,
    title: "Engine Diagnostics",
    description: "Advanced computer diagnostics to identify and fix engine issues.",
    price: "From $75",
  },
  {
    icon: Wind,
    title: "AC Repair",
    description: "Keep cool with our air conditioning inspection and repair services.",
    price: "From $99",
  },
  {
    icon: Battery,
    title: "Battery Service",
    description: "Battery testing, charging, and replacement to keep you on the road.",
    price: "From $129",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-muted/30 scroll-mt-16" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-services-heading">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-description">
            Comprehensive auto care services to keep your vehicle in top condition
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover-elevate h-full flex flex-col" data-testid={`card-service-${index}`}>
              <CardHeader className="gap-2 flex-1">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2" data-testid={`icon-service-${index}`}>
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold text-primary" data-testid={`price-service-${index}`}>
                  {service.price}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
