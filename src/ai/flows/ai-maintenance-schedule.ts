'use server';

/**
 * @fileOverview An AI-driven maintenance schedule generator.
 *
 * - generateMaintenanceSchedule - A function that generates the maintenance schedule.
 * - MaintenanceScheduleInput - The input type for the generateMaintenanceSchedule function.
 * - MaintenanceScheduleOutput - The return type for the generateMaintenanceSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MaintenanceScheduleInputSchema = z.object({
  robotId: z.string().describe('The ID of the robot.'),
  usageData: z.string().describe('Usage data of the robot.'),
  performanceData: z.string().describe('Performance data of the robot.'),
  predictedFailures: z.string().describe('Predicted failures of the robot.'),
});
export type MaintenanceScheduleInput = z.infer<typeof MaintenanceScheduleInputSchema>;

const MaintenanceScheduleOutputSchema = z.object({
  schedule: z.string().describe('The AI-driven maintenance schedule.'),
});
export type MaintenanceScheduleOutput = z.infer<typeof MaintenanceScheduleOutputSchema>;

export async function generateMaintenanceSchedule(input: MaintenanceScheduleInput): Promise<MaintenanceScheduleOutput> {
  return maintenanceScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'maintenanceSchedulePrompt',
  input: {schema: MaintenanceScheduleInputSchema},
  output: {schema: MaintenanceScheduleOutputSchema},
  prompt: `You are an AI maintenance scheduling expert. You will generate a maintenance schedule based on the robot's usage data, performance data, and predicted failures.

  Robot ID: {{{robotId}}}
  Usage Data: {{{usageData}}}
  Performance Data: {{{performanceData}}}
  Predicted Failures: {{{predictedFailures}}}

  Generate a detailed maintenance schedule that optimizes maintenance activities and minimizes unexpected downtime.
  The schedule should include specific tasks, their frequency, and the estimated time required for each task.
  Output MUST be in plain text.
  `,
});

const maintenanceScheduleFlow = ai.defineFlow(
  {
    name: 'maintenanceScheduleFlow',
    inputSchema: MaintenanceScheduleInputSchema,
    outputSchema: MaintenanceScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
