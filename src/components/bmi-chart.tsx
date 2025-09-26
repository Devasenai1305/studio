"use client"

import * as React from "react"
import { Bar, BarChart, Label, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { BMI_CHART_CONFIG, BMI_CHART_DATA } from "@/lib/constants"

interface BmiChartProps {
  bmi: number | null
}

export function BmiChart({ bmi }: BmiChartProps) {
  const chartRef = React.useRef<HTMLDivElement>(null)

  return (
    <ChartContainer ref={chartRef} config={BMI_CHART_CONFIG} className="w-full h-40">
      <ResponsiveContainer>
        <BarChart
          layout="vertical"
          data={BMI_CHART_DATA}
          margin={{ top: 5, right: 30, left: -20, bottom: 5 }}
        >
          <XAxis type="number" dataKey="bmi" hide domain={[10, 45]} />
          <YAxis type="category" dataKey="name" hide />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Bar dataKey="underweight" stackId="a" fill="var(--color-underweight)" radius={[5, 0, 0, 5]} />
          <Bar dataKey="normal" stackId="a" fill="var(--color-normal)" />
          <Bar dataKey="overweight" stackId="a" fill="var(--color-overweight)" />
          <Bar dataKey="obesity" stackId="a" fill="var(--color-obesity)" radius={[0, 5, 5, 0]} />
          {bmi !== null && bmi > 0 && (
            <ReferenceLine
              x={bmi}
              stroke="hsl(var(--foreground))"
              strokeWidth={2}
              strokeDasharray="3 3"
              ifOverflow="extendDomain"
            >
              <Label
                value={`Your BMI: ${bmi.toFixed(1)}`}
                position="top"
                fill="hsl(var(--foreground))"
                fontSize={12}
                fontWeight="bold"
                offset={10}
              />
            </ReferenceLine>
          )}
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
