import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { getTotalItems } = useCart();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/AboutUs" }, // Added About Us link
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "Videos", href: "/videos" },
    { name: "Articles", href: "/articles" },
    { name: "Marketplace", href: "/marketplace" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-slate-900 shadow-xl sticky top-0 z-50">
      {/* Top Header Bar */}
      <div className="border-b border-slate-700">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity flex-shrink-0">
              <img
                src="/lovable-uploads/80417f6a-0932-4b3c-a604-ea1f968bd200.png"
                alt="Muku's Poultry Farm"
                className="h-16 w-auto sm:h-20"
              />
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl sm:text-2xl">Muku's Poultry</span>
                <span className="text-sm text-gray-400 hidden sm:block">
                  Starting with us, succeeding with us.
                </span>
              </div>
            </Link>

            {/* Search Bar - Center */}
            <div className="flex-1 max-w-2xl mx-8 hidden md:block">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search for day-old chicks, eggs, equipment..."
                  className="pl-12 pr-4 py-3 bg-slate-800 border-slate-600 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500 rounded-lg"
                />
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-1">
              <Button variant="ghost" size="sm" className="text-white hover:bg-slate-700 px-3 py-2 rounded-lg">
                <User className="h-4 w-4 mr-2" />
                <span className="hidden lg:block">Sign In</span>
              </Button>
              <div className="w-px h-6 bg-slate-600 mx-1"></div>
              <Button variant="ghost" size="sm" className="text-white hover:bg-slate-700 px-3 py-2 rounded-lg hidden lg:block">
                Register
              </Button>
              <div className="w-px h-6 bg-slate-600 mx-1 hidden lg:block"></div>

              <Link to="/cart">
                <Button variant="ghost" size="sm" className="text-white hover:bg-slate-700 px-3 py-2 rounded-lg relative">
                  <ShoppingCart className="h-5 w-5" />
                  {getTotalItems() > 0 && (
                    <Badge className="absolute -top-1 -right-1 bg-red-600 text-white text-xs h-5 w-5 rounded-full flex items-center justify-center">
                      {getTotalItems()}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-slate-700 lg:hidden ml-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu Bar */}
      <div className="bg-slate-800">
        <div className="container mx-auto px-4">
          <nav className="hidden lg:flex justify-center"> {/* Centered Menu */}
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-6 py-4 text-sm font-medium transition-all duration-300 hover:bg-slate-700 border-b-2 ${
                  isActive(item.href)
                    ? "text-blue-400 border-blue-400 bg-slate-700"
                    : "text-gray-300 border-transparent hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden bg-slate-800 px-4 py-3 border-b border-slate-700">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search products..."
            className="pl-12 pr-4 py-2 bg-slate-900 border-slate-600 text-white placeholder:text-gray-400 focus:border-blue-500 rounded-lg"
          />
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <nav className="lg:hidden bg-slate-700 border-t border-slate-600">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`block px-6 py-4 text-gray-300 hover:text-white hover:bg-slate-600 transition-colors duration-200 border-b border-slate-600 last:border-b-0 ${
                isActive(item.href) ? "text-blue-400 bg-slate-600" : ""
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
