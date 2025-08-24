import { Calendar, MapPin, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const weekendTrips = [
  {
    id: 1,
    title: "Rishikesh Adventure Weekend",
    location: "Uttarakhand",
    duration: "2 Days",
    price: 199,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1580251451919-5a34b3c6c749?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "River rafting, yoga, and spiritual experiences"
  },
  {
    id: 2,
    title: "Jaipur Cultural Weekend",
    location: "Rajasthan",
    duration: "2 Days",
    price: 249,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1532664189809-02133fee698d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "Explore royal palaces and vibrant markets"
  }
  // Add 6 more weekend trips...
];

export default function WeekendGetaways() {
  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-r from-orange-500 to-orange-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Calendar className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Weekend Getaways</h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            Perfect short trips to escape the city and recharge
          </p>
        </div>
      </section>
      {/* Add content similar to other pages */}
    </div>
  );
}