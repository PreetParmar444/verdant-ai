export interface ChallengeResponse {

    summary: string;

    tips: string[];

    carbon_saved: string;

    challenge: string;

}

export function challengeTool(

    prompt: string

): ChallengeResponse | null {

    const text = prompt.toLowerCase();

    if (

        !text.includes("challenge") &&

        !text.includes("habit") &&

        !text.includes("weekly")

    ) {

        return null;

    }

    return {

        summary:

            "Small consistent actions create long-term environmental impact.",

        tips: [

            "Carry a reusable water bottle.",

            "Walk instead of driving for short trips.",

            "Turn off unused appliances.",

        ],

        carbon_saved:

            "5 kg CO₂/week",

        challenge:

            "Complete all three habits today and earn 150 XP.",

    };

}