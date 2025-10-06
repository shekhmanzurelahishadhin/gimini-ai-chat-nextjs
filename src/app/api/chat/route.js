import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req) {
  try {
    const { message } = await req.json();

    if (!process.env.GOOGLE_API_KEY) {
      return NextResponse.json(
        { error: "Google API key is missing. Check your .env.local." },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(message);
    const response = result.response.text();

    return NextResponse.json({ reply: response });
  } catch (err) {
    console.error("Gemini API Error:", err);

    // ✅ Handle quota exceeded or rate limit error
    if (
      err.message?.includes("quota") ||
      err.message?.includes("limit") ||
      err.status === 429
    ) {
      return NextResponse.json(
        { error: "API limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
