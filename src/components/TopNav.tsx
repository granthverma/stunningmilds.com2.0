'use client';
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mountain, Phone, Sparkles, Search, Menu, X, 
  Calendar, Building, BookOpen, User, CreditCard,
  MapPin, Users, Heart, ChevronDown, Home
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const quickLinks = [
  { label: "Upcoming Trips", icon: Calendar, href: "/upcoming-trips" },
  { label: "About Us", icon: User, href: "/about-us" },
  { label: "Festival", icon: Sparkles, href: "/christmas-new-year" },
  { label: "Corporate Tours", icon: Building, href: "/corporate-tours" },
  { label: "Travel Blogs", icon: BookOpen, href: "/blogs" },
  { label: "Payments", icon: CreditCard, href: "/payments" }
];

const adventureCategories = [
  {
    label: "International",
    icon: MapPin,
    items: [
      { name: "All International", href: "/international-trips" },
      { name: "Bali Packages", href: "/international-trips" },
      { name: "Thai Adventures", href: "/international-trips" }
    ]
  },
  {
    label: "India", 
    icon: Mountain,
    items: [
      { name: "All India Trips", href: "/india-trips" },
      { name: "Himalayan Treks", href: "/india-trips" },
      { name: "Kerala Backwaters", href: "/india-trips" }
    ]
  },
  {
    label: "Weekend",
    icon: Calendar,
    items: [
      { name: "All Weekend Trips", href: "/weekend-getaways" },
      { name: "Quick Escapes", href: "/weekend-getaways" },
      { name: "City Breaks", href: "/weekend-getaways" }
    ]
  },
  {
    label: "Group",
    icon: Users,
    items: [
      { name: "All Group Tours", href: "/group-tours" },
      { name: "Friends Trips", href: "/group-tours" },
      { name: "Solo Travel Groups", href: "/group-tours" }
    ]
  },
  {
    label: "Honeymoon",
    icon: Heart,
    items: [
      { name: "All Honeymoon", href: "/honeymoon-packages" },
      { name: "Romantic Getaways", href: "/honeymoon-packages" },
      { name: "Luxury Honeymoons", href: "/honeymoon-packages" }
    ]
  }
];

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileScreen, setIsMobileScreen] = useState(false);
  const [screenSize, setScreenSize] = useState({ width: 0, height: 0 });

  // Detect screen size
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setScreenSize({ width, height });
      
      // Treat 820×1180 and 768×1024 as mobile screens
      const isTargetMobileSize = 
        (width === 820 && height === 1180) || 
        (width === 768 && height === 1024) ||
        (width < 1024); // Also treat smaller screens as mobile
      
      setIsMobileScreen(isTargetMobileSize);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Perform search action here
      alert(`Searching for: ${searchQuery}`);
      setOpen(false);
      setSearchQuery("");
    }
  };

  const handleSearchClose = () => {
    setOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="bg-gradient-to-r from-green-800 via-green-700 to-green-600 text-white relative overflow-hidden">
      {/* Decorative elements with motion */}
      <motion.div 
        className="absolute top-0 right-0 w-20 h-20 bg-green-900 opacity-20 rounded-full -translate-y-12 translate-x-12"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-16 h-16 bg-green-900 opacity-20 rounded-full translate-y-8 -translate-x-8"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      
      <div className="container mx-auto px-3 py-2 relative z-10">
        {/* Main navigation row - Mobile layout for target screens */}
        <div className="flex items-center justify-between">
          {/* Left: Hamburger + Search (Mobile only) */}
          {isMobileScreen ? (
            <div className="flex items-center">
              {/* Hamburger menu */}
              <motion.div 
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10 h-10 w-10 mr-2"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
              </motion.div>
              
              {/* Search icon */}
              <motion.div 
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10 h-10 w-10"
                  onClick={() => setOpen(!open)}
                >
                  <Search className="w-5 h-5" />
                </Button>
              </motion.div>
            </div>
          ) : (
            /* Desktop: Logo on left */
            <motion.div 
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/" className="flex items-center">
                <div className="p-1 bg-white/10 rounded-full mr-4">
                  <img 
                    src="https://stunningmilds.com/wp-content/uploads/elementor/thumbs/Untitled-design-1-qs8s3cyv4nab3907z4tbshv2us6rbpood1ahwgrroo.png" 
                    alt="Stunning Milds Logo"
                    className="w-8 h-8 object-contain"
                  />
                </div>
              </Link>
            </motion.div>
          )}

          {/* Center: Logo (Mobile only) */}
          {isMobileScreen && (
            <motion.div 
              className="flex items-center justify-center absolute left-1/2 transform -translate-x-1/2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/" className="flex items-center justify-center">
                <div className="p-1.5 bg-white/10 rounded-full">
                  <img 
                    src="https://stunningmilds.com/wp-content/uploads/elementor/thumbs/Untitled-design-1-qs8s3cyv4nab3907z4tbshv2us6rbpood1ahwgrroo.png" 
                    alt="Stunning Milds Logo"
                    className="w-9 h-9 object-contain"
                  />
                </div>
              </Link>
            </motion.div>
          )}

          {/* Right: Phone number (Mobile only) */}
          {isMobileScreen ? (
            <motion.div 
              className="flex items-center"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <a href="tel:+918094797778" className="flex items-center space-x-1 bg-white/10 px-3 py-2 rounded-full text-sm">
                <Phone className="w-4 h-4 text-yellow-300" />
                <span className="whitespace-nowrap">91-8094797778</span>
              </a>
            </motion.div>
          ) : (
            /* Desktop: Search, Links, Phone */
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="flex flex-1 max-w-[240px] mx-2">
                <div className="relative group w-full">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-hover:text-green-500 transition-colors" />
                  <Input
                    type="search"
                    aria-label="Search destinations"
                    placeholder="🌍 Find your next adventure..."
                    className="pl-4 pr-10 py-2 h-10 rounded-full text-sm border border-gray-200 focus:border-green-400 focus:ring-0 
                              bg-white w-full shadow-md group-hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-0.5"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
                  />
                </div>
              </div>

              {/* Quick Links */}
              <div className="flex items-center space-x-2">
                {quickLinks.map((link) => (
                  <Button
                    key={link.label}
                    asChild
                    variant="ghost"
                    size="sm"
                    className="text-white hover:text-green-200 hover:bg-white/10 rounded-full text-xs font-medium group px-3 py-2 h-9"
                  >
                    <Link href={link.href} className="flex items-center">
                      <span className="group-hover:scale-105 transition-transform">{link.label}</span>
                    </Link>
                  </Button>
                ))}
              </div>
              
              {/* Phone Number */}
              <motion.div 
                className="flex items-center space-x-1 bg-white/10 px-4 py-2 rounded-full"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                transition={{ duration: 0.2 }}
              >
                <Phone className="w-4 h-4 text-yellow-300" />
                <span className="text-sm whitespace-nowrap">+91-8094797778</span>
              </motion.div>
            </div>
          )}
        </div>

        {/* Mobile Search Input (appears when search icon is clicked) */}
        <AnimatePresence>
          {open && isMobileScreen && (
            <motion.div 
              className="mt-3"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <form onSubmit={handleSearch} className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    autoFocus
                    type="search"
                    placeholder="Search destinations..."
                    className="pl-10 pr-3 py-2 h-12 rounded-full text-base border border-gray-200 
                              focus:border-green-400 focus:ring-0 bg-white shadow-sm w-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <X 
                  onClick={handleSearchClose}
                  className="w-6 h-6 text-gray-500 cursor-pointer hover:text-red-500" 
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enhanced Mobile Menu with Adventure Categories */}
        <AnimatePresence>
          {isMobileMenuOpen && isMobileScreen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-3 bg-green-800 rounded-lg overflow-hidden shadow-xl"
            >
              <div className="p-5">
                {/* Brand Header */}
                <div className="flex items-center justify-center mb-6 pb-3 border-b border-green-700">
                  <div className="p-1.5 bg-white/10 rounded-full mr-3">
                    <img 
                      src="https://stunningmilds.com/wp-content/uploads/elementor/thumbs/Untitled-design-1-qs8s3cyv4nab3907z4tbshv2us6rbpood1ahwgrroo.png" 
                      alt="Stunning Milds Logo"
                      className="w-7 h-7 object-contain"
                    />
                  </div>
                  <h2 className="text-xl font-bold text-white">Stunning Milds</h2>
                </div>

                {/* Home Link */}
                <div className="mb-5">
                  <Link
                    href="/"
                    className="flex items-center p-3 text-white hover:bg-green-700 rounded-lg transition-colors text-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Home className="w-6 h-6 mr-3" />
                    <span className="font-medium">Home</span>
                  </Link>
                </div>

                {/* Adventure Categories */}
                <div className="mb-6">
                  <h3 className="text-green-100 font-semibold mb-4 text-base uppercase tracking-wide pl-1">
                    Adventure Categories
                  </h3>
                  <div className="space-y-2">
                    {adventureCategories.map((category) => (
                      <div key={category.label} className="border-b border-green-700/50 last:border-b-0">
                        <button
                          onClick={() => setOpenMobileCategory(
                            openMobileCategory === category.label ? null : category.label
                          )}
                          className="flex items-center justify-between w-full p-4 text-left text-white hover:bg-green-700 rounded-lg transition-colors text-base"
                        >
                          <div className="flex items-center">
                            <category.icon className="w-5 h-5 mr-3" />
                            <span className="font-medium">{category.label} Trips</span>
                          </div>
                          <ChevronDown 
                            className={`w-5 h-5 transition-transform ${
                              openMobileCategory === category.label ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        
                        <AnimatePresence>
                          {openMobileCategory === category.label && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="pl-11 space-y-2 pb-2"
                            >
                              {category.items.map((item) => (
                                <Link
                                  key={item.name}
                                  href={item.href}
                                  className="block py-2 px-4 text-base text-green-100 hover:text-white hover:bg-green-700/50 rounded-lg transition-colors"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {item.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Links */}
                <div className="mb-6">
                  <h3 className="text-green-100 font-semibold mb-4 text-base uppercase tracking-wide pl-1">
                    Quick Links
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {quickLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="flex items-center p-4 text-white hover:bg-green-700 rounded-lg transition-colors text-base"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <link.icon className="w-5 h-5 mr-3" />
                        <span className="font-medium">{link.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Call to Action */}
                <div className="pt-5 border-t border-green-700">
                  <Button 
                    className="w-full bg-green-500 hover:bg-green-400 text-white font-semibold py-4 text-base"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call +91-8094797778
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}