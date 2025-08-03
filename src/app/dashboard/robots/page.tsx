import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const robots = [
  { id: 'R-701', name: 'Welding Arm 1', model: 'WR-5000', status: 'Operational', location: 'Factory A, Line 2' },
  { id: 'R-702', name: 'Assembly Bot 3', model: 'AB-3210', status: 'Warning', location: 'Factory A, Line 1' },
  { id: 'R-703', name: 'Painting Droid 5', model: 'PD-800', status: 'Operational', location: 'Factory B, Paint Booth' },
  { id: 'R-704', name: 'Logistics Unit 2', model: 'LU-450', status: 'Offline', location: 'Warehouse C' },
  { id: 'R-705', name: 'Quality Check Drone', model: 'QC-99', status: 'Operational', location: 'Quality Lab' },
];

const statusVariantMap = {
  'Operational': 'default',
  'Warning': 'destructive',
  'Offline': 'secondary',
};

export default function RobotsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold font-headline text-white">Robots</h1>
          <p className="text-lg text-muted-foreground">Manage and monitor your fleet of industrial robots.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2" />
          Add Robot
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Robot Fleet</CardTitle>
          <CardDescription>An overview of all robots in your facilities.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Robot ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Model</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {robots.map((robot) => (
                <TableRow key={robot.id}>
                  <TableCell className="font-medium">{robot.id}</TableCell>
                  <TableCell>{robot.name}</TableCell>
                  <TableCell>{robot.model}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariantMap[robot.status] as any}>{robot.status}</Badge>
                  </TableCell>
                  <TableCell>{robot.location}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Decommission</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
