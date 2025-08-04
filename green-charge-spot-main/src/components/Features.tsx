import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Shield, Clock, Map, Smartphone, Leaf } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: "Ultra-Fast Charging",
      description: "DC fast charging up to 350kW. Get 200+ miles of range in just 15 minutes."
    },
    {
      icon: Map,
      title: "Nationwide Network",
      description: "Access over 10,000 charging stations across the country with seamless connectivity."
    },
    {
      icon: Smartphone,
      title: "Smart App Control",
      description: "Find, reserve, and pay for charging sessions through our intuitive mobile app."
    },
    {
      icon: Shield,
      title: "Reliable & Secure",
      description: "99.5% uptime with advanced security features and 24/7 monitoring."
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Charge anytime, anywhere with round-the-clock station availability."
    },
    {
      icon: Leaf,
      title: "100% Renewable",
      description: "All our charging stations are powered by clean, renewable energy sources."
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-background to-mint-green/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Why Choose 
            <span className="bg-gradient-to-r from-primary to-electric-green bg-clip-text text-transparent"> EcoCharge</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the future of electric vehicle charging with our cutting-edge infrastructure and innovative technology.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 bg-gradient-to-br from-card to-mint-green/5">
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-electric-green rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;