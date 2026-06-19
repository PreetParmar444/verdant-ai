"use client";

import CountUp from "react-countup";

interface Props {
  end: number;
  suffix?: string;
}

export default function AnimatedStat({
  end,
  suffix = "",
}: Props) {
  return (
    <CountUp
      end={end}
      duration={2}
      separator=","
      suffix={suffix}
    />
  );
}