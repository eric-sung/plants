import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { plantsData } from "@/data/plants";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const plant = plantsData.find(p => p.slug === params.slug);
  
  if (!plant) {
    return {
      title: "Plant Not Found",
      description: "The requested plant could not be found."
    };
  }

  return {
    title: `${plant.name} Care Guide | Green Plants`,
    description: `Learn how to care for ${plant.name}. Detailed guide on watering, light requirements, and more for this beautiful green plant.`,
    keywords: `${plant.name}, plant care, green plants, indoor plants, plant care guide, watering tips, ${plant.type} plants`,
  };
}

export default function PlantDetailPage({ params }: { params: { slug: string } }) {
  const plant = plantsData.find(p => p.slug === params.slug);
  
  if (!plant) {
    notFound();
  }

  // Helper function to render difficulty level
  const renderDifficulty = (level: string) => {
    const dots = [];
    const maxDots = 5;
    let filledDots = 0;
    
    if (level === "Easy") filledDots = 1;
    else if (level === "Moderate") filledDots = 3;
    else if (level === "Difficult") filledDots = 5;
    
    for (let i = 0; i < maxDots; i++) {
      dots.push(
        <div 
          key={i} 
          className={`w-2 h-2 rounded-full ${i < filledDots ? 'bg-green-600' : 'bg-gray-200'}`}
        />
      );
    }
    
    return (
      <div className="flex items-center gap-1">
        {dots}
        <span className="ml-2 text-sm text-gray-600">{level}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Header />
      
      <main>
        {/* Breadcrumb */}
        <div className="bg-gray-50 py-3">
          <div className="container mx-auto px-4">
            <div className="flex items-center text-sm text-gray-600">
              <Link href="/" className="hover:text-green-600 transition">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/plants" className="hover:text-green-600 transition">Plants</Link>
              <span className="mx-2">/</span>
              <span className="text-green-600">{plant.name}</span>
            </div>
          </div>
        </div>
        
        {/* Plant Detail */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Plant Image */}
              <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-lg">
                <Image 
                  src={plant.image} 
                  alt={`${plant.name} plant`}
                  fill
                  style={{ objectFit: "cover" }}
                  className="rounded-lg"
                />
                <div className="absolute top-4 right-4 bg-white py-1 px-3 rounded-full shadow-md">
                  <span className="text-green-600 font-medium">{plant.type}</span>
                </div>
              </div>
              
              {/* Plant Info */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{plant.name}</h1>
                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Difficulty:</span>
                    {renderDifficulty(plant.difficulty)}
                  </div>
                  <div>
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {plant.category}
                    </span>
                  </div>
                </div>
                
                <div className="prose max-w-none mb-8">
                  <p className="text-gray-700 text-lg mb-6">{plant.description}</p>
                </div>
                
                <div className="mb-8">
                  <Link 
                    href="/plants" 
                    className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Plants
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Care Guide */}
            <div className="mt-16">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 pb-4 border-b border-gray-200">
                {plant.name} Care Guide
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {/* Environment */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-green-600">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Environment</h3>
                  </div>
                  <p className="text-gray-600">{plant.care.environment}</p>
                </div>
                
                {/* Light */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-green-600">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Light</h3>
                  </div>
                  <p className="text-gray-600">{plant.care.light}</p>
                </div>
                
                {/* Temperature */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-green-600">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Temperature</h3>
                  </div>
                  <p className="text-gray-600">{plant.care.temperature}</p>
                </div>
                
                {/* Watering */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-green-600">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Watering</h3>
                  </div>
                  <p className="text-gray-600">{plant.care.watering}</p>
                </div>
                
                {/* Humidity */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-green-600">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Humidity</h3>
                  </div>
                  <p className="text-gray-600">{plant.care.humidity}</p>
                </div>
                
                {/* Fertilizing */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-green-600">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Fertilizing</h3>
                  </div>
                  <p className="text-gray-600">{plant.care.fertilizing}</p>
                </div>
              </div>
              
              {/* Additional Care Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                {/* Care Tips */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Care Tips</h3>
                  <ul className="space-y-3">
                    {plant.care.tips.map((tip, index) => (
                      <li key={index} className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-green-600 mr-2 mt-0.5">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Common Problems */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Common Problems</h3>
                  <ul className="space-y-3">
                    {plant.care.problems.map((problem, index) => (
                      <li key={index} className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-red-500 mr-2 mt-0.5">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span className="text-gray-600">{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Seasonal Care */}
              {plant.care.seasonal && (
                <div className="bg-green-50 p-6 rounded-lg mb-12">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Seasonal Care</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {plant.care.seasonal.spring && (
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h4 className="font-medium text-green-600 mb-2">Spring</h4>
                        <p className="text-gray-600 text-sm">{plant.care.seasonal.spring}</p>
                      </div>
                    )}
                    {plant.care.seasonal.summer && (
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h4 className="font-medium text-green-600 mb-2">Summer</h4>
                        <p className="text-gray-600 text-sm">{plant.care.seasonal.summer}</p>
                      </div>
                    )}
                    {plant.care.seasonal.fall && (
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h4 className="font-medium text-green-600 mb-2">Fall</h4>
                        <p className="text-gray-600 text-sm">{plant.care.seasonal.fall}</p>
                      </div>
                    )}
                    {plant.care.seasonal.winter && (
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h4 className="font-medium text-green-600 mb-2">Winter</h4>
                        <p className="text-gray-600 text-sm">{plant.care.seasonal.winter}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
