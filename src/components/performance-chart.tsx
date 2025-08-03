"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", efficiency: 98.2, errors: 5 },
  { month: "February", efficiency: 97.5, errors: 8 },
  { month: "March", efficiency: 98.8, errors: 3 },
  { month: "April", efficiency: 99.1, errors: 2 },
  { month: "May", efficiency: 95.4, errors: 15 },
  { month: "June", efficiency: 98.6, errors: 4 },
]

const chartConfig = {
  efficiency: {
    label: "Efficiency (%)",
    color: "hsl(var(--chart-1))",
  },
  errors: {
    label: "Errors",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export default function PerformanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Historical Performance</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-72 w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
             <YAxis yAxisId="left" orientation="left" stroke="#888888" />
             <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--accent))" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar yAxisId="left" dataKey="efficiency" fill="var(--color-efficiency)" radius={4} />
            <Bar yAxisId="right" dataKey="errors" fill="var(--color-errors)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
