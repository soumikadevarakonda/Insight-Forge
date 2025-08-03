import RobotStatus from '@/components/robot-status';
import PerformanceChart from '@/components/performance-chart';
import AnomalyAlerts from '@/components/anomaly-alerts';
import MaintenanceScheduler from '@/components/maintenance-scheduler';

export default function DashboardPage() {
  return (
    <div className="grid gap-6 grid-cols-1 lg:grid-cols-5">
      <div className="lg:col-span-3 space-y-6">
        <RobotStatus />
        <PerformanceChart />
      </div>
      <div className="lg:col-span-2 space-y-6">
        <AnomalyAlerts />
        <MaintenanceScheduler />
      </div>
    </div>
  );
}
