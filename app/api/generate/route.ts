import { NextRequest, NextResponse } from "next/server";
import { ai } from "../../../genkit/ai";

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const result = await ai.generate({
      prompt: `You are a helpful AI assistant. Please respond to the user's input in a helpful and informative way.\n\nUser input: ${prompt}`,
      model: "googleai/gemini-1.5-flash",
    });

    return NextResponse.json({ response: result.text });
  } catch (error) {
    console.error("Error generating response:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}
