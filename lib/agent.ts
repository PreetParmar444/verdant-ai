import { carbonTool } from "./tools/carbonTool";
import { mealTool } from "./tools/mealTool";
import { challengeTool } from "./tools/challengeTool";

export type AgentIntent =
  | "carbon"
  | "meal"
  | "challenge"
  | "general";

export function detectIntent(prompt: string): AgentIntent {
  const text = prompt.toLowerCase();

  if (
    text.includes("carbon") ||
    text.includes("co2") ||
    text.includes("emission")
  ) {
    return "carbon";
  }

  if (
    text.includes("meal") ||
    text.includes("diet") ||
    text.includes("food")
  ) {
    return "meal";
  }

  if (
    text.includes("challenge") ||
    text.includes("habit") ||
    text.includes("weekly")
  ) {
    return "challenge";
  }

  return "general";
}

export function executeTool(prompt: string) {

  const challenge = challengeTool(prompt);
  if (challenge) return challenge;

  const carbon = carbonTool(prompt);
  if (carbon) return carbon;

  const meal = mealTool(prompt);
  if (meal) return meal;

  return null;
}

export function generateSuggestions() {

  return [

    "Calculate my carbon footprint",

    "Create a vegetarian meal plan",

    "Generate a weekly eco challenge",

    "How can I save electricity?",

    "Suggest sustainable travel",

    "Explain carbon neutrality",

  ];

}