"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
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

type TimeRange = "hourly" | "daily" | "weekly";

const generateDataForPool = (poolName: string, points: number, timeStep: number, min: number, max: number) => {
  const data = [];
  const now = Date.now();
  for (let i = points - 1; i >= 0; i--) {
    data.push({
      time: new Date(now - i * timeStep),
      [poolName]: Math.floor(Math.random() * (max - min + 1) + min),
    });
  }
  return data;
};

const combineData = (dataArrays: any[][]) => {
  const timeMap = new Map();
  dataArrays.forEach(poolData => {
    poolData.forEach(item => {
      const timeStr = item.time.toISOString();
      if (!timeMap.has(timeStr)) {
        timeMap.set(timeStr, { time: item.time });
      }
      const existing = timeMap.get(timeStr);
      Object.assign(existing, item);
    });
  });
  return Array.from(timeMap.values()).sort((a, b) => a.time - b.time);
};

const dataSources: Record<TimeRange, any[]> = {
  hourly: combineData([
    generateDataForPool("hashforge", 60, 60 * 1000, 18, 28),
    generateDataForPool("foundry", 60, 60 * 1000, 15, 25),
    generateDataForPool("antpool", 60, 60 * 1000, 12, 22),
    generateDataForPool("viabtc", 60, 60 * 1000, 10, 20),
  ]),
  daily: combineData([
    generateDataForPool("hashforge", 24, 60 * 60 * 1000, 400, 600),
    generateDataForPool("foundry", 24, 60 * 60 * 1000, 350, 550),
    generateDataForPool("antpool", 24, 60 * 60 * 1000, 300, 500),
     generateDataForPool("viabtc", 24, 60 * 60 * 1000, 250, 450),
  ]),
  weekly: combineData([
    generateDataForPool("hashforge", 7, 24 * 60 * 60 * 1000, 2800, 4200),
    generateDataForPool("foundry", 7, 24 * 60 * 60 * 1000, 2450, 3850),
    generateDataForPool("antpool", 7, 24 * 60 * 60 * 1000, 2100, 3500),
    generateDataForPool("viabtc", 7, 24 * 60 * 60 * 1000, 1800, 3200),
  ]),
};

