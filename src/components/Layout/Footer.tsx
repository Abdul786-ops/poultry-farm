import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
        <div className="space-y-4">
  {/* Logo + Motto Row */}
  <div className="flex items-center space-x-4">
    <img
      src="/lovable-uploads/80417f6a-0932-4b3c-a604-ea1f968bd200.png"
      alt="Muku's Poultry Farm"
      className="max-h-20 w-auto object-contain"
    />
    <span className="text-lg text-accent font-semibold">
      Starting with us, succeeding with us.
    </span>
  </div>

  {/* Description */}
  <p className="text-primary-foreground/80">
    Your trusted partner in quality poultry farming. From day-old chicks to farm equipment, we provide everything you need for a successful poultry business.
  </p>

  {/* Social Icons */}
  <div className="flex space-x-4">
    <Facebook className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
    <Instagram className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
    <Twitter className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
    <Youtube className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
  </div>
</div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-primary-foreground/80 hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/products" className="text-primary-foreground/80 hover:text-accent transition-colors">Products</Link></li>
              <li><Link to="/services" className="text-primary-foreground/80 hover:text-accent transition-colors">Services</Link></li>
              <li><Link to="/videos" className="text-primary-foreground/80 hover:text-accent transition-colors">Video Feed</Link></li>
              <li><Link to="/articles" className="text-primary-foreground/80 hover:text-accent transition-colors">Articles</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Products</h3>
            <ul className="space-y-2">
              <li><Link to="/products/eggs" className="text-primary-foreground/80 hover:text-accent transition-colors">Fresh Eggs</Link></li>
              <li><Link to="/products/chicks" className="text-primary-foreground/80 hover:text-accent transition-colors">Day-Old Chicks</Link></li>
              <li><Link to="/products/broilers" className="text-primary-foreground/80 hover:text-accent transition-colors">Broiler Birds</Link></li>
              <li><Link to="/products/equipment" className="text-primary-foreground/80 hover:text-accent transition-colors">Farm Equipment</Link></li>
              <li><Link to="/products/feeds" className="text-primary-foreground/80 hover:text-accent transition-colors">Poultry Feeds</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
  <h3 className="text-lg font-semibold">Contact Us</h3>
  <div className="space-y-3">
    <div className="flex items-center space-x-3">
      <Phone className="h-5 w-5 text-accent" />
      <span className="text-primary-foreground/80">+256 758 203 026</span>
    </div>
    <div className="flex items-center space-x-3">
      <Phone className="h-5 w-5 text-accent" />
      <span className="text-primary-foreground/80">+256 707 800 634</span>
    </div>
    <div className="flex items-center space-x-3">
      <Mail className="h-5 w-5 text-accent" />
      <span className="text-primary-foreground/80">Mukupoultryfarm@gmail.com</span>
    </div>
    <div className="flex items-start space-x-3">
      <MapPin className="h-5 w-5 text-accent mt-1" />
      <span className="text-primary-foreground/80">
        Plot 123, Poultry Road<br />
        Kampala, Uganda
      </span>
    </div>
  </div>
</div>

        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2024 Muku's Poultry Farm Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;