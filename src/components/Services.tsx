import { Code, Smartphone, Palette, BarChart, Zap, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom websites and web applications built with cutting-edge technologies for optimal performance.",
    color: "text-primary",
    hoverColor: "hover:border-primary",
  },
  {
    icon: Smartphone,
    title: "Mobile Solutions",
    description: "Native and cross-platform mobile apps that deliver seamless user experiences across all devices.",
    color: "text-secondary",
    hoverColor: "hover:border-secondary",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces designed to engage users and enhance brand identity.",
    color: "text-accent",
    hoverColor: "hover:border-accent",
  },
  {
    icon: BarChart,
    title: "Digital Marketing",
    description: "Strategic marketing campaigns that drive traffic, engagement, and conversions.",
    color: "text-primary",
    hoverColor: "hover:border-primary",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Speed up your digital presence with expert optimization for maximum efficiency.",
    color: "text-secondary",
    hoverColor: "hover:border-secondary",
  },
  {
    icon: Shield,
    title: "Security & Maintenance",
    description: "Comprehensive security solutions and ongoing maintenance to keep your systems safe.",
    color: "text-accent",
    hoverColor: "hover:border-accent",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="bg-gradient-primary bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive solutions tailored to your unique needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`group bg-card/50 backdrop-blur border-border ${service.hoverColor} transition-all hover:shadow-lg hover:-translate-y-1 animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <service.icon className={`w-12 h-12 ${service.color} mb-4 group-hover:scale-110 transition-transform`} />
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
