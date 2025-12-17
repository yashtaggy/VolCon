import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building, Calendar, Activity } from 'lucide-react';

interface StatsCardsProps {
    totalVolunteers: number;
    totalNgos: number;
    totalEvents: number;
    activeEvents: number;
}

export function StatsCards({ totalVolunteers, totalNgos, totalEvents, activeEvents }: StatsCardsProps) {
  const stats = [
    { title: 'Total Volunteers', value: totalVolunteers, icon: <Users className="h-6 w-6 text-muted-foreground" /> },
    { title: 'Total NGOs', value: totalNgos, icon: <Building className="h-6 w-6 text-muted-foreground" /> },
    { title: 'Total Events', value: totalEvents, icon: <Calendar className="h-6 w-6 text-muted-foreground" /> },
    { title: 'Active Events', value: activeEvents, icon: <Activity className="h-6 w-6 text-muted-foreground" /> },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
