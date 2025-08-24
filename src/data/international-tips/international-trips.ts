export interface Trip {
    id: number;
    title: string;
    country: string;
    duration: string;
    groupSize: string;
    price: number;
    rating: number;
    image: string;
    description: string;
    highlights?: string[];
  }
  
  export const internationalTrips: Trip[] = [
    {
      id: 1,
      title: "Bali Paradise Escape",
      country: "Indonesia",
      duration: "7 Days",
      groupSize: "12 People",
      price: 1299,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Experience the perfect blend of culture, beaches, and nightlife in beautiful Bali",
      highlights: ["Ubud Rice Terraces", "Sacred Temples", "Beach Clubs", "Traditional Dance"]
    },
    {
      id: 2,
      title: "Thai Island Hopping",
      country: "Thailand",
      duration: "10 Days",
      groupSize: "15 People",
      price: 1499,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1528181304800-259b08848526?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Explore ancient temples and pristine islands in Thailand",
      highlights: ["Phi Phi Islands", "Buddhist Temples", "Floating Markets", "Thai Massage"]
    },
    {
      id: 3,
      title: "European Dream Tour",
      country: "Multiple Countries",
      duration: "14 Days",
      groupSize: "10 People",
      price: 2899,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Visit Paris, Rome, and Barcelona in one incredible journey",
      highlights: ["Eiffel Tower", "Colosseum", "Sagrada Familia", "Local Cuisine"]
    },
    {
      id: 4,
      title: "Dubai Luxury Experience",
      country: "UAE",
      duration: "5 Days",
      groupSize: "8 People",
      price: 1999,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Luxury desert safaris and modern city wonders",
      highlights: ["Burj Khalifa", "Desert Safari", "Gold Souk", "Palm Jumeirah"]
    },
    {
      id: 5,
      title: "Japanese Cultural Journey",
      country: "Japan",
      duration: "9 Days",
      groupSize: "12 People",
      price: 2199,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "From Tokyo to Kyoto, experience traditional Japan",
      highlights: ["Mount Fuji", "Ancient Temples", "Bullet Train", "Sushi Making"]
    },
    {
      id: 6,
      title: "Australian Coastal Adventure",
      country: "Australia",
      duration: "12 Days",
      groupSize: "14 People",
      price: 2499,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Explore Sydney, Melbourne, and the Great Barrier Reef",
      highlights: ["Sydney Opera House", "Great Barrier Reef", "Wildlife Safari", "Wine Tasting"]
    },
    {
      id: 7,
      title: "New Zealand Nature Tour",
      country: "New Zealand",
      duration: "11 Days",
      groupSize: "10 People",
      price: 2299,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Lord of the Rings landscapes and adventure activities",
      highlights: ["Milford Sound", "Hobbiton", "Glacier Hiking", "Maori Culture"]
    },
    {
      id: 8,
      title: "Vietnam Cultural Discovery",
      country: "Vietnam",
      duration: "8 Days",
      groupSize: "16 People",
      price: 1199,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Halong Bay, ancient towns, and delicious cuisine",
      highlights: ["Halong Bay Cruise", "Ancient Hoi An", "Street Food", "Water Puppet Show"]
    }
  ];