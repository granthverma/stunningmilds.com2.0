// app/about-us/page.tsx
export default function AboutUs() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl">
            
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gray-50 text-gray-800">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-semibold mb-4">Our Story</h2>
          <p className="mb-6">
            At Stunning Milds, we began with a shared passion for exploration and a vision to transform the travel experience for adventurers across India. 
            What started as a small idea among like-minded enthusiasts has now grown into a dynamic community committed to making travel accessible, transparent, and unforgettable. 
            Founded by a team driven by the desire to break away from the conventional, we recognized the need for a more personalized and community-focused approach in the travel industry. 
            We set out to create a space where travelers can connect, share experiences, and embark on journeys that go beyond the ordinary.
          </p>
          <p className="mb-6">
            Today, Stunning Milds stands as a testament to our dedication to crafting seamless, budget-friendly travel experiences, ensuring that every trip is as enriching as it is enjoyable. 
            Join us as we continue to explore new horizons and inspire others to do the same. At Stunning Milds, we’re more than a travel company; we’re a collective of explorers committed to redefining the way people experience travel. 
            Want to know how we got here?
          </p>

          {/* Timeline */}
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>2021 –</strong> We started with a vision to create personalized travel experiences and launched our first curated travel packages from Jaipur.</li>
            <li><strong>2022 –</strong> Successfully organized over 100 tours, creating unforgettable memories for travelers across India.</li>
            <li><strong>2023 –</strong> Expanded our services to include international travel packages, offering unique journeys to destinations around the world.</li>
            <li><strong>2024 –</strong> Introduced tailored corporate getaways and adventure trips, cementing our place as a leader in innovative travel solutions.</li>
          </ul>
        </div>
      </section>

     
    </div>
  );
}
