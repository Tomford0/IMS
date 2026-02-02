import { DashboardLayout } from "../components/DashboardLayout";
import { GlassCard } from "../components/GlassCard";
import { GlassButton } from "../components/GlassButton";
import { GlassInput } from "../components/GlassInput";
import { User, Bell, Shield, Palette } from "lucide-react";

const Settings = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6 pt-12 lg:pt-0">
        <div>
          <h1 className="text-3xl font-bold glow-text">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account and preferences
          </p>
        </div>

        <div className="grid gap-6">
          {/* Profile */}
          <GlassCard liquid>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold">Profile</h2>
                <p className="text-sm text-muted-foreground">Update your personal information</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <GlassInput label="Full Name" placeholder="John Doe" />
              <GlassInput label="Email" type="email" placeholder="john@example.com" />
              <GlassInput label="Company" placeholder="Acme Inc." />
              <GlassInput label="Role" placeholder="Inventory Manager" />
            </div>
            <GlassButton variant="primary" className="mt-6">
              Save Changes
            </GlassButton>
          </GlassCard>

          {/* Notifications */}
          <GlassCard liquid>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold">Notifications</h2>
                <p className="text-sm text-muted-foreground">Configure alert preferences</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { label: "Low stock alerts", desc: "Get notified when items fall below threshold" },
                { label: "Order updates", desc: "Receive updates on incoming orders" },
                { label: "Weekly reports", desc: "Summary of inventory changes" },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-border/30 last:border-0">
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 glass rounded-full peer peer-checked:bg-primary/30 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-foreground after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5 peer-checked:after:bg-primary" />
                  </label>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Security */}
          <GlassCard liquid>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold">Security</h2>
                <p className="text-sm text-muted-foreground">Manage your account security</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <GlassInput label="Current Password" type="password" placeholder="••••••••" />
              <div className="hidden sm:block" />
              <GlassInput label="New Password" type="password" placeholder="••••••••" />
              <GlassInput label="Confirm Password" type="password" placeholder="••••••••" />
            </div>
            <GlassButton variant="outline" className="mt-6">
              Update Password
            </GlassButton>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
