"use client";

import { useState } from "react";
import { AlertTriangle, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { analyzeRobotAnomalies, AnomalyInsightsOutput } from "@/ai/flows/anomaly-insights";
import { Skeleton } from "@/components/ui/skeleton";

// Mock performance data for a robot
const mockPerformanceData = JSON.stringify({
  timestamps: ["2024-07-21T10:00:00Z", "2024-07-21T10:05:00Z", "2024-07-21T10:10:00Z", "2024-07-21T10:15:00Z"],
  joint_temps: [
    { joint: "J1", temp: [55.2, 55.4, 55.3, 75.8] },
    { joint: "J2", temp: [60.1, 60.0, 60.2, 60.3] },
  ],
  motor_current: [1.2, 1.22, 1.21, 2.5],
  error_codes: [0, 0, 0, 503],
  vibration_level: [0.1, 0.1, 0.12, 0.8],
}, null, 2);

export default function AnomalyAlerts() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnomalyInsightsOutput | null>(null);

  const handleAnalysis = async () => {
    setLoading(true);
    setResult(null);
    try {
      const analysisResult = await analyzeRobotAnomalies({
        robotId: "R-702",
        performanceData: mockPerformanceData,
      });
      setResult(analysisResult);
    } catch (error) {
      console.error("Analysis failed:", error);
      setResult({
        hasAnomaly: true,
        anomalyDescription: "Failed to run analysis. Please check the console.",
        suggestedActions: "Contact support or review the application logs.",
      });
    }
    setLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Anomaly Detection</CardTitle>
        <CardDescription>AI-powered insights into robot performance deviations.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Button onClick={handleAnalysis} disabled={loading} className="w-full">
            <Cpu className="mr-2 h-4 w-4" />
            {loading ? "Analyzing Data..." : "Analyze R-702 Performance"}
          </Button>

          {loading && (
            <div className="space-y-2 pt-4">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          )}

          {result && (
            <Alert variant={result.hasAnomaly ? "destructive" : "default"} className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>{result.hasAnomaly ? "Anomaly Detected!" : "No Anomalies Found"}</AlertTitle>
              <AlertDescription className="space-y-2 mt-2">
                <p>{result.anomalyDescription}</p>
                {result.hasAnomaly && result.suggestedActions && (
                  <div>
                    <h4 className="font-bold">Suggested Actions:</h4>
                    <p className="whitespace-pre-wrap">{result.suggestedActions}</p>
                  </div>
                )}
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
