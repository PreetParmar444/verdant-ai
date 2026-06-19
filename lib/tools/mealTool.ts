export interface MealResult {

    summary: string;

    tips: string[];

    carbon_saved: string;

    challenge: string;

}

export function mealTool(prompt: string): MealResult | null {

    const text = prompt.toLowerCase();

    if (

        !text.includes("meal") &&

        !text.includes("food") &&

        !text.includes("diet")

    ) {

        return null;

    }

    return {

        summary:

            "Plant-based meals generally have a lower carbon footprint than meat-heavy diets.",

        tips: [

            "Eat seasonal vegetables.",

            "Increase legumes and pulses.",

            "Reduce food waste.",

        ],

        carbon_saved:

            "2 - 5 kg CO₂/week",

        challenge:

            "Prepare one completely plant-based meal today.",

    };

}