export interface DashboardData {

  transport: number;

  electricity: number;

  food: number;

  flights: number;

  total: number;

  score: number;

}

export function buildDashboardData(total: number): DashboardData {

  const transport = total * 0.43;

  const electricity = total * 0.28;

  const food = total * 0.19;

  const flights = total * 0.10;

  const score = Math.max(

    0,

    Math.round(1000 - total)

  );

  return {

    transport,

    electricity,

    food,

    flights,

    total,

    score,

  };

}