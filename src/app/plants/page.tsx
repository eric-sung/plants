import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { plantsData } from "@/data/plants";

export const metadata = {
  title: "Green Plants Collection | Indoor & Outdoor Plants",
  description: "Explore our collection of indoor and outdoor green plants with detailed care guides to help them thrive in your home or garden.",
  keywords: "green plants, indoor plants, outdoor plants, plant care, houseplants, gardening, sustainable plants",
};

export default function PlantsPage() {
  const indoorPlants = plantsData.filter(plant => plant.type === 'Indoor');
  const outdoorPlants = plantsData.filter(plant => plant.type === 'Outdoor');
  const succulents = plantsData.filter(plant => plant.type === 'Succulent');  
  const floweringPlants = plantsData.filter(plant => plant.type === 'Flowering Plant');
  const airPurifyingPlants = plantsData.filter(plant => plant.type === 'Air Purifying');
  const tropicalPlants = plantsData.filter(plant => plant.type === 'Tropical Plant');

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Header />

      {/* Plants Hero */}
      <section className="bg-gradient-to-r from-green-50 to-green-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Explore Our <span className="text-green-600">Green Plants</span> Collection
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover our carefully curated selection of plants, with detailed care guides to help them thrive.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#indoor" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition">
              Indoor Plants
            </a>
            <a href="#outdoor" className="bg-white border border-green-600 text-green-600 hover:bg-green-50 px-6 py-3 rounded-lg transition">
              Outdoor Plants
            </a>
            <a href="#succulents" className="bg-white border border-green-600 text-green-600 hover:bg-green-50 px-6 py-3 rounded-lg transition">
              Succulents
            </a>
            <a href="#tropical" className="bg-white border border-green-600 text-green-600 hover:bg-green-50 px-6 py-3 rounded-lg transition">
              Tropical Plants
            </a>
            <a href="#flowering" className="bg-white border border-green-600 text-green-600 hover:bg-green-50 px-6 py-3 rounded-lg transition">
              Flowering Plants
            </a>
            <a href="#airplants" className="bg-white border border-green-600 text-green-600 hover:bg-green-50 px-6 py-3 rounded-lg transition">
              Air Purifying Plants
            </a>
          </div>
        </div>
      </section>

      {/* Indoor Plants */}
      <section id="indoor" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Indoor Green Plants</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Perfect for brightening up your home or office space, our indoor plants are selected for their beauty and ease of care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {indoorPlants.map((plant) => (
              <div key={plant.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="relative h-64">
                  <Image 
                    src={plant.image}
                    alt={`${plant.name} green plant`} 
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {plant.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{plant.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {plant.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Difficulty: {plant.difficulty}</span>
                    <Link href={`/plants/${plant.slug}`} className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outdoor Plants */}
      <section id="outdoor" className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Outdoor Green Plants</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enhance your garden, patio, or balcony with our selection of beautiful outdoor plants that bring nature to your outdoor spaces.
            </p>
          </div>

          {outdoorPlants.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {outdoorPlants.map((plant) => (
                <div key={plant.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                  <div className="relative h-64">
                    <Image 
                      src={plant.image}
                      alt={`${plant.name} green plant`} 
                      fill
                      style={{ objectFit: "cover" }}
                      className="transition-transform hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {plant.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{plant.name}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {plant.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Difficulty: {plant.difficulty}</span>
                      <Link href={`/plants/${plant.slug}`} className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Coming soon! We're currently preparing our outdoor plant collection.</p>
              <Link href="#indoor" className="inline-block mt-4 text-green-600 hover:text-green-700 font-medium">
                Check out our indoor plants
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Succulents */}
      <section id="succulents" className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Succulents</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Succulents are a great choice for those with busy lifestyles or limited space. They require minimal care and can thrive in a variety of conditions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {succulents.map((plant) => (
              <div key={plant.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="relative h-64">
                  <Image 
                    src={plant.image}
                    alt={`${plant.name} succulent`}
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {plant.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{plant.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {plant.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Difficulty: {plant.difficulty}</span>
                    <Link href={`/plants/${plant.slug}`} className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flowering Plants */}  
      <section id="flowering" className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Flowering Plants</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Add color and vibrancy to your space with our flowering plants. These beautiful bloomers bring life and seasonal interest to any garden or indoor setting.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {floweringPlants.map((plant) => (
              <div key={plant.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="relative h-64">
                  <Image 
                    src={plant.image}
                    alt={`${plant.name} flowering plant`}
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {plant.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{plant.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {plant.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Difficulty: {plant.difficulty}</span>
                    <Link href={`/plants/${plant.slug}`} className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tropical Plants */}  
      <section id="tropical" className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Tropical Plants</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Create a lush paradise with our tropical plants. These exotic beauties bring a touch of the tropics to your home with their dramatic foliage and unique growth habits.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tropicalPlants.map((plant) => (
              <div key={plant.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="relative h-64">
                  <Image 
                    src={plant.image}
                    alt={`${plant.name} tropical plant`}
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {plant.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{plant.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {plant.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Difficulty: {plant.difficulty}</span>
                    <Link href={`/plants/${plant.slug}`} className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* airPurifyingPlants */}  
      <section id="airplants" className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Air Purifying Plants</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Breathe easier with our selection of air purifying plants. These natural air filters help remove toxins and improve indoor air quality while adding beauty to your space.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {airPurifyingPlants.map((plant) => (
              <div key={plant.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="relative h-64">
                  <Image 
                    src={plant.image}
                    alt={`${plant.name} air purifying plant`}
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {plant.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{plant.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {plant.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Difficulty: {plant.difficulty}</span>
                    <Link href={`/plants/${plant.slug}`} className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-4 py-2 transition">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
