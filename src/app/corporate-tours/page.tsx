"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Amit Sharma",
    role: "HR Manager, TechCorp",
    text: "Our corporate tour was flawlessly organized. The team bonding activities were amazing!",
    image: "/images/client1.jpg",
  },
  {
    name: "Priya Mehta",
    role: "Director, FinEdge",
    text: "Stunning Milds made our annual retreat unforgettable. Highly recommended!",
    image: "/images/client2.jpg",
  },
  {
    name: "Rohit Verma",
    role: "Team Lead, InnovateX",
    text: "From travel to stay, everything was smooth. Our employees had a fantastic experience.",
    image: "/images/client3.jpg",
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-10">What Our Clients Say</h2>

        <div className="relative max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <img
                src={testimonials[current].image}
                alt={testimonials[current].name}
                className="w-20 h-20 mx-auto rounded-full mb-4 object-cover"
              />
              <p className="text-lg italic mb-4">“{testimonials[current].text}”</p>
              <h4 className="font-semibold">{testimonials[current].name}</h4>
              <span className="text-gray-500 text-sm">{testimonials[current].role}</span>
            </motion.div>
          </AnimatePresence>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-6 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full ${
                  index === current ? "bg-gray-800" : "bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
