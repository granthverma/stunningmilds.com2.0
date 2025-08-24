export interface IndiaTrip {
    id: number;
    title: string;
    region: string;
    duration: string;
    difficulty: string;
    price: number;
    rating: number;
    image: string;
    description: string;
    bestSeason: string;
  }
  
  export const indiaTrips: IndiaTrip[] = [
    {
      id: 1,
      title: "Himalayan Trekking Adventure",
      region: "Himachal Pradesh",
      duration: "6 Days",
      difficulty: "Moderate",
      price: 499,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1464822759849-deb748c1e52e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Breathtaking treks through the mighty Himalayas with stunning mountain views",
      bestSeason: "March - June, September - November"
    },
    {
      id: 2,
      title: "Kerala Backwaters Cruise",
      region: "Kerala",
      duration: "4 Days",
      difficulty: "Easy",
      price: 399,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Serene houseboat experience through Kerala's beautiful backwaters",
      bestSeason: "October - March"
    },
    {
      id: 3,
      title: "Rajasthan Cultural Tour",
      region: "Rajasthan",
      duration: "7 Days",
      difficulty: "Easy",
      price: 699,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1532664189809-02133fee698d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Explore royal palaces and golden deserts of majestic Rajasthan",
      bestSeason: "October - March"
    },
    {
      id: 4,
      title: "Goa Beach Paradise",
      region: "Goa",
      duration: "5 Days",
      difficulty: "Easy",
      price: 449,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Sun, sand, and Portuguese heritage in beautiful Goa beaches",
      bestSeason: "October - March"
    },
    {
      id: 5,
      title: "Kashmir Valley Retreat",
      region: "Jammu & Kashmir",
      duration: "5 Days",
      difficulty: "Easy",
      price: 599,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1571593186395-4130b2f60a98?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Experience the paradise on earth with stunning lakes and gardens",
      bestSeason: "April - October"
    },
    {
      id: 6,
      title: "Varanasi Spiritual Journey",
      region: "Uttar Pradesh",
      duration: "3 Days",
      difficulty: "Easy",
      price: 299,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Spiritual awakening on the banks of sacred Ganges river",
      bestSeason: "October - March"
    },
    {
      id: 7,
      title: "Ladakh Road Trip",
      region: "Ladakh",
      duration: "8 Days",
      difficulty: "Challenging",
      price: 899,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1580548254596-1efba80b9c3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Epic road trip through high mountain passes and Buddhist monasteries",
      bestSeason: "June - September"
    },
    {
      id: 8,
      title: "Andaman Island Escape",
      region: "Andaman Islands",
      duration: "6 Days",
      difficulty: "Easy",
      price: 799,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Crystal clear waters and pristine beaches in tropical paradise",
      bestSeason: "October - May"
    }
  ];