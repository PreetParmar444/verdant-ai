export interface CarbonInput {

  transport: number;

  electricity: number;

  flights: number;

  diet: "veg" | "mixed" | "nonveg";

}

export interface CarbonResult {

  transportEmission: number;

  electricityEmission: number;

  flightEmission: number;

  foodEmission: number;

  totalEmission: number;

}

export function calculateCarbon(

  data: CarbonInput

): CarbonResult {

  const transportEmission = data.transport * 0.192;

  const electricityEmission = data.electricity * 0.82;

  const flightEmission = data.flights * 90;

  let foodEmission = 0;

  switch (data.diet) {

    case "veg":

      foodEmission = 60;

      break;

    case "mixed":

      foodEmission = 90;

      break;

    case "nonveg":

      foodEmission = 130;

      break;

  }

  const totalEmission =

    transportEmission +

    electricityEmission +

    flightEmission +

    foodEmission;

  return {

    transportEmission,

    electricityEmission,

    flightEmission,

    foodEmission,

    totalEmission,

  };

}