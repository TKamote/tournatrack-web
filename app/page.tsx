import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-slate-800">
              TournaTrack
            </Link>
            <div className="flex gap-6">
              <Link href="/" className="text-slate-700 hover:text-slate-900 font-medium">
                Home
              </Link>
              <Link href="/privacy" className="text-slate-700 hover:text-slate-900 font-medium">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Darts tourney at the bar?
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto">
            🍻 Use TournaTrack to set up single or double elimination brackets fast. 
            <span className="font-semibold text-slate-800"> Free, no ads!</span>
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="https://apps.apple.com/app/tournatrack"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold text-lg shadow-lg"
            >
              Download on App Store
            </a>
          </div>
        </div>

        {/* Banner Image */}
        <div className="mb-16 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="/assets/Landscape Banner Ad - 1200x720.png"
            alt="TournaTrack Tournament Manager"
            width={1200}
            height={720}
            className="w-full h-auto"
            priority
            unoptimized
          />
        </div>

        {/* Social Media Posts Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              Planning a billiards night? 🥳
            </h2>
            <p className="text-slate-600 mb-4">
              TournaTrack makes brackets for 4-16 players in seconds. No login, no hassle. 
              Who's winning your next tourney?
            </p>
            <div className="text-sm text-slate-500">
              #Billiards #GameNight
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              Foosball face-off at home?
            </h2>
            <p className="text-slate-600 mb-4">
              TournaTrack tracks scores & brackets for epic game nights. Try it free!
            </p>
            <div className="text-sm text-slate-500">
              #Foosball #GameNight
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Effortless Tournament Management
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Run tournaments seamlessly with TournaTrack: organized, fair, and enjoyable for everyone involved.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-slate-50 p-6 rounded-xl">
              <h3 className="text-2xl font-semibold text-slate-800 mb-3">
                ⚡ Quick Tournament Setup
              </h3>
              <p className="text-slate-600">
                Get your tournament ready in just 60 seconds with customizable brackets and formats for all games.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-slate-50 p-6 rounded-xl">
              <h3 className="text-2xl font-semibold text-slate-800 mb-3">
                🎮 Diverse Game Support
              </h3>
              <p className="text-slate-600">
                Supports billiards, darts, table tennis, and more, perfect for clubs, pubs, and casual play.
              </p>
            </div>
          </div>
        </div>

        {/* Tournament Types */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">
            Tournament Formats
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                Single Elimination
              </h3>
              <p className="text-slate-600 mb-3">
                Perfect for quick tournaments. Support for 4, 8, 16, and 32 players.
              </p>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Simple bracket management</li>
                <li>• Automatic round progression</li>
                <li>• Fast-paced competition</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                Double Elimination
              </h3>
              <p className="text-slate-600 mb-3">
                Advanced bracket system for 6, 8, 12, and 16 players with winners and losers brackets.
              </p>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Winners & Losers brackets</li>
                <li>• Grand Finals with reset</li>
                <li>• Fair second-chance system</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-bold mb-4">
            Organize tournaments effortlessly
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            TournaTrack for all sports. Free, no ads, no login required.
          </p>
          <a
            href="https://apps.apple.com/app/tournatrack"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors font-semibold text-lg shadow-lg"
          >
            Get Started Free
          </a>
        </div>

        {/* Footer */}
        <footer className="mt-16 py-8 text-center text-slate-600 border-t border-slate-200">
          <p className="mb-4">© {new Date().getFullYear()} TournaTrack. All rights reserved.</p>
          <div className="flex gap-6 justify-center">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <Link href="/privacy" className="hover:text-slate-900">
              Privacy Policy
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}

