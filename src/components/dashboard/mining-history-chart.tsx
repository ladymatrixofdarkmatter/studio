"use client";

import { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type TimeRange = "daily" | "weekly" | "monthly" | "yearly";

const generateData = (points: number, timeStep: number, min: number, max: number, premiumMultiplier: number) => {
  const data = [];
  const now = Date.now();
  for (let i = points - 1; i >= 0; i--) {
    const userValue = Math.floor(Math.random() * (max - min + 1) + min) + (points - i) * (max / points);
    data.push({
      date: new Date(now - i * timeStep),
      user: userValue,
      premium: userValue * premiumMultiplier,
    });
  }
  return data;
};

const timeStepMap: Record<TimeRange, number> = {
  daily: 24 * 60 * 60 * 1000,
  weekly: 7 * 24 * 60 * 60 * 1000,
  monthly: 30 * 24 * 60 * 60 * 1000,
  yearly: 365 * 24 * 60 * 60 * 1000,
};

const dataSources: Record<TimeRange, any[]> = {
  daily: generateData(30, timeStepMap.daily, 15, 30, 1.4),
  weekly: generateData(26, timeStepMap.weekly, 100, 200, 1.3),
  monthly: generateData(12, timeStepMap.monthly, 500, 1000, 1.2),
  yearly: generateData(5, timeStepMap.yearly, 6000, 12000, 1.1),
};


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

const timeFormatters: Record<TimeRange, (date: Date) => string> = {
    daily: (date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    weekly: (date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    monthly: (date) => date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    yearly: (date) => date.toLocaleDateString('en-US', { year: 'numeric' }),
}

export function MiningHistoryChart() {
  const [timeRange, setTimeRange] = useState<TimeRange>("daily");
  const [showPremium, setShowPremium] = useState(true);

  const activeData = dataSources[timeRange];

  const formattedData = useMemo(() => activeData.map(d => ({
      ...d,
      date: timeFormatters[timeRange](d.date),
  })), [activeData, timeRange]);

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                 <CardTitle className="underline text-glow text-base">Mining Profit History</CardTitle>
                <CardDescription>Your daily earnings vs. premium projection.</CardDescription>
            </div>
            <Tabs defaultValue="daily" onValueChange={(value) => setTimeRange(value as TimeRange)} className="w-auto">
              <TabsList className="h-8">
                <TabsTrigger value="daily" className="text-xs">Daily</TabsTrigger>
                <TabsTrigger value="weekly" className="text-xs">Weekly</TabsTrigger>
                <TabsTrigger value="monthly" className="text-xs">Monthly</TabsTrigger>
                <TabsTrigger value="yearly" className="text-xs">Yearly</TabsTrigger>
              </TabsList>
            </Tabs>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-32 w-full">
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
              {showPremium && (
                <Line
                    type="monotone"
                    dataKey="premium"
                    stroke={chartConfig.premium.color}
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    activeDot={{ r: 4 }}
                />
              )}
            </LineChart>
          </ChartContainer>
        </div>
        <div className="flex items-center space-x-2 mt-2 justify-end">
            <Checkbox
                id="premium-toggle"
                checked={showPremium}
                onCheckedChange={(checked) => setShowPremium(!!checked)}
                className="h-3.5 w-3.5"
                style={{ color: chartConfig.premium.color }}
            />
            <Label htmlFor="premium-toggle" style={{ color: chartConfig.premium.color }} className="font-medium text-xs">
                {chartConfig.premium.label}
            </Label>
        </div>
      </CardContent>
    </Card>
  );
}
