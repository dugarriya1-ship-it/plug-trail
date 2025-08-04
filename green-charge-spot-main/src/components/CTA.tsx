import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-forest-green via-primary to-electric-green">
      <div className="container mx-auto px-4">
        <div className="text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Go Electric?
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of drivers who have made the switch to sustainable transportation. Start your electric journey today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="secondary" size="lg" className="px-8 py-6 text-lg">
              <Download className="mr-2 h-5 w-5" />
              Download App
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-6 text-lg border-white text-white hover:bg-white hover:text-primary">
              Find Stations Near You
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold mb-2">500M+</div>
              <div className="opacity-90">kWh Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-2">1M+</div>
              <div className="opacity-90">Happy Drivers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-2">50+</div>
              <div className="opacity-90">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-2">Carbon</div>
              <div className="opacity-90">Neutral Network</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;