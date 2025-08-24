'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function HoneymoonPackages() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const packages = [
    {
      id: 1,
      title: "Tropical Paradise",
      description: "7 days in luxurious overwater bungalows with private infinity pools",
      price: "$3,499",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      features: ["Private beach dinner", "Couples spa treatment", "Sunset cruise"]
    },
    {
      id: 2,
      title: "European Romance",
      description: "10-day tour through Italy's most romantic destinations",
      price: "$4,899",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      features: ["Private gondola ride", "Wine tasting experience", "Historic castle stay"]
    },
    {
      id: 3,
      title: "Mountain Escape",
      description: "Secluded luxury cabin with breathtaking mountain views",
      price: "$2,999",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      features: ["Private hot tub", "Hiking adventures", "Cozy fireplace evenings"]
    }
  ];

  const testimonials = [
    {
      id: 1,
      names: "John & Diana",
      package: "Tropical Paradise",
      text: "The most magical experience of our lives. Waking up to crystal clear waters right from our bed was beyond dreams."
    },
    {
      id: 2,
      names: "Michael & Sarah",
      package: "European Romance",
      text: "Every detail was perfect. From the private gondola ride in Venice to the wine tasting in Tuscany."
    }
  ];

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerChildren = {
    visible: { transition: { staggerChildren: 0.2 } }
  };

  const slideIn = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-pink-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-pink-500 to-pink-700 text-white py-20 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-white opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 30 + 10}px`
              }}
              animate={{
                y: [0, -100],
                opacity: [0, 0.3, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 5
              }}
            >
              ❤
            </motion.div>
          ))}
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Honeymoon Packages
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Romantic escapes for unforgettable memories
          </motion.p>
          <motion.button 
            className="bg-white text-pink-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-pink-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            Explore Packages
          </motion.button>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center mb-16 text-pink-700"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Exclusive Packages
          </motion.h2>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            variants={staggerChildren}
            initial="hidden"
            animate="visible"
          >
            {packages.map((pkg) => (
              <motion.div 
                key={pkg.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl"
                variants={fadeIn}
                whileHover={{ y: -10 }}
              >
                <div className="h-48 overflow-hidden">
                  <motion.img 
                    src={pkg.image} 
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-pink-700 mb-3">{pkg.title}</h3>
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  <ul className="mb-4">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-center mb-2">
                        <span className="text-pink-500 mr-2">❤</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-pink-600">{pkg.price}</span>
                    <motion.button 
                      className="bg-pink-500 hover:bg-pink-600 text-white py-2 px-6 rounded-full transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Details
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-pink-50 px-4">
        <div className="container mx-auto">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center mb-16 text-pink-700"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Memories That Last Forever
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id}
                className="bg-white p-8 rounded-2xl shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-pink-200 rounded-full flex items-center justify-center text-pink-700 text-2xl font-bold mr-4">
                    {testimonial.names.split(' ').map(name => name[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.names}</h4>
                    <p className="text-pink-600">{testimonial.package}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-500 to-pink-700 text-white">
        <motion.div 
          className="container mx-auto text-center px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Begin Your Journey Together</h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">Let us craft the perfect romantic getaway for your special beginning</p>
          <motion.button 
            className="bg-white text-pink-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-pink-100 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us Today
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}