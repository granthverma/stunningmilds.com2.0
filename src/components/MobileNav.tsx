'use client';

import { useState } from "react";
import { Menu, MapPin, Mountain, Calendar, Users, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const adventureItems = [
    { label: "International Trips", icon: MapPin },
    { label: "India Trips", icon: Mountain },
    { label: "Weekend Getaways", icon: Calendar },
    { label: "Group Experiences", icon: Users },
    { label: "Romantic Escapes", icon: Heart }
  ];

  const quickItems = [
    { label: "Christmas & New Year", icon: Sparkles },
    { label: "Upcoming Trips", icon: Calendar },
    { label: "Corporate Tours", icon: Users },
    { label: "Travel Blogs", icon: Sparkles },
    { label: "Our Story", icon: Sparkles },
    { label: "Easy Payments", icon: Sparkles }
  ];

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden rounded-full bg-green-50 text-green-700">
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80 bg-gradient-to-b from-green-50 to-white border-r-0">
        <SheetHeader>
          <SheetTitle className="text-green-700 text-2xl font-bold">🌿 StunningMilds</SheetTitle>
        </SheetHeader>
        
        <div className="mt-8 space-y-6">
          <div>
            <h3 className="text-green-800 font-semibold mb-3 px-4">Adventure Categories</h3>
            <div className="space-y-2">
              {adventureItems.map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  className="w-full justify-start text-green-700 hover:bg-green-100 rounded-xl"
                  onClick={() => setIsOpen(false)}
                >
                  <item.icon className="w-4 h-4 mr-3" />
                  {item.label}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-green-800 font-semibold mb-3 px-4">Quick Links</h3>
            <div className="space-y-2">
              {quickItems.map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  className="w-full justify-start text-gray-600 hover:bg-green-50 rounded-xl"
                  onClick={() => setIsOpen(false)}
                >
                  <item.icon className="w-4 h-4 mr-3" />
                  {item.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-green-200">
            <Button className="w-full bg-green-600 hover:bg-green-700 rounded-full gap-2">
              📞 +91-9090403075
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}