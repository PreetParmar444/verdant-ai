export function carbonCalculator(prompt: string) {

    const lower = prompt.toLowerCase();

    if (lower.includes("car")) {

        return {

            summary:
                "Using a private car is one of the largest contributors to personal emissions.",

            tips: [

                "Use public transport twice a week",

                "Carpool with friends",

                "Walk for short distances",

            ],

            carbon_saved:
                "5-8 kg CO₂/week",

            challenge:
                "Avoid one unnecessary car trip tomorrow",

        };

    }

    if (lower.includes("electricity")) {

        return {

            summary:
                "Reducing electricity usage lowers both emissions and bills.",

            tips: [

                "Switch off unused lights",

                "Use LED bulbs",

                "Reduce AC usage by 1°C",

            ],

            carbon_saved:
                "3 kg CO₂/week",

            challenge:
                "Turn off standby devices tonight",

        };

    }

    return null;

}