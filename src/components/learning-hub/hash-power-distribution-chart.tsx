
"use client"

import * as React from "react"
import { Pie, PieChart, Sector } from "recharts"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { pool: "Foundry USA", hashPower: 186.9, fill: "var(--color-foundry)" },
  { pool: "AntPool", hashPower: 121.3, fill: "var(--color-antpool)" },
  { pool: "ViaBTC", hashPower: 89.5, fill: "var(--color-viabtc)" },
  { pool: "HashForge", hashPower: 75.2, fill: "var(--color-hashforge)" },
  { pool: "Other", hashPower: 134.6, fill: "var(--color-other)" },
]

const chartConfig = {
  hashPower: {
    label: "Hash Power (EH/s)",
  },
  foundry: {
    label: "Foundry USA",
    color: "hsl(var(--chart-1))",
  },
  antpool: {
    label: "AntPool",
    color: "hsl(var(--chart-2))",
  },
  viabtc: {
    label: "ViaBTC",
    color: "hsl(var(--chart-3))",
  },
  hashforge: {
    label: "HashForge",
    color: "hsl(var(--icon))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--muted-foreground))",
  },
}

export function HashPowerDistributionChart() {
  const id = "hash-power-distribution"
  const [activePool, setActivePool] = React.useState(chartData[0].pool)

  const activeIndex = React.useMemo(
    () => chartData.findIndex((item) => item.pool === activePool),
    [activePool]
  )
  const allHashPower = React.useMemo(
    () => chartData.reduce((acc, curr) => acc + curr.hashPower, 0),
    []
  )

  return (
    <Card id={id} className="flex flex-col h-full">
        <CardHeader className="items-center pb-0">
            <CardTitle className="underline text-glow">Hash Power Distribution</CardTitle>
            <CardDescription>Global Mining Pool Market Share</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
            <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[300px]"
            >
            <PieChart>
                <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                data={chartData}
                dataKey="hashPower"
                nameKey="pool"
                innerRadius={60}
                strokeWidth={5}
                activeIndex={activeIndex}
                activeShape={({
                    outerRadius = 0,
                    ...props
                }) => (
                    <g>
                    <Sector {...props} outerRadius={outerRadius + 8} />
                    <Sector
                        {...props}
                        outerRadius={outerRadius}
                        innerRadius={outerRadius - 8}
                    />
                    </g>
                )}
                onMouseOver={(_, index) => {
                    setActivePool(chartData[index].pool)
                }}
                />
            </PieChart>
            </ChartContainer>
        </CardContent>
        <CardContent className="flex-col gap-2 text-sm pt-4 flex">
            <div className="flex items-center justify-between font-semibold">
                <span className="">{activePool}</span>
                <span className="font-mono">{chartData[activeIndex].hashPower.toFixed(1)} EH/s</span>
            </div>
            <div className="leading-none text-muted-foreground">
                Percentage of total hash power: 
                <span className="font-medium font-mono text-foreground">
                    {" "}{(chartData[activeIndex].hashPower / allHashPower * 100).toFixed(1)}%
                </span>
            </div>
        </CardContent>
    </Card>
  )
}