const chartConfig = {
  hashforge: {
    label: "HashForge Pool",
    color: "hsl(var(--lavender))",
  },
  viabtc: {
    label: "ViaBTC",
    color: "hsl(var(--icon))",
  },
  antpool: {
    label: "AntPool",
    color: "hsl(var(--chart-2))",
  },
  foundry: {
    label: "Foundry USA",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

const timeFormatters: Record<TimeRange, (date: Date) => string> = {
    hourly: (date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    daily: (date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    weekly: (date) => date.toLocaleDateString([], { weekday: 'short' }),
}

export function ProfitabilityChart() {
  const [timeRange, setTimeRange] = useState<TimeRange>("hourly");
  const [visiblePools, setVisiblePools] = useState<Record<string, boolean>>({
    hashforge: true,
    foundry: true,
    antpool: false,
    viabtc: false,
  });

  const activeData = dataSources[timeRange];
  
  const handleVisibilityChange = (pool: string, checked: boolean) => {
    setVisiblePools(prev => ({ ...prev, [pool]: checked }));
  };
  
  const chartData = useMemo(() => activeData.map(d => ({
      ...d,
      time: timeFormatters[timeRange](d.time),
  })), [activeData, timeRange]);

  const aggregateStats = useMemo(() => {
    const stats: Record<string, { min: number; max: number; avg: number; label: string, color: string }> = {};
    const visiblePoolKeys = Object.keys(visiblePools).filter(key => visiblePools[key]);

    visiblePoolKeys.forEach(poolKey => {
      const poolData = activeData.map(d => d[poolKey]).filter(v => v !== undefined);
      if (poolData.length > 0) {
        const min = Math.min(...poolData);
        const max = Math.max(...poolData);
        const avg = poolData.reduce((acc, val) => acc + val, 0) / poolData.length;
        stats[poolKey] = { min, max, avg, label: chartConfig[poolKey as keyof typeof chartConfig].label, color: chartConfig[poolKey as keyof typeof chartConfig].color };
      }
    });
    return stats;
  }, [activeData, visiblePools]);

  const chartOrder = ["hashforge", "viabtc", "antpool", "foundry"];

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                 <CardTitle className="underline text-glow text-base">Pool Profitability</CardTitle>
                <CardDescription>
                  Est. USD earnings by pool.
                </CardDescription>
            </div>
            <Tabs defaultValue="hourly" onValueChange={(value) => setTimeRange(value as TimeRange)} className="w-auto">
              <TabsList className="h-8">
                <TabsTrigger value="hourly" className="text-xs">Hourly</TabsTrigger>
                <TabsTrigger value="daily" className="text-xs">24 Hrs</TabsTrigger>
                <TabsTrigger value="weekly" className="text-xs">7 Days</TabsTrigger>
              </TabsList>
            </Tabs>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-32 w-full">
          <ChartContainer config={chartConfig}>
            <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: -10 }}>
              <defs>
                {Object.keys(chartConfig).map(key => (
                  <linearGradient key={key} id={`color${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartConfig[key as keyof typeof chartConfig].color} stopOpacity={0.8} />
                    <stop offset="95%" stopColor={chartConfig[key as keyof typeof chartConfig].color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.3)" />
              <XAxis dataKey="time" stroke="hsl(var(--lavender))" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--lavender))" fontSize={10} tickLine={false} axisLine={false} unit="$" />
              <Tooltip
                cursor={{ stroke: "hsl(var(--primary))", strokeWidth: 1, strokeDasharray: "3 3" }}
                content={<ChartTooltipContent indicator="dot" />}
              />
              {Object.keys(visiblePools).map(key => visiblePools[key] && (
                 <Area
                    key={key}
                    type="monotone"
                    dataKey={key}
                    stroke={chartConfig[key as keyof typeof chartConfig].color}
                    fillOpacity={1}
                    fill={`url(#color${key})`}
                    strokeWidth={2}
                    activeDot={{
                      r: 4,
                      style: { fill: chartConfig[key as keyof typeof chartConfig].color, opacity: 0.75 },
                    }}
                  />
              ))}
            </AreaChart>
          </ChartContainer>
        </div>
         <div className="flex items-center justify-center flex-wrap gap-x-4 gap-y-1 mt-2">
            {chartOrder.map(key => (
                <div key={key} className="flex items-center space-x-1.5">
                    <Checkbox
                        id={key}
                        checked={visiblePools[key]}
                        onCheckedChange={(checked) => handleVisibilityChange(key, !!checked)}
                        className="h-3.5 w-3.5"
                        style={{ color: chartConfig[key as keyof typeof chartConfig].color }}
                    />
                    <Label htmlFor={key} style={{ color: chartConfig[key as keyof typeof chartConfig].color }} className="font-medium text-xs">
                        {chartConfig[key as keyof typeof chartConfig].label}
                    </Label>
                </div>
            ))}
        </div>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-center">
            {Object.values(aggregateStats).map(stat => (
                <div key={stat.label} className="rounded-lg p-1 text-xs" style={{ border: `1px solid ${stat.color}`}}>
                    <h4 className="font-bold truncate text-xs" style={{ color: stat.color }}>{stat.label}</h4>
                    <div className="text-muted-foreground grid grid-cols-3 gap-1 mt-1">
                        <div>
                            <div className="font-bold font-mono text-foreground text-xs">${stat.min.toFixed(2)}</div>
                            <div className="text-[10px]">Min</div>
                        </div>
                         <div>
                            <div className="font-bold font-mono text-foreground text-xs">${stat.max.toFixed(2)}</div>
                            <div className="text-[10px]">Max</div>
                        </div>
                         <div>
                            <div className="font-bold font-mono text-foreground text-xs">${stat.avg.toFixed(2)}</div>
                            <div className="text-[10px]">Avg</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
