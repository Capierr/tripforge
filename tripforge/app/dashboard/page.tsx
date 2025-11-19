"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
import { Sparkles, MapPin, DollarSign, Calendar, Shuffle } from "lucide-react";

const INTERESTS = [
  { id: "food", label: "Food", emoji: "🍕" },
  { id: "leisure", label: "Leisure", emoji: "🏖️" },
  { id: "nature", label: "Nature", emoji: "🌲" },
  { id: "culture", label: "Culture", emoji: "🏛️" },
  { id: "adventure", label: "Adventure", emoji: "🏔️" },
  { id: "nightlife", label: "Nightlife", emoji: "🎉" },
  { id: "shopping", label: "Shopping", emoji: "🛍️" },
  { id: "relaxation", label: "Relaxation", emoji: "🧘" },
];

const RANDOM_DESTINATIONS = [
  "Tokyo, Japan",
  "Bali, Indonesia",
  "Iceland",
  "New Zealand",
  "Portugal",
  "Costa Rica",
  "Morocco",
  "Vietnam",
  "Greece",
  "Peru",
];

export default function DashboardPage() {
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);

  const handleInterestToggle = (interestId: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interestId)
        ? prev.filter((id) => id !== interestId)
        : [...prev, interestId]
    );
  };

  const handleRandomDestination = () => {
    const random = RANDOM_DESTINATIONS[Math.floor(Math.random() * RANDOM_DESTINATIONS.length)];
    setDestination(random);
  };

  const handleGenerateTrip = async () => {
    if (!destination || !startDate || !budget) {
      alert("Please fill in destination, start date, and budget");
      return;
    }

    setGenerating(true);

    // Simulate API call
    setTimeout(() => {
      setGenerating(false);
      // In real implementation, navigate to results page
      console.log({
        destination,
        startDate,
        endDate,
        budget,
        interests: selectedInterests,
      });
    }, 2000);
  };

  const handleGenerateWithChatGPT = async () => {
    if (!destination) {
      alert("Please enter a destination");
      return;
    }

    setGenerating(true);
    // Simulate ChatGPT generation
    setTimeout(() => {
      setGenerating(false);
      console.log("Generating with ChatGPT...");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-standard-primary mb-2">
            Home / Top Dashboard
          </h1>
          <p className="text-gray-600">
            Create your perfect trip with AI-powered planning
          </p>
        </div>

        {/* Main Form Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-standard-accent" />
              Plan Your Trip
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Destination */}
            <div className="space-y-2">
              <Label htmlFor="destination" className="text-lg font-semibold flex items-center gap-2">
                <MapPin className="w-5 h-5 text-standard-secondary" />
                Travel Destination
              </Label>
              <div className="flex gap-2">
                <Input
                  id="destination"
                  placeholder="Where do you want to go?"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="flex-1"
                />
                <Button
                  variant="outline"
                  onClick={handleRandomDestination}
                  className="gap-2"
                >
                  <Shuffle className="w-4 h-4" />
                  Random
                </Button>
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start-date" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-standard-secondary" />
                  Start Date
                </Label>
                <Input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end-date" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-standard-secondary" />
                  End Date (Optional)
                </Label>
                <Input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate}
                />
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-2">
              <Label htmlFor="budget" className="text-lg font-semibold flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-standard-secondary" />
                Budget
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  $
                </span>
                <Input
                  id="budget"
                  type="number"
                  placeholder="1000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-3">
              <Label className="text-lg font-semibold">Interests</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {INTERESTS.map((interest) => (
                  <button
                    key={interest.id}
                    onClick={() => handleInterestToggle(interest.id)}
                    className={`
                      flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all
                      ${
                        selectedInterests.includes(interest.id)
                          ? "border-standard-secondary bg-standard-secondary text-white"
                          : "border-gray-200 hover:border-standard-secondary bg-white"
                      }
                    `}
                  >
                    <span className="text-2xl">{interest.emoji}</span>
                    <span className="text-sm font-medium">{interest.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handleGenerateTrip}
                disabled={generating}
                className="flex-1 h-12 text-lg"
                variant="accent"
              >
                {generating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Trip
                  </>
                )}
              </Button>
              <Button
                onClick={handleGenerateWithChatGPT}
                disabled={generating}
                className="flex-1 h-12 text-lg"
                variant="secondary"
              >
                Generate Via ChatGPT
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Selected Interests</p>
                <p className="text-3xl font-bold text-standard-primary mt-2">
                  {selectedInterests.length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Budget</p>
                <p className="text-3xl font-bold text-standard-primary mt-2">
                  ${budget || "0"}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Duration</p>
                <p className="text-3xl font-bold text-standard-primary mt-2">
                  {startDate && endDate
                    ? Math.ceil(
                        (new Date(endDate).getTime() -
                          new Date(startDate).getTime()) /
                          (1000 * 60 * 60 * 24)
                      ) + 1
                    : "-"}
                  {startDate && endDate && " days"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation to Settings */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>Note:</strong> To use AI trip generation, configure your API keys in{" "}
            <a href="/settings" className="underline font-semibold hover:text-blue-700">
              Settings
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
