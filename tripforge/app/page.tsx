import Link from "next/link";
import { Plane, TrendingDown, Map, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-standard-primary via-standard-secondary to-standard-primary">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center text-center text-white space-y-8">
          {/* Logo */}
          <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
            <Plane className="w-12 h-12 text-standard-primary" />
          </div>

          {/* Brand */}
          <div className="space-y-4">
            <h1 className="text-6xl font-bold tracking-tight">TripForge</h1>
            <p className="text-2xl font-light">
              Plan smarter • Travel cheaper • Live wilder
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-standard-accent text-white font-semibold rounded-lg shadow-lg hover:bg-opacity-90 transition-all transform hover:scale-105"
            >
              Get Started
            </Link>
            <Link
              href="/auth/login"
              className="px-8 py-4 bg-white text-standard-primary font-semibold rounded-lg shadow-lg hover:bg-opacity-90 transition-all transform hover:scale-105"
            >
              Sign In
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full max-w-5xl">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 space-y-4">
              <div className="w-12 h-12 bg-standard-accent rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold">AI Trip Generator</h3>
              <p className="text-sm text-gray-200">
                Generate personalized itineraries with AI. Get the best, cheapest, and nicest trip options instantly.
              </p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 space-y-4">
              <div className="w-12 h-12 bg-standard-accent rounded-lg flex items-center justify-center">
                <Map className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Interactive Timeline</h3>
              <p className="text-sm text-gray-200">
                Drag, drop, and customize your trip timeline. See costs update in real-time as you plan.
              </p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 space-y-4">
              <div className="w-12 h-12 bg-crazy-danger rounded-lg flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Crazy Cheap Mode</h3>
              <p className="text-sm text-gray-200">
                Ultra-budget trips with relocation vehicles, hostels, and camping. Travel more, spend less.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
