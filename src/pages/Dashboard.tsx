import { DashboardLayout } from "../components/DashboardLayout";
import { GlassCard } from "../components/GlassCard";
import { GlassButton } from "../components/GlassButton";
import {
  Package,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
} from "lucide-react";

const stats = [
  {
    label: "Total Products",
    value: "2,847",
    change: "+12.5%",
    trend: "up",
    icon: Package,
  },
  {
    label: "Total Value",
    value: "$284,392",
    change: "+8.2%",
    trend: "up",
    icon: DollarSign,
  },
  {
    label: "Low Stock Items",
    value: "23",
    change: "-5.1%",
    trend: "down",
    icon: AlertTriangle,
  },
  {
    label: "Monthly Growth",
    value: "18.2%",
    change: "+3.1%",
    trend: "up",
    icon: TrendingUp,
  },
];

const recentActivity = [
  { action: "Added", item: "MacBook Pro 14\"", quantity: 25, time: "2 min ago" },
  { action: "Updated", item: "iPhone 15 Pro", quantity: 150, time: "15 min ago" },
  { action: "Removed", item: "AirPods Pro", quantity: 10, time: "1 hour ago" },
  { action: "Added", item: "iPad Air", quantity: 50, time: "2 hours ago" },
  { action: "Updated", item: "Apple Watch Ultra", quantity: 30, time: "3 hours ago" },
];

const lowStockItems = [
  { name: "Magic Keyboard", stock: 5, threshold: 20 },
  { name: "USB-C Cable", stock: 8, threshold: 50 },
  { name: "MagSafe Charger", stock: 3, threshold: 25 },
  { name: "AirTag 4-Pack", stock: 12, threshold: 30 },
];

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8 pt-12 lg:pt-0">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold glow-text">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back! Here's your inventory overview.
            </p>
          </div>
          <GlassButton variant="primary" className="gap-2">
            <Plus size={18} />
            Add Product
          </GlassButton>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <GlassCard key={index} className="animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <div className={`flex items-center gap-1 mt-2 text-sm ${
                    stat.trend === "up" ? "text-glow-success" : "text-glow-warning"
                  }`}>
                    {stat.trend === "up" ? (
                      <ArrowUpRight size={16} />
                    ) : (
                      <ArrowDownRight size={16} />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-primary/10">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <GlassCard liquid className="animate-fade-up" style={{ animationDelay: "400ms" }}>
            <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-border/50 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        activity.action === "Added"
                          ? "bg-glow-success"
                          : activity.action === "Removed"
                          ? "bg-destructive"
                          : "bg-glow-warning"
                      }`}
                    />
                    <div>
                      <p className="font-medium">{activity.item}</p>
                      <p className="text-xs text-muted-foreground">
                        {activity.action} • {activity.quantity} units
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Low Stock Alert */}
          <GlassCard liquid className="animate-fade-up" style={{ animationDelay: "500ms" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Low Stock Alert</h2>
              <span className="px-2 py-1 text-xs rounded-full bg-destructive/20 text-destructive">
                {lowStockItems.length} items
              </span>
            </div>
            <div className="space-y-4">
              {lowStockItems.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {item.stock}/{item.threshold}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-destructive to-glow-warning transition-all duration-500"
                      style={{ width: `${(item.stock / item.threshold) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <GlassButton variant="outline" className="w-full mt-4">
              View All Low Stock Items
            </GlassButton>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
