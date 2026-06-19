export interface CarbonResult {

    summary: string;

    tips: string[];

    carbon_saved: string;

    challenge: string;

}

export function carbonTool(prompt: string): CarbonResult | null {

    const text = prompt.toLowerCase();

    if (

        !text.includes("carbon") &&

        !text.includes("co2") &&

        !text.includes("emission")

    ) {

        return null;

    }

    return {

        summary:

            "Transportation and electricity usage are usually the largest contributors to personal carbon emissions.",

        tips: [

            "Use public transport twice a week.",

            "Replace short car trips with walking or cycling.",

            "Reduce electricity consumption during peak hours.",

        ],

        carbon_saved:

            "4 - 7 kg CO₂/week",

        challenge:

            "Avoid one unnecessary vehicle trip tomorrow.",

    };

}