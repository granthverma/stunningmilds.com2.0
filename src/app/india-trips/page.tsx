import { MapPin, Star, Calendar, Users, Mountain } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { indiaTrips } from "@/data/india-trips";

export default function IndiaTrips() {
  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Mountain className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Incredible India</h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            Explore the diverse landscapes and rich culture of amazing India
          </p>
        </div>
      </section>

      <section className="bg-blue-50 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-blue-800 text-lg font-semibold">
            🏔️ {indiaTrips.length} Amazing Indian Destinations
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Discover India</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From snow-capped mountains to tropical beaches, experience the diversity of India
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {indiaTrips.map((trip) => (
              <Card key={trip.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={trip.image} 
                    alt={trip.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{trip.title}</h3>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 text-sm font-semibold">{trip.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{trip.region}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {trip.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {trip.difficulty}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{trip.description}</p>
                  
                  <div className="text-xs text-gray-500 mb-4">
                    <span className="font-semibold">Best Season:</span> {trip.bestSeason}
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t">
                    <div>
                      <span className="text-2xl font-bold text-blue-600">₹{trip.price}</span>
                      <span className="text-sm text-gray-500 ml-1">/person</span>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      Explore
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
              📞 Call 
+91-8094797778 to Book
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}