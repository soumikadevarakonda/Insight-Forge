// Anomaly Insights Flow

'use server';
/**
 * @fileOverview This file defines a Genkit flow for detecting anomalies in robot performance
 * and providing actionable insights.
 *
 * - `analyzeRobotAnomalies` - A function that analyzes robot performance data and detects anomalies.
 * - `AnomalyInsightsInput` - The input type for the `analyzeRobotAnomalies` function.
 * - `AnomalyInsightsOutput` - The return type for the `analyzeRobotAnomalies` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyInsightsInputSchema = z.object({
  robotId: z.string().describe('The ID of the robot to analyze.'),
  performanceData: z.string().describe('The robot performance data in JSON format.'),
});
export type AnomalyInsightsInput = z.infer<typeof AnomalyInsightsInputSchema>;

const AnomalyInsightsOutputSchema = z.object({
  hasAnomaly: z.boolean().describe('Whether an anomaly has been detected.'),
  anomalyDescription: z.string().describe('A description of the anomaly detected.'),
  suggestedActions: z.string().describe('Suggested actions to address the anomaly.'),
});
export type AnomalyInsightsOutput = z.infer<typeof AnomalyInsightsOutputSchema>;

export async function analyzeRobotAnomalies(input: AnomalyInsightsInput): Promise<AnomalyInsightsOutput> {
  return anomalyInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'anomalyInsightsPrompt',
  input: {schema: AnomalyInsightsInputSchema},
  output: {schema: AnomalyInsightsOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing industrial robot performance data to detect anomalies.

  You will receive robot performance data in JSON format. Analyze this data to identify any deviations from normal operation.

  Based on your analysis, determine if an anomaly exists. If an anomaly is detected, provide a clear and concise description of the anomaly and suggest specific actions to address the issue.

  Here is the robot performance data:
  {{{performanceData}}}

  Consider the following when determining if an anomaly exists:
  - Unexpected spikes or drops in performance metrics
  - Sudden changes in error rates
  - Deviations from established performance patterns
  - Any other unusual behavior

  If no anomaly is detected, set hasAnomaly to false, and provide a message that no anomalies were detected in anomalyDescription.
  `,
});

const anomalyInsightsFlow = ai.defineFlow(
  {
    name: 'anomalyInsightsFlow',
    inputSchema: AnomalyInsightsInputSchema,
    outputSchema: AnomalyInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
