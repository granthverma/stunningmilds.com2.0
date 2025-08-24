import { MapPin, Star, Calendar, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const internationalTrips = [
  {
    id: 1,
    title: "Bali Paradise",
    country: "Indonesia",
    duration: "7 Days",
    groupSize: "12 People",
    price: 1299,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "Experience the perfect blend of culture, beaches, and nightlife"
  },
  {
    id: 2,
    title: "Thai Adventures",
    country: "Thailand",
    duration: "10 Days",
    groupSize: "15 People",
    price: 1499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "Explore ancient temples and pristine islands"
  }
];

export default function InternationalTrips() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">International Adventures</h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            Discover breathtaking destinations across the globe with our curated international trips
          </p>
        </div>
      </section>

      {/* Trips Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured International Trips</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {internationalTrips.map((trip) => (
              <Card key={trip.id} className="overflow-hidden group hover-lift">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={trip.image} 
                    alt={trip.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{trip.title}</h3>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 text-sm">{trip.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{trip.country}</span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {trip.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {trip.groupSize}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{trip.description}</p>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-green-600">${trip.price}</span>
                    <Button>View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}