import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  // Helper function to use placeholder images
  const getPlaceholderUrl = (name: string, width = 500, height = 500) => {
    return `/api/placeholder?width=${width}&height=${height}&text=${encodeURIComponent(name)}`;
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-50 to-green-100 py-20 md:py-32">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
              Bring Nature Into Your <span className="text-green-600">Home</span> With Green Plants
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Discover the beauty and benefits of having green plants in your living space. Our carefully selected plants improve air quality, reduce stress, and enhance your home's aesthetic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="#plants" 
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300 text-center"
              >
                Explore Plants
              </Link>
              <Link 
                href="#care" 
                className="bg-white hover:bg-gray-100 text-green-600 font-medium py-3 px-6 rounded-lg border border-green-600 transition duration-300 text-center"
              >
                Plant Care Tips
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="relative h-[400px] w-full md:h-[500px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/plants-collections.jpeg"
                alt="Beautiful green plants collection"
                fill
                style={{ objectFit: "cover" }}
                priority
                className="rounded-lg"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white p-4 rounded-lg shadow-lg">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium">100% Sustainable</span>
              </div>
            </div>
            <div className="absolute -top-5 -right-5 bg-white p-4 rounded-lg shadow-lg">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-medium">Eco-Friendly</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-green-600 text-3xl font-bold mb-2">100+</div>
              <div className="text-gray-600">Plant Varieties</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-green-600 text-3xl font-bold mb-2">5000+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-green-600 text-3xl font-bold mb-2">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-green-600 text-3xl font-bold mb-2">4.9/5</div>
              <div className="text-gray-600">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Plants Section */}
      <section id="plants" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Explore Green Plants</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our carefully selected collection of beautiful green plants that will bring life and freshness to your home or office space.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Plant Card 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <Image 
                  src="/images/monstera-deliciosa.jpeg"
                  alt="Monstera Deliciosa green plant" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-semibold text-gray-800">Monstera Deliciosa</h3>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Popular</span>
                </div>
                <p className="text-gray-600 mb-4">
                  The Monstera Deliciosa, also known as the Swiss Cheese Plant, is famous for its stunning split leaves and air-purifying qualities. This tropical green plant thrives in bright, indirect light.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-medium"> </span>
                  <Link href="/plants/monstera-deliciosa" className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Plant Card 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <Image 
                  src="/images/snake-plant.jpeg"
                  alt="Snake Plant green plant" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-semibold text-gray-800">Snake Plant</h3>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Easy Care</span>
                </div>
                <p className="text-gray-600 mb-4">
                  The Snake Plant (Sansevieria) is one of the most low-maintenance green plants available. It thrives in almost any light condition and helps remove toxins from the air, making it perfect for bedrooms.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-medium"> </span>
                  <Link href="/plants/snake-plant" className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Plant Card 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <Image 
                  src="/images/peace-lily.jpeg"
                  alt="Peace Lily green plant" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-semibold text-gray-800">Peace Lily</h3>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Air Purifying</span>
                </div>
                <p className="text-gray-600 mb-4">
                  The elegant Peace Lily features glossy green leaves and beautiful white flowers. This air-purifying green plant thrives in low to medium light and helps remove common household toxins.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-medium"> </span>
                  <Link href="/plants/peace-lily" className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Plant Card 4 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <Image 
                  src="/images/fiddle-leaf-fig.jpeg"
                  alt="Fiddle Leaf Fig green plant" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-semibold text-gray-800">Fiddle Leaf Fig</h3>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Trending</span>
                </div>
                <p className="text-gray-600 mb-4">
                  The Fiddle Leaf Fig is a popular statement green plant with large, violin-shaped leaves. It adds a dramatic touch to any room and thrives in bright, filtered light with consistent care.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-medium"> </span>
                  <Link href="/plants/fiddle-leaf-fig" className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Plant Card 5 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <Image 
                  src="/images/pothos.jpeg"
                  alt="Pothos green plant" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-semibold text-gray-800">Pothos</h3>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Beginner Friendly</span>
                </div>
                <p className="text-gray-600 mb-4">
                  Pothos is a versatile trailing green plant with heart-shaped leaves that can brighten any space. It's extremely adaptable, thriving in various light conditions and requiring minimal care.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-medium"> </span>
                  <Link href="/plants/pothos" className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Plant Card 6 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <Image 
                  src="/images/zz-plant.jpeg" 
                  alt="ZZ Plant green plant" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-semibold text-gray-800">ZZ Plant</h3>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Low Light</span>
                </div>
                <p className="text-gray-600 mb-4">
                  The ZZ Plant features shiny, dark green leaves and is known for its ability to thrive in low light and drought conditions. This virtually indestructible green plant is perfect for beginners.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-medium"> </span>
                  <Link href="/plants/zz-plant" className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/plants" className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition">
              View All Plants
            </Link>
            <p className="text-gray-600 mt-2">
              Explore our complete collection of indoor and outdoor green plants with detailed care guides
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <Image 
                    src="/images/indoor-plants.jpeg"
                    alt="Indoor green plant in modern living room" 
                    fill
                    style={{ objectFit: "cover" }}
                    className="rounded-lg"
                  />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden mt-8">
                  <Image 
                    src="/images/trop-plants.jpeg"
                    alt="Tropical green plants collection" 
                    fill
                    style={{ objectFit: "cover" }}
                    className="rounded-lg"
                  />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <Image 
                    src="/images/succulent-plants.jpeg"
                    alt="Succulent green plants arrangement" 
                    fill
                    style={{ objectFit: "cover" }}
                    className="rounded-lg"
                  />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden mt-8">
                  <Image 
                    src="/images/hanging-plant.jpeg"
                    alt="Hanging green plants in modern home" 
                    fill
                    style={{ objectFit: "cover" }}
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                About <span className="text-green-600">Green Plants</span>
              </h2>
              <p className="text-gray-600 mb-6">
                At GreenPlants, we are passionate about bringing the beauty and benefits of nature into your home and workspace. Our journey began over a decade ago with a simple mission: to help people connect with nature through carefully selected green plants that thrive indoors.
              </p>
              <p className="text-gray-600 mb-6">
                Every green plant in our collection is sustainably sourced and nurtured with care before finding its way to your home. We believe that living with plants is not just about decoration—it's about creating a healthier, more balanced lifestyle in harmony with nature.
              </p>
              <p className="text-gray-600 mb-8">
                Our team of horticulturists and plant enthusiasts carefully selects each green plant variety for its beauty, air-purifying qualities, and adaptability to indoor environments. Whether you're a seasoned plant parent or just beginning your green journey, we're here to help you find the perfect plants for your space and lifestyle.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-10 h-10 text-green-600 mb-2">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.893 13.393l-1.135-1.135a2.252 2.252 0 01-.421-.585l-1.08-2.16a.414.414 0 00-.663-.107.827.827 0 01-.812.21l-1.273-.363a.89.89 0 00-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 01-1.81 1.025 1.055 1.055 0 01-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 01-1.383-2.46l.007-.042a2.25 2.25 0 01.29-.787l.09-.15a2.25 2.25 0 012.37-1.048l1.178.236a1.125 1.125 0 001.302-.795l.208-.73a1.125 1.125 0 00-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 01-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 01-1.458-1.137l1.411-2.353a2.25 2.25 0 00.286-.76m11.928 9.869A9 9 0 008.965 3.525m11.928 9.868A9 9 0 118.965 3.525" />
                  </svg>
                  <span className="text-gray-700 font-medium">Sustainable</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-10 h-10 text-green-600 mb-2">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                  <span className="text-gray-700 font-medium">Grown with Love</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-10 h-10 text-green-600 mb-2">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                  <span className="text-gray-700 font-medium">Quality Assured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Benefits of <span className="text-green-600">Green Plants</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Green plants do more than just beautify your space. They offer numerous health and wellness benefits that can significantly improve your quality of life.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-green-600">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Improved Air Quality</h3>
              <p className="text-gray-600 mb-4">
                Green plants act as natural air purifiers, removing toxins and releasing oxygen. Studies show that rooms with plants have up to 60% less airborne molds and bacteria.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Removes harmful VOCs from the air
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Increases oxygen levels
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Reduces dust and allergens
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-green-600">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Reduced Stress & Anxiety</h3>
              <p className="text-gray-600 mb-4">
                Being around green plants has been proven to lower stress levels, reduce anxiety, and create a sense of well-being. The natural colors and textures have a calming effect on our minds.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Lowers cortisol levels
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Improves mood and mental health
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Creates a sense of tranquility
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-green-600">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Enhanced Aesthetics</h3>
              <p className="text-gray-600 mb-4">
                Green plants transform any space with their natural beauty. They add color, texture, and life to interiors, creating a more vibrant and welcoming environment.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Adds natural beauty to any space
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Creates focal points in interior design
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Improves the overall ambiance
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="flex items-start">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mr-6">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-green-600">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Increased Productivity</h3>
                  <p className="text-gray-600">
                    Studies show that workspaces with green plants see a 15% increase in productivity. The presence of plants improves concentration, memory, and overall cognitive function. Green plants in office environments reduce fatigue, headaches, and sore throats while enhancing creativity and problem-solving abilities.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="flex items-start">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mr-6">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-green-600">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Improved Humidity & Air Moisture</h3>
                  <p className="text-gray-600">
                    Green plants release moisture through a process called transpiration, increasing humidity levels in dry indoor environments. This natural humidification can reduce respiratory issues, dry skin, and static electricity while creating a more comfortable living space. Plants like ferns, peace lilies, and spider plants are particularly effective at increasing air moisture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Section */}
      <section id="care" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Plant <span className="text-green-600">Care Tips</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Learn how to care for your green plants with our expert tips and advice. From watering and fertilizing to pruning and repotting, we've got you covered.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="flex items-start">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mr-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Watering Tips</h3>
                  <p className="text-gray-600">
                    Overwatering is the most common cause of death for indoor plants. Check the soil moisture by sticking your finger into the soil up to the first knuckle. If the soil feels dry, it's time to water.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="flex items-start">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mr-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Fertilization Tips</h3>
                  <p className="text-gray-600">
                    Feed your plants with a balanced fertilizer during the growing season (spring and summer). Dilute the fertilizer to half the recommended strength to avoid burning the roots.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              What Our <span className="text-green-600">Customers Say</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Our customers rave about our green plants and exceptional customer service.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="flex items-start">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mr-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Emily R.</h3>
                  <p className="text-gray-600">
                    I've never had a green thumb, but the plants from GreenPlants have thrived under my care. The customer service team is also super helpful and responsive.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="flex items-start">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mr-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">David K.</h3>
                  <p className="text-gray-600">
                    I was blown away by the quality of the plants and the packaging. The plants arrived healthy and thriving, and the customer service team was super helpful with my questions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
