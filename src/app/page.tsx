"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plane, Mountain, Calendar, Users, Heart, Star, MapPin, Sparkles, Shield, Users as GroupIcon, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const featuredTrips = [
  {
    id: 1,
    title: "Bali Paradise Escape",
    type: "International",
    price: 1299,
    duration: "7 Days",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: Plane,
    country: "Indonesia"
  },
  {
    id: 2,
    title: "Himalayan Trekking",
    type: "India",
    price: 499,
    duration: "6 Days",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1464822759849-deb748c1e52e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: Mountain,
    country: "Himachal Pradesh"
  },
  {
    id: 3,
    title: "Goa Beach Weekend",
    type: "Weekend",
    price: 199,
    duration: "3 Days",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: Calendar,
    country: "Goa"
  },
  {
    id: 4,
    title: "Group Ladakh Adventure",
    type: "Group",
    price: 899,
    duration: "8 Days",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1580548254596-1efba80b9c3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    icon: Users,
    country: "Ladakh"
  }
];

const specialOffers = [
  {
    id: 1,
    title: "Christmas in Switzerland",
    price: 1899,
    image: "https://images.unsplash.com/photo-1543083115-4c387495f1e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    discount: "15% OFF"
  },
  {
    id: 2,
    title: "New Year in Dubai",
    price: 1599,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    discount: "10% OFF"
  }
];

const testimonials = [
  {
    id: 1,
    name: "Sarah K.",
    rating: 5,
    comment: "Best travel experience ever! The guides were amazing and everything was perfectly organized.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 2,
    name: "Mike T.",
    rating: 5,
    comment: "Our group had an incredible time. Will definitely book with Stunning Milds again!",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
  }
];

const features = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your safety is our top priority with experienced guides"
  },
  {
    icon: Sparkles,
    title: "Premium Experiences",
    description: "Curated adventures for unforgettable memories"
  },
  {
    icon: GroupIcon,
    title: "Small Groups",
    description: "Intimate groups for personalized attention"
  }
];

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    title: "Discover Your Next Adventure",
    subtitle: "Experience accessible adventures that create lifelong memories"
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    title: "Explore Beautiful Destinations",
    subtitle: "From mountains to beaches, we've got you covered"
  },
  {
    image: "https://images.unsplash.com/photo-1464822759849-deb748c1e52e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    title: "Create Unforgettable Memories",
    subtitle: "Join our community of happy travelers"
  }
];

const fadeIn = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setIsPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Slider */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto p-4">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            key={currentSlide}
          >
            {heroSlides[currentSlide].title}
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            key={currentSlide + 'subtitle'}
          >
            {heroSlides[currentSlide].subtitle}
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button size="lg" className="text-lg px-8 py-6 bg-green-600 hover:bg-green-700">
              Explore All Trips
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white/10">
              📞 +91-8094797778
            </Button>
          </motion.div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index);
                setIsPlaying(false);
              }}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </section>

      {/* Animated Story Section */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-4xl font-bold mb-8 gradient-text"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Our Story
            </motion.h2>
            
            <motion.div 
              className="text-lg text-gray-700 leading-relaxed space-y-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <p>
                At Stunning Milds, we began with a shared passion for exploration and a vision to transform 
                the travel experience for adventurers across India.
              </p>
              <p>
                What started as a small idea among like-minded enthusiasts has now grown into a dynamic 
                community committed to making travel accessible, transparent, and unforgettable.
              </p>
              <p>
                Founded by a team driven by the desire to break away from the conventional, we recognized 
                the need for a more personalized and community-focused approach in the travel industry.
              </p>
              <p>
                Today, Stunning Milds stands as a testament to our dedication to crafting seamless, 
                budget-friendly travel experiences, ensuring that every trip is as enriching as it is enjoyable.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <Button className="bg-green-600 hover:bg-green-700">
                <Play className="w-4 h-4 mr-2" />
                Watch Our Story
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose Stunning Milds?</h2>
            <p className="text-xl text-gray-600">Premium adventures designed for everyone</p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="text-center p-6 hover-lift"
                variants={fadeIn}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="w-8 h-8 text-green-600" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Trips */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Featured Adventures</h2>
            <p className="text-xl text-gray-600">Handpicked experiences for every type of traveler</p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {featuredTrips.map((trip) => (
              <motion.div
                key={trip.id}
                variants={fadeIn}
                whileHover={{ y: -10 }}
              >
                <Card className="overflow-hidden group">
                  <div className="aspect-video overflow-hidden">
                    <motion.img 
                      src={trip.image} 
                      alt={trip.title}
                      className="w-full h-48 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <trip.icon className="w-4 h-4 text-green-600 mr-2" />
                        <span className="text-sm text-gray-600">{trip.type}</span>
                      </div>
                      <div className="flex items-center text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-semibold ml-1">{trip.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-2">{trip.title}</h3>
                    
                    <div className="flex items-center text-gray-600 mb-3">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{trip.country}</span>
                    </div>
                    
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm text-gray-600">{trip.duration}</span>
                      <span className="text-2xl font-bold text-green-600">${trip.price}</span>
                    </div>
                    
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-green-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 mr-2" />
              <h2 className="text-4xl font-bold">Special Offers</h2>
            </div>
            <p className="text-xl">Limited time deals for your next adventure</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {specialOffers.map((offer) => (
              <motion.div
                key={offer.id}
                className="relative overflow-hidden rounded-2xl group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.img 
                  src={offer.image} 
                  alt={offer.title}
                  className="w-full h-64 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
                  <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold absolute top-4 right-4">
                    {offer.discount}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{offer.title}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold">${offer.price}</span>
                    <Button className="bg-white text-green-600 hover:bg-gray-100">
                      Book Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">What Travelers Say</h2>
            <p className="text-xl text-gray-600">Join thousands of satisfied adventurers</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="p-6">
                  <div className="flex items-center mb-4">
                    <motion.img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                      whileHover={{ scale: 1.1 }}
                    />
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <div className="flex text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <motion.p 
                    className="text-gray-600 italic"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    "{testimonial.comment}"
                  </motion.p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white-to-r from-green-700 to-green-900 text-black">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            className="text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Ready for Your Adventure?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Join thousands of travelers who have experienced the magic of Stunning Milds
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button size="lg" className="bg-white text-green-700 hover:bg-gray-100 px-8 text-lg">
              📞 Call +91-8094797778
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}