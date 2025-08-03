"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Wrench } from "lucide-react";
import { generateMaintenanceSchedule, MaintenanceScheduleOutput } from "@/ai/flows/ai-maintenance-schedule";
import { Skeleton } from "./ui/skeleton";

const formSchema = z.object({
  usageData: z.string().min(10, "Please provide more detailed usage data."),
  performanceData: z.string().min(10, "Please provide more detailed performance data."),
  predictedFailures: z.string().min(10, "Please provide more detailed predicted failures."),
});

export default function MaintenanceScheduler() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MaintenanceScheduleOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      usageData: "Operating 16 hours/day, 6 days/week. High-stress welding tasks.",
      performanceData: "Efficiency dropped by 3% over last month. Increased motor current on Axis 3.",
      predictedFailures: "85% probability of actuator failure in Axis 3 within next 200 operating hours.",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const scheduleResult = await generateMaintenanceSchedule({
        robotId: "R-702",
        ...values,
      });
      setResult(scheduleResult);
    } catch (error) {
      console.error("Schedule generation failed:", error);
      setResult({
        schedule: "Error: Could not generate a maintenance schedule. Please try again later.",
      });
    }
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">AI Maintenance Scheduler</CardTitle>
        <CardDescription>Generate an optimal maintenance schedule for a robot.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="usageData" render={({ field }) => (
              <FormItem>
                <FormLabel>Usage Data</FormLabel>
                <FormControl><Textarea {...field} rows={3} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="performanceData" render={({ field }) => (
              <FormItem>
                <FormLabel>Performance Data</FormLabel>
                <FormControl><Textarea {...field} rows={3} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="predictedFailures" render={({ field }) => (
              <FormItem>
                <FormLabel>Predicted Failures</FormLabel>
                <FormControl><Textarea {...field} rows={3} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" disabled={loading} className="w-full">
              <Wrench className="mr-2 h-4 w-4" />
              {loading ? "Generating Schedule..." : "Generate Schedule"}
            </Button>
          </form>
        </Form>
        {loading && (
          <div className="space-y-2 pt-4 mt-4 border-t">
            <Skeleton className="h-4 w-1/3 mt-4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        )}
        {result && (
          <div className="mt-4 pt-4 border-t">
            <h4 className="font-bold font-headline mb-2">Recommended Schedule:</h4>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap bg-secondary/30 p-4 rounded-md">
              {result.schedule}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
