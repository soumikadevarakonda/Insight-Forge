import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Cpu, Thermometer, Zap } from "lucide-react";

type Robot = {
  id: string;
  name: string;
  status: 'Operational' | 'Warning' | 'Offline';
  uptime: string;
  temperature: string;
  power: string;
};

const robots: Robot[] = [
  { id: 'R-701', name: 'Welding Arm 1', status: 'Operational', uptime: '99.8%', temperature: '45°C', power: '2.1kW' },
  { id: 'R-702', name: 'Assembly Bot 3', status: 'Warning', uptime: '92.1%', temperature: '68°C', power: '2.5kW' },
  { id: 'R-703', name: 'Painting Droid 5', status: 'Operational', uptime: '99.5%', temperature: '42°C', power: '1.9kW' },
  { id: 'R-704', name: 'Logistics Unit 2', status: 'Offline', uptime: '0%', temperature: '20°C', power: '0kW' },
];

const statusVariantMap = {
  'Operational': 'default',
  'Warning': 'destructive',
  'Offline': 'secondary',
};

const statusColorMap = {
    'Operational': 'bg-green-500',
    'Warning': 'bg-yellow-500',
    'Offline': 'bg-red-500',
}

export default function RobotStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Robot Status Overview</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {robots.map((robot) => (
          <Card key={robot.id} className="p-4 flex flex-col justify-between hover:bg-card/80 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold font-headline">{robot.name}</h3>
                <p className="text-sm text-muted-foreground">{robot.id}</p>
              </div>
              <Badge variant={statusVariantMap[robot.status] as any}>{robot.status}</Badge>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-accent" />
                    <span>{robot.uptime}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-accent" />
                    <span>{robot.temperature}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-accent" />
                    <span>{robot.power}</span>
                </div>
            </div>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
