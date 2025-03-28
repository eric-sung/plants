import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm">
      <!-- Google tag (gtag.js) -->
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-Z3CCKS2873"></script>
      <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      
        gtag('config', 'G-Z3CCKS2873');
      </script>
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5289681693639345"
     crossorigin="anonymous"></script>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Image 
            src="/leaf-logo.svg" 
            alt="Green Plants Logo" 
            width={32} 
            height={32} 
            className="text-green-600"
          />
          <span className="text-xl font-semibold text-green-700">GreenPlants</span>
        </div>
        
        <nav className="hidden md:flex gap-8">
          <Link href="/" className="text-gray-600 hover:text-green-600 transition">Home</Link>
          <Link href="/plants" className="text-gray-600 hover:text-green-600 transition">Plants</Link>
          <Link href="/#about" className="text-gray-600 hover:text-green-600 transition">About</Link>
          <Link href="/#care" className="text-gray-600 hover:text-green-600 transition">Care</Link>
          <Link href="/#testimonials" className="text-gray-600 hover:text-green-600 transition">Testimonials</Link>
          {/* <Link href="/#contact" className="text-gray-600 hover:text-green-600 transition">Contact</Link> */}
        </nav>
        
        <div className="md:hidden">
          <button className="text-gray-600 hover:text-green-600 transition">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
