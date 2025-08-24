"use client"
import React, { useState, useEffect } from 'react';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // This will run after the component mounts
    setIsVisible(true);
    
    // Cleanup function (optional)
    return () => {
      // Any cleanup code if needed
    };
  }, []); // Empty dependency array means this runs once on mount

  return (
    <footer className="relative bg-gradient-to-r from-green-700 to-green-900 text-white py-12 overflow-hidden">
      {/* Background pattern and images */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-cover bg-center transform -translate-x-10 -translate-y-10 rotate-12" 
             style={{ backgroundImage: "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60')" }}></div>
        <div className="absolute bottom-0 right-0 w-1/4 h-1/4 bg-cover bg-center transform translate-x-10 translate-y-10 -rotate-12" 
             style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60')" }}></div>
        <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-cover bg-center rounded-full border-4 border-amber-400 border-opacity-30" 
             style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60')" }}></div>
      </div>

      {/* Animated elements */}
      <div className="absolute top-10 left-10 w-20 h-20 rounded-full border-2 border-amber-400 animate-ping opacity-10"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 rounded-full border-2 border-blue-300 animate-pulse opacity-20"></div>

      <div className="container relative z-10 mx-auto px-4 max-w-6xl">
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold mb-4 text-amber-400 flex items-center">
                <span className="mr-2 text-2xl animate-bounce">🌴</span> 
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-amber-500">
                  Stunning Milds
                </span>
              </h3>
              <p className="mb-4 text-blue-100 leading-relaxed">
                LG 65-A, Jagatpura Rd, near Jagatpura Flyover, Model Town, 
                Malviya Nagar, Jaipur, Rajasthan 302017
              </p>
              <div className="space-y-2 text-blue-100">
                <p className="flex items-center transition-transform duration-300 hover:translate-x-2">
                  <span className="mr-2">✉️</span>
                  <a
                    href="mailto:stunningmilds@gmail.com"
                    className="hover:text-amber-400 transition-colors"
                  >
                    stunningmilds@gmail.com
                  </a>
                </p>
                <p className="flex items-center transition-transform duration-300 hover:translate-x-2">
                  <span className="mr-2">📞</span>
                  <a
                    href="tel:8094797778"
                    className="hover:text-amber-400 transition-colors"
                  >
                    8094797778
                  </a>
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-amber-400 border-b border-blue-500 pb-2">Quick Links</h3>
              <ul className="space-y-3">
                {['Privacy Policy', 'Terms & Conditions', 'About Us', 'Contact Us'].map((item, index) => (
                  <li key={index}>
                    <a 
                      href={`/${item.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')}`} 
                      className="text-blue-100 hover:text-amber-400 transition-all duration-300 flex items-center group"
                    >
                      <span className="mr-2 transform group-hover:translate-x-1 transition-transform">→</span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Destinations */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-amber-400 border-b border-blue-500 pb-2">Destinations</h3>
              <ul className="space-y-3">
                {[
                  { name: 'International Trips', icon: '✈️' },
                  { name: 'India', icon: '🇮🇳' },
                  { name: 'Weekend Getaways', icon: '🏖️' },
                  { name: 'Group Tours', icon: '👨‍👩‍👧‍👦' }
                ].map((item, index) => (
                  <li key={index}>
                    <a 
                      href={`/${item.name.toLowerCase().replace(/\s+/g, '-')}`} 
                      className="text-blue-100 hover:text-amber-400 transition-all duration-300 flex items-center group"
                    >
                      <span className="mr-2 transform group-hover:scale-110 transition-transform">{item.icon}</span>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Media Icons */}
          <div className="mb-8 pt-8 border-t border-blue-500">
            <h3 className="text-center text-lg font-semibold mb-6 text-amber-400">Follow Our Adventures</h3>
            <div className="flex justify-center space-x-6">
              {[
                { name: 'Facebook', href: 'https://facebook.com/stunningmilds', color: 'bg-blue-600' },
                { name: 'Instagram', href: 'https://instagram.com/stunningmilds', color: 'bg-pink-600' },
                { name: 'Twitter', href: 'https://twitter.com/stunningmilds', color: 'bg-blue-400' },
                { name: 'YouTube', href: 'https://youtube.com/stunningmilds', color: 'bg-red-600' },
                { name: 'LinkedIn', href: 'https://linkedin.com/company/stunningmilds', color: 'bg-blue-700' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${social.color} hover:bg-amber-500 p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-6 shadow-lg`}
                  aria-label={social.name}
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {social.name === 'Facebook' && (
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    )}
                    {social.name === 'Instagram' && (
                      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 极速3 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 极速3.333 3.333 0 000-极速6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                    )}
                    {social.name === 'Twitter' && (
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 极速11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 极速0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    )}
                    {social.name === 'YouTube' && (
                      <path fillRule="evenodd" d="M19.812 5.418c.861.极速23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.极速768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" />
                    )}
                    {social.name === 'LinkedIn' && (
                      <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3极速v11zm-1.5-12.268c-.966 0-1.极速75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-blue-500 text-center">
            <div className="flex flex-col md:flex-row justify-center items-center space-y-3 md:space-y-0 md:space-x-6 text-sm text-blue-200">
              <a
                href="https://www.stunningmilds.com"
                className="hover:text-amber-400 transition-colors flex items-center group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="mr-2 transform group-hover:rotate-12 transition-transform">🌐</span> 
                www.stunningmilds.com
              </a>
              <span className="hidden md:inline">|</span>
              <a
                href="/privacy-policy"
                className="hover:text-amber-400 transition-colors flex items-center group"
              >
                <span className="mr-2 transform group-hover:scale-110 transition-transform">📝</span> 
                Privacy Policy
              </a>
            </div>
            <p className="mt-4 text-blue-200">© {new Date().getFullYear()} Stunning Milds. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;