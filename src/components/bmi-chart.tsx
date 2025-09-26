"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts';

import type { BmiResult } from '@/lib/definitions';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { category: 'Underweight', range: 18.5, fill: 'hsl(var(--chart-1))' },
  { category: 'Normal', range: 25, fill: 'hsl(var(--chart-2))' },
  { category: 'Overweight', range: 30, fill: 'hsl(var(--chart-3))' },
  { category: 'Obese', range: 40, fill: 'hsl(var(--chart-4))' },
];

const chartConfig = {
  range: {
    label: 'BMI',
  },
};

interface BmiChartProps {
  userBmi: number;
  userCategory: BmiResult['category'];
}

export default function BmiChart({ userBmi, userCategory }: BmiChartProps) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <BarChart
        accessibilityLayer
        data={chartData}
        margin={{ top: 20, right: 20, left: -10, bottom: 0 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="category"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis
          domain={[0, 'dataMax + 5']}
          tickLine={false}
          axisLine={false}
          tickMargin={10}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              labelFormatter={(value, payload) => payload[0]?.payload.category ?? value}
              formatter={(value) => [`Upper limit: ${value}`, '']}
              indicator="dot"
            />
          }
        />
        <Bar dataKey="range" radius={[8, 8, 0, 0]}>
          {chartData.map((entry) => (
            <Cell
              key={`cell-${entry.category}`}
              fill={entry.fill}
              stroke={
                entry.category === userCategory
                  ? 'hsl(var(--primary-foreground))'
                  : 'transparent'
              }
              strokeWidth={entry.category === userCategory ? 3 : 0}
            />
          ))}
        </Bar>
        <ReferenceLine
          y={userBmi}
          label={{
            value: `Your BMI: ${userBmi.toFixed(2)}`,
            position: 'insideTopRight',
            fill: 'hsl(var(--foreground))',
            dy: -10,
            dx: -10,
            className: 'text-sm font-semibold',
          }}
          stroke="hsl(var(--primary-foreground))"
          strokeDasharray="4 4"
          strokeWidth={2}
        />
      </BarChart>
    </ChartContainer>
  );
}
