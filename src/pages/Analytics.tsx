import { DashboardLayout } from "../components/DashboardLayout";
import { GlassCard } from "../components/GlassCard";

const Analytics = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6 pt-12 lg:pt-0">
        <div>
          <h1 className="text-3xl font-bold glow-text">Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Track your inventory performance
          </p>
        </div>

        <GlassCard liquid className="p-12 text-center">
          <p className="text-muted-foreground">
            Analytics charts and reports will be displayed here.
            <br />
            Connect your backend to populate with real data.
          </p>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
