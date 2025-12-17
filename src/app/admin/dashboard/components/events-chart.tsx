'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface EventsChartProps {
    active: number;
    completed: number;
}

export function EventsChart({ active, completed }: EventsChartProps) {
    const data = [
        { name: 'Active', total: active, fill: 'hsl(var(--primary))' },
        { name: 'Completed', total: completed, fill: 'hsl(var(--accent))' },
    ];
    
  return (
    <Card>
        <CardHeader>
            <CardTitle>Event Status</CardTitle>
            <CardDescription>A breakdown of active vs. completed events on the platform.</CardDescription>
        </CardHeader>
        <CardContent>
             <ResponsiveContainer width="100%" height={350}>
                <BarChart data={data}>
                <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                />
                <Tooltip
                    cursor={{fill: 'hsl(var(--muted))'}}
                    contentStyle={{
                        background: 'hsl(var(--background))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: 'var(--radius)'
                    }}
                />
                <Bar dataKey="total" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </CardContent>
    </Card>
  );
}
