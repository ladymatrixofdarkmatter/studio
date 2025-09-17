"use client";

import { useMemo } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

const generateData = (points: number, timeStep: number, min: number, max: number, premiumMultiplier: number) => {
  const data = [];
  const now = Date.now();
  for (let i = points - 1; i >= 0; i--) {
    const userValue = Math.floor(Math.random() * (max - min + 1) + min) + (points - i) * 2;
    data.push({
      date: new Date(now - i * timeStep),
      user: userValue,
      premium: userValue * premiumMultiplier,
    });
  }
  return data;
};

const chartData = generateData(30, 24 * 60 * 60 * 1000, 15, 30, 1.4);

const chartConfig = {
  user: {
    label: "Your Earnings",
    color: "hsl(var(--chart-1))",
  },
  premium: {
    label: "Premium Projection",
    color: "hsl(var(--chart-5))",
  },
} satisfies ChartConfig;

const dateFormatter = (date: Date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export function MiningHistoryChart() {
  const formattedData = useMemo(() => chartData.map(d => ({
      ...d,
      date: dateFormatter(d.date),
  })), [chartData]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="underline text-glow">Mining Profit History</CardTitle>
        <CardDescription>Your daily earnings vs. premium projection.</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-64 w-full">
          <ChartContainer config={chartConfig}>
            <LineChart data={formattedData} margin={{ top: 5, right: 10, left: -20, bottom: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.3)" />
              <XAxis dataKey="date" stroke="hsl(var(--lavender))" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--lavender))" fontSize={10} tickLine={false} axisLine={false} unit="$" />
              <Tooltip
                cursor={{ stroke: "hsl(var(--primary))", strokeWidth: 1, strokeDasharray: "3 3" }}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Line
                type="monotone"
                dataKey="user"
                stroke={chartConfig.user.color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="premium"
                stroke={chartConfig.premium.color}
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
