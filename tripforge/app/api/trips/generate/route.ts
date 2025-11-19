import { NextResponse } from "next/server";
import type { TripGenerationRequest, TripGenerationResponse } from "@/types";

export async function POST(request: Request) {
  try {
    const body: TripGenerationRequest = await request.json();

    // Get API key from request headers or environment
    const openaiKey = request.headers.get("x-openai-key") || process.env.OPENAI_API_KEY;

    if (!openaiKey) {
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 400 }
      );
    }

    // Call OpenAI API for trip generation
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: `You are a travel planning expert. Generate detailed trip itineraries based on user preferences.
            Return a JSON array of trips with the following structure:
            {
              "trips": [
                {
                  "type": "Best Value" | "Cheapest" | "Nicest",
                  "total_cost": number,
                  "blocks": [
                    {
                      "type": "flight" | "stay" | "activity" | "drive",
                      "title": string,
                      "description": string,
                      "start_time": ISO date string,
                      "end_time": ISO date string,
                      "cost": number,
                      "location": { "name": string, "lat": number, "lng": number }
                    }
                  ]
                }
              ]
            }`,
          },
          {
            role: "user",
            content: `Generate a trip to ${body.destination} from ${body.start_date}${
              body.end_date ? ` to ${body.end_date}` : ` for ${body.days} days`
            }.
            Budget: $${body.budget}
            Interests: ${body.interests.join(", ")}
            Mode: ${body.mode}
            ${body.mode === "cheap" ? "Focus on ultra-budget options, hostels, and free activities." : ""}`,
          },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);

    return NextResponse.json<TripGenerationResponse>(result);
  } catch (error) {
    console.error("Trip generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate trip" },
      { status: 500 }
    );
  }
}
