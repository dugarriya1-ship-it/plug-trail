import { Zap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-forest-green text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-primary rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">EcoCharge</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Leading the electric revolution with sustainable, reliable, and accessible charging infrastructure for everyone.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Network</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Find Stations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Coverage Map</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Station Status</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Partner Locations</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">24/7 Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">App Download</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-600 mt-12 pt-8 text-center text-gray-300">
          <p>&copy; 2024 EcoCharge. All rights reserved. Powering a sustainable future.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;