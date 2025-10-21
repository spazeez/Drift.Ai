'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bot, FileText, Wrench } from 'lucide-react';

interface Metric {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
}

interface TokenUsageData {
  date: string;
  tokens: number;
}

interface UsageStatisticsProps {
  metrics: Metric[];
  tokenUsageData: TokenUsageData[];
}

export default function UsageStatistics({ metrics, tokenUsageData }: UsageStatisticsProps) {
  const chartConfig = {
    tokens: {
      label: 'Tokens',
      color: 'hsl(var(--primary))',
    },
  };
  return (
    <div className="grid md:grid-cols-4 gap-6">
      <div className="md:col-span-1 grid gap-6">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.title}
              </CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">{metric.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="md:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Token Usage</CardTitle>
            <CardDescription>
              Total tokens processed over the last 7 days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[240px] w-full">
              <AreaChart
                accessibilityLayer
                data={tokenUsageData}
                margin={{ left: -20, top: 10, right: 10, bottom: 0 }}
              >
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <Tooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Area
                  dataKey="tokens"
                  type="natural"
                  fill="hsl(var(--primary) / 0.2)"
                  stroke="hsl(var(--primary))"
                  stackId="a"
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
