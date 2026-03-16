import {
  Activity,
  AlertTriangle,
  Clock,
  Shield,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { type Alert, generateAlertEntry } from "../data/mockData";

const hourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, "0")}:00`,
  tourists: Math.floor(Math.random() * 800 + 200),
  alerts: Math.floor(Math.random() * 15),
  resolved: Math.floor(Math.random() * 12),
}));

const weeklyData = [
  { day: "Mon", tourists: 3200, alerts: 12, incidents: 3 },
  { day: "Tue", tourists: 2800, alerts: 8, incidents: 2 },
  { day: "Wed", tourists: 3600, alerts: 15, incidents: 5 },
  { day: "Thu", tourists: 4100, alerts: 10, incidents: 2 },
  { day: "Fri", tourists: 4800, alerts: 18, incidents: 6 },
  { day: "Sat", tourists: 5200, alerts: 22, incidents: 8 },
  { day: "Sun", tourists: 4600, alerts: 16, incidents: 4 },
];

const safetyData = [
  { name: "Safe", value: 78, color: "#10b981" },
  { name: "Warning", value: 14, color: "#f59e0b" },
  { name: "Alert", value: 6, color: "#f97316" },
  { name: "Critical", value: 2, color: "#ef4444" },
];

const destinationData = [
  { name: "Chennai", tourists: 1240, safety: 92 },
  { name: "Madurai", tourists: 890, safety: 78 },
  { name: "Ooty", tourists: 650, safety: 95 },
  { name: "Munnar", tourists: 720, safety: 88 },
  { name: "Hampi", tourists: 480, safety: 72 },
  { name: "Coorg", tourists: 560, safety: 91 },
  { name: "Pondi", tourists: 430, safety: 89 },
];

export default function Analytics() {
  const [recentAlerts, setRecentAlerts] = useState<Alert[]>(() =>
    Array.from({ length: 6 }, () => generateAlertEntry()),
  );
  const [stats, setStats] = useState({
    totalTourists: 7370,
    activeAlerts: 23,
    resolvedToday: 41,
    safetyScore: 87,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRecentAlerts((prev) => [generateAlertEntry(), ...prev.slice(0, 5)]);
      setStats((prev) => ({
        totalTourists: prev.totalTourists + Math.floor(Math.random() * 5) - 2,
        activeAlerts: Math.max(
          0,
          prev.activeAlerts + Math.floor(Math.random() * 3) - 1,
        ),
        resolvedToday: prev.resolvedToday + (Math.random() > 0.7 ? 1 : 0),
        safetyScore: Math.min(
          100,
          Math.max(70, prev.safetyScore + Math.floor(Math.random() * 3) - 1),
        ),
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const statCards = [
    {
      label: "Total Tourists",
      value: stats.totalTourists.toLocaleString(),
      icon: Users,
      change: "+3.2%",
      positive: true,
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
    },
    {
      label: "Active Alerts",
      value: stats.activeAlerts,
      icon: AlertTriangle,
      change: "-2 from yesterday",
      positive: true,
      iconBg: "bg-destructive/10",
      iconColor: "text-destructive",
    },
    {
      label: "Resolved Today",
      value: stats.resolvedToday,
      icon: Shield,
      change: "94% rate",
      positive: true,
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Safety Score",
      value: `${stats.safetyScore}%`,
      icon: Activity,
      change: "+1.5% this week",
      positive: true,
      iconBg: "bg-accent/20",
      iconColor: "text-accent-foreground",
    },
  ];

  const getSeverityClass = (severity?: string) => {
    switch (severity) {
      case "critical":
        return "badge-critical";
      case "high":
        return "badge-alert";
      case "medium":
        return "badge-warning";
      default:
        return "badge-safe";
    }
  };

  const formatAlertTime = (alert: Alert): string => {
    if (alert.timestamp) {
      const d = new Date(alert.timestamp);
      if (!Number.isNaN(d.getTime())) return d.toLocaleTimeString();
    }
    return alert.time;
  };

  return (
    <div className="page-container space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Analytics Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Real-time insights and safety metrics across South India
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="stat-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="stat-label">{card.label}</p>
                  <p className="stat-value">{card.value}</p>
                  <p
                    className={`stat-change ${card.positive ? "positive" : "negative"}`}
                  >
                    <TrendingUp size={12} /> {card.change}
                  </p>
                </div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${card.iconBg}`}
                >
                  <Icon size={20} className={card.iconColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hourly Tourist Activity */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-1">
            Hourly Tourist Activity
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Tourist count and alerts over 24 hours
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={hourlyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.88 0.02 70 / 0.5)"
              />
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 10, fill: "oklch(0.52 0.03 55)" }}
                interval={3}
              />
              <YAxis tick={{ fontSize: 10, fill: "oklch(0.52 0.03 55)" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.19 0.03 215)",
                  border: "1px solid oklch(0.28 0.04 215)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "oklch(0.92 0.015 75)",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Line
                type="monotone"
                dataKey="tourists"
                stroke="oklch(0.42 0.12 195)"
                strokeWidth={2}
                dot={false}
                name="Tourists"
              />
              <Line
                type="monotone"
                dataKey="alerts"
                stroke="oklch(0.55 0.2 25)"
                strokeWidth={2}
                dot={false}
                name="Alerts"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Safety Distribution */}
        <div className="bg-card border border-border rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-1">
            Safety Distribution
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Current tourist safety status
          </p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={safetyData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {safetyData.map((entry, _index) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.19 0.03 215)",
                  border: "1px solid oklch(0.28 0.04 215)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "oklch(0.92 0.015 75)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {safetyData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-muted-foreground">
                  {item.name}
                </span>
                <span className="text-xs font-semibold text-foreground ml-auto">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Trends */}
        <div className="bg-card border border-border rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-1">
            Weekly Tourist Trends
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Daily tourist count this week
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.88 0.02 70 / 0.5)"
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: "oklch(0.52 0.03 55)" }}
              />
              <YAxis tick={{ fontSize: 11, fill: "oklch(0.52 0.03 55)" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.19 0.03 215)",
                  border: "1px solid oklch(0.28 0.04 215)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "oklch(0.92 0.015 75)",
                }}
              />
              <Bar
                dataKey="tourists"
                fill="oklch(0.42 0.12 195)"
                radius={[4, 4, 0, 0]}
                name="Tourists"
              />
              <Bar
                dataKey="alerts"
                fill="oklch(0.55 0.2 25)"
                radius={[4, 4, 0, 0]}
                name="Alerts"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Destination Safety */}
        <div className="bg-card border border-border rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-1">
            Destination Safety Scores
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Safety rating per destination
          </p>
          <div className="space-y-3">
            {destinationData.map((dest) => (
              <div key={dest.name} className="flex items-center gap-3">
                <span className="text-sm text-foreground w-20 flex-shrink-0 font-medium">
                  {dest.name}
                </span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${dest.safety}%`,
                      backgroundColor:
                        dest.safety >= 90
                          ? "#10b981"
                          : dest.safety >= 80
                            ? "#f59e0b"
                            : "#ef4444",
                    }}
                  />
                </div>
                <span className="text-xs font-semibold text-foreground w-10 text-right">
                  {dest.safety}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Alerts Feed */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="live-dot" />
            <h3 className="font-semibold text-foreground">Live Alert Feed</h3>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock size={12} />
            Auto-updating
          </div>
        </div>
        <div className="divide-y divide-border/50">
          {recentAlerts.map((alert, idx) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: static mock data
              key={idx}
              className="px-5 py-3 hover:bg-muted/30 transition-colors flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {alert.type ?? alert.alertType}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {alert.location}
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className={getSeverityClass(alert.severity)}>
                  {alert.severity ?? "low"}
                </span>
                <span className="text-xs text-muted-foreground hidden sm:block">
                  {formatAlertTime(alert)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
