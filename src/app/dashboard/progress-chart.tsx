"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { month: "January", math: 86, science: 78 },
  { month: "February", math: 88, science: 82 },
  { month: "March", math: 92, science: 85 },
  { month: "April", math: 91, science: 90 },
  { month: "May", math: 95, science: 93 },
  { month: "June", math: 94, science: 96 },
];

const chartConfig = {
  math: {
    label: "Mathematics",
    color: "hsl(var(--primary))",
  },
  science: {
    label: "Science",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

export function ProgressChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          tickFormatter={(value) => `${value}%`}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="math" fill="var(--color-math)" radius={4} />
        <Bar dataKey="science" fill="var(--color-science)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
