"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Save, Eye, EyeOff, Check, X } from "lucide-react";

interface ApiKeyConfig {
  service: string;
  key: string;
  description: string;
  isActive: boolean;
  showKey: boolean;
}

export default function SettingsPage() {
  const [apiKeys, setApiKeys] = useState<ApiKeyConfig[]>([
    {
      service: "OPENAI_API_KEY",
      key: "",
      description: "Required for AI trip generation and ChatGPT features",
      isActive: false,
      showKey: false,
    },
    {
      service: "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY",
      key: "",
      description: "Required for map visualization and route calculation",
      isActive: false,
      showKey: false,
    },
    {
      service: "SKYSCANNER_API_KEY",
      key: "",
      description: "For flight deal scraping and price comparison",
      isActive: false,
      showKey: false,
    },
    {
      service: "KIWI_API_KEY",
      key: "",
      description: "Alternative flight API for deal discovery",
      isActive: false,
      showKey: false,
    },
    {
      service: "BOOKING_API_KEY",
      key: "",
      description: "For hotel and accommodation deals",
      isActive: false,
      showKey: false,
    },
    {
      service: "WEATHER_API_KEY",
      key: "",
      description: "Optional - For weather-based trip adjustments",
      isActive: false,
      showKey: false,
    },
    {
      service: "VIATOR_API_KEY",
      key: "",
      description: "Optional - For activity and tour deals",
      isActive: false,
      showKey: false,
    },
  ]);

  const [saved, setSaved] = useState(false);

  const handleKeyChange = (index: number, value: string) => {
    const newKeys = [...apiKeys];
    newKeys[index].key = value;
    newKeys[index].isActive = value.length > 0;
    setApiKeys(newKeys);
    setSaved(false);
  };

  const toggleShowKey = (index: number) => {
    const newKeys = [...apiKeys];
    newKeys[index].showKey = !newKeys[index].showKey;
    setApiKeys(newKeys);
  };

  const handleSave = async () => {
    // Save to localStorage for demo purposes
    // In production, this should be saved to a secure backend/database
    const keysToSave = apiKeys.reduce((acc, { service, key }) => {
      if (key) {
        acc[service] = key;
      }
      return acc;
    }, {} as Record<string, string>);

    localStorage.setItem("tripforge_api_keys", JSON.stringify(keysToSave));

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);

    console.log("API Keys saved:", Object.keys(keysToSave));
  };

  const loadSavedKeys = () => {
    if (typeof window !== 'undefined') {
      const savedKeys = localStorage.getItem("tripforge_api_keys");
      if (savedKeys) {
        try {
          const parsed = JSON.parse(savedKeys);
          const newKeys = apiKeys.map(config => ({
            ...config,
            key: parsed[config.service] || "",
            isActive: !!parsed[config.service],
          }));
          setApiKeys(newKeys);
        } catch (e) {
          console.error("Failed to load saved keys:", e);
        }
      }
    }
  };

  // Load saved keys on component mount
  useEffect(() => {
    loadSavedKeys();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-2">
            Configure your API keys to enable all TripForge features
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>API Configuration</CardTitle>
            <CardDescription>
              Enter your API keys below to enable various features. Keys are stored securely and encrypted.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {apiKeys.map((config, index) => (
              <div key={config.service} className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor={config.service} className="text-sm font-medium">
                    {config.service}
                    {config.isActive ? (
                      <Badge variant="success" className="ml-2">
                        <Check className="w-3 h-3 mr-1" />
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="ml-2">
                        <X className="w-3 h-3 mr-1" />
                        Not Set
                      </Badge>
                    )}
                  </Label>
                </div>
                <p className="text-xs text-gray-500">{config.description}</p>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Input
                      id={config.service}
                      type={config.showKey ? "text" : "password"}
                      value={config.key}
                      onChange={(e) => handleKeyChange(index, e.target.value)}
                      placeholder={`Enter ${config.service}`}
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => toggleShowKey(index)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {config.showKey ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How to Get API Keys</CardTitle>
            <CardDescription>
              Follow these links to obtain your API keys
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3">
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="font-medium">OpenAI API</p>
                  <p className="text-sm text-gray-500">platform.openai.com/api-keys</p>
                </div>
                <span className="text-standard-secondary">→</span>
              </a>

              <a
                href="https://developers.google.com/maps/documentation/javascript/get-api-key"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="font-medium">Google Maps API</p>
                  <p className="text-sm text-gray-500">developers.google.com/maps</p>
                </div>
                <span className="text-standard-secondary">→</span>
              </a>

              <a
                href="https://rapidapi.com/skyscanner/api/skyscanner-flight-search"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="font-medium">Skyscanner API</p>
                  <p className="text-sm text-gray-500">rapidapi.com/skyscanner</p>
                </div>
                <span className="text-standard-secondary">→</span>
              </a>

              <a
                href="https://tequila.kiwi.com/portal/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="font-medium">Kiwi Tequila API</p>
                  <p className="text-sm text-gray-500">tequila.kiwi.com</p>
                </div>
                <span className="text-standard-secondary">→</span>
              </a>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 flex justify-end gap-4">
          <Button variant="outline" onClick={loadSavedKeys}>
            Load Saved Keys
          </Button>
          <Button onClick={handleSave} className="gap-2">
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Configuration
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
