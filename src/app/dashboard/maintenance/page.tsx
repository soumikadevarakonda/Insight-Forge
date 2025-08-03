import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const tasks = [
  { id: 'M-1201', robotId: 'R-702', description: 'Axis 3 Actuator Replacement', priority: 'High', status: 'Pending', dueDate: '2024-07-25' },
  { id: 'M-1202', robotId: 'R-701', description: 'Lubricant Refill', priority: 'Medium', status: 'In Progress', dueDate: '2024-07-28' },
  { id: 'M-1203', robotId: 'R-703', description: 'Software Update v2.5.1', priority: 'Low', status: 'Completed', dueDate: '2024-07-20' },
  { id: 'M-1204', robotId: 'R-704', description: 'Full System Diagnostic', priority: 'High', status: 'Pending', dueDate: '2024-07-26' },
];

const priorityVariantMap = {
  'High': 'destructive',
  'Medium': 'default',
  'Low': 'secondary',
};

const statusIconMap = {
  'Pending': <Clock className="h-4 w-4 text-muted-foreground" />,
  'In Progress': <Clock className="h-4 w-4 text-yellow-500" />,
  'Completed': <CheckCircle className="h-4 w-4 text-green-500" />,
};

export default function MaintenancePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold font-headline text-white">Maintenance</h1>
          <p className="text-lg text-muted-foreground">Schedule and track maintenance tasks for your robots.</p>
        </div>
        <Button>
          Create New Task
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Maintenance Tasks</CardTitle>
          <CardDescription>A list of scheduled maintenance tasks for your robot fleet.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task ID</TableHead>
                <TableHead>Robot</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{task.id}</TableCell>
                  <TableCell>{task.robotId}</TableCell>
                  <TableCell>{task.description}</TableCell>
                  <TableCell>
                    <Badge variant={priorityVariantMap[task.priority] as any}>{task.priority}</Badge>
                  </TableCell>
                  <TableCell className="flex items-center gap-2">
                    {statusIconMap[task.status]}
                    {task.status}
                  </TableCell>
                  <TableCell>{task.dueDate}</TableCell>
                   <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Mark as Complete</DropdownMenuItem>
                        <DropdownMenuItem>Reschedule</DropdownMenuItem>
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
