'use client';

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
   Calendar,  
   MapPin, Users, Heart, Mountain,
   X, ChevronDown, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const adventureCategories = [
  {
    label: "International",
    icon: MapPin,
    items: [
      { name: "All International", href: "/international-trips" },
      { name: "Bali Packages", href: "/international-trips" },
      { name: "Thai Adventures", href: "/international-trips" },
      { name: "European Tours", href: "/international-trips" }
    ]
  },
  {
    label: "India", 
    icon: Mountain,
    items: [
      { name: "All India Trips", href: "/india-trips" },
      { name: "Himalayan Treks", href: "/india-trips" },
      { name: "Kerala Backwaters", href: "/india-trips" },
      { name: "Rajasthan Culture", href: "/india-trips" }
    ]
  },
  {
    label: "Weekend",
    icon: Calendar,
    items: [
      { name: "All Weekend Trips", href: "/weekend-getaways" },
      { name: "Quick Escapes", href: "/weekend-getaways" },
      { name: "City Breaks", href: "/weekend-getaways" },
      { name: "Nature Retreats", href: "/weekend-getaways" }
    ]
  },
  {
    label: "Group",
    icon: Users,
    items: [
      { name: "All Group Tours", href: "/group-tours" },
      { name: "Friends Trips", href: "/group-tours" },
      { name: "Solo Travel Groups", href: "/group-tours" },
      { name: "Custom Groups", href: "/group-tours" }
    ]
  },
  {
    label: "Honeymoon",
    icon: Heart,
    items: [
      { name: "All Honeymoon", href: "/honeymoon-packages" },
      { name: "Romantic Getaways", href: "/honeymoon-packages" },
      { name: "Luxury Honeymoons", href: "/honeymoon-packages" },
      { name: "Beach Honeymoons", href: "/honeymoon-packages" }
    ]
  }
];

export default function MainNav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <nav className="bg-white shadow-lg relative">
      {/* Animated gradient borders */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-600 via-green-500 to-green-400 rounded-b-full"
        initial={{ opacity: 0.8 }}
        animate={{ opacity: 1 }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <div className="container mx-auto px-3 pt-2 pb-1">
        {/* Main navigation row - Centered */}
        <div className="flex items-center justify-center">
          
          {/* Desktop Categories with dropdown - Centered */}
          <div className="hidden lg:flex items-center justify-center space-x-1">
            {adventureCategories.map((category, index) => (
              <motion.div
                key={category.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onHoverStart={() => setHoveredItem(category.label)}
                onHoverEnd={() => setHoveredItem(null)}
              >
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      className="text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-full px-4 py-2 font-medium group text-sm relative"
                    >
                      {/* Animated background on hover */}
                      <motion.div 
                        className="absolute inset-0 bg-green-100 rounded-full"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                          scale: hoveredItem === category.label ? 1 : 0,
                          opacity: hoveredItem === category.label ? 1 : 0
                        }}
                        transition={{ duration: 0.2 }}
                      />
                      
                      <span className="flex items-center relative z-10">
                        <motion.span
                          animate={{ 
                            rotate: hoveredItem === category.label ? 5 : 0,
                            scale: hoveredItem === category.label ? 1.1 : 1
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          <category.icon className="w-4 h-4 mr-2" />
                        </motion.span>
                        {category.label}
                        <motion.span
                          animate={{ 
                            rotate: hoveredItem === category.label ? 180 : 0
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-3 h-3 ml-1" />
                        </motion.span>
                      </span>
                      
                      {/* Floating particles effect */}
                      <AnimatePresence>
                        {hoveredItem === category.label && (
                          <>
                            {[...Array(3)].map((_, i) => (
                              <motion.div
                                key={i}
                                className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ 
                                  scale: [0, 1, 0],
                                  opacity: [0, 1, 0],
                                  y: [0, -10, 0],
                                  x: [0, i === 0 ? -5 : i === 1 ? 5 : 0, 0]
                                }}
                                transition={{ 
                                  duration: 1.5,
                                  repeat: Infinity,
                                  delay: i * 0.2
                                }}
                              />
                            ))}
                          </>
                        )}
                      </AnimatePresence>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent 
                    className="w-48 border-green-200 shadow-lg"
                    asChild
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                    >
                      {category.items.map((item, idx) => (
                        <DropdownMenuItem key={item.name} asChild>
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                          >
                            <Link 
                              href={item.href} 
                              className="w-full cursor-pointer hover:text-green-600 hover:bg-green-50 text-sm flex items-center py-2 px-3"
                            >
                              <Sparkles className="w-3 h-3 mr-2 text-green-400" />
                              {item.name}
                            </Link>
                          </motion.div>
                        </DropdownMenuItem>
                      ))}
                    </motion.div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </motion.div>
            ))}
          </div>

          {/* Mobile menu button */}
          
        </div>

        {/* Mobile Categories Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden mt-3 bg-green-50 rounded-lg overflow-hidden shadow-inner"
            >
              <div className="p-4">
                {adventureCategories.map((category, index) => (
                  <motion.div 
                    key={category.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="mb-3 last:mb-0"
                  >
                    <button
                      onClick={() => setOpenMobileCategory(
                        openMobileCategory === category.label ? null : category.label
                      )}
                      className="flex items-center justify-between w-full p-3 text-left text-gray-700 hover:text-green-600 hover:bg-white rounded-lg transition-colors font-medium"
                    >
                      <div className="flex items-center">
                        <category.icon className="w-4 h-4 mr-2" />
                        <span>{category.label}</span>
                      </div>
                      <motion.div
                        animate={{ rotate: openMobileCategory === category.label ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </button>
                    
                    <AnimatePresence>
                      {openMobileCategory === category.label && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="pl-6 mt-1 space-y-1"
                        >
                          {category.items.map((item, idx) => (
                            <motion.div
                              key={item.name}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                            >
                              <Link
                                href={item.href}
                                className="block py-2 px-3 text-sm text-gray-600 hover:text-green-600 hover:bg-white/80 rounded-lg transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {item.name}
                              </Link>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom gradient border with animation */}
      <motion.div 
        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-green-300 to-green-200 rounded-t-full"
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 0.8 }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
    </nav>
  );
}