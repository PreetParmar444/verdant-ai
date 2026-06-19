import { NextRequest, NextResponse } from "next/server";
import { executeTool } from "@/lib/agent";
import { ai } from "@/lib/gemini";
import { SYSTEM_PROMPT } from "@/lib/systemPrompt";
import { detectIntent } from "@/lib/agent";

interface IncomingMessage {
  role: "user" | "assistant";
  content: any;
}

export async function POST(req: NextRequest) {
  try {
    const {
      messages,
      carbonProfile,
    }=await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        {
          error: "Invalid request",
        },
        {
          status: 400,
        }
      );
    }

    const history = (messages as IncomingMessage[])
      .slice(-10)
      .map((message) => {
        return `${message.role}: ${JSON.stringify(message.content)}`;
      })
      .join("\n");

    const lastMessage =
      messages[messages.length - 1].content;

    const intent = detectIntent(
      typeof lastMessage === "string"
        ? lastMessage
        : JSON.stringify(lastMessage)
    );
    const latest =

    messages[messages.length - 1].content;

if (typeof latest === "string") {

    const toolResult = executeTool(latest);

    if (toolResult) {

        return NextResponse.json(toolResult);

    }

}
const profileSection = carbonProfile

? `

User Carbon Profile

Transport:
${carbonProfile.transport.toFixed(1)} kg

Electricity:
${carbonProfile.electricity.toFixed(1)} kg

Food:
${carbonProfile.food.toFixed(1)} kg

Flights:
${carbonProfile.flights.toFixed(1)} kg

Total:
${carbonProfile.total.toFixed(1)} kg

Carbon Score:
${carbonProfile.score}

`

: "No carbon profile available.";

const prompt = `

${SYSTEM_PROMPT}

${profileSection}

Current Intent:

${intent}

Conversation:

${history}

Provide personalized sustainability recommendations based on the user's profile.

`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let text = response.text ?? "";

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    try {
      const parsed = JSON.parse(text);

      return NextResponse.json(parsed);
    } catch {
      return NextResponse.json({
        summary: text,

        tips: [
          "Reduce unnecessary travel",
          "Switch to reusable products",
          "Save electricity whenever possible",
        ],

        carbon_saved: "2-5 kg CO₂/week",

        challenge:
          "Walk or cycle for one trip today.",
      });
    }
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        summary:
          "Verdant AI is temporarily unavailable.",

        tips: [
          "Please try again.",
          "Check your internet connection.",
          "Retry after a few seconds.",
        ],

        carbon_saved: "--",

        challenge:
          "Learn one new sustainability fact today.",
      },
      {
        status: 500,
      }
    );
  }
}