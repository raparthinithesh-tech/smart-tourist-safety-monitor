import {
  Activity,
  AlertTriangle,
  ChevronRight,
  Clock,
  Eye,
  MapPin,
  Shield,
  TrendingDown,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { type Alert, alerts, destinations, tourists } from "../data/mockData";

interface DashboardProps {
  onNavigate: (
    page:
      | "dashboard"
      | "map"
      | "analytics"
      | "anomaly"
      | "admin"
      | "emergency"
      | "register"
      | "places",
  ) => void;
}

const SOUTH_INDIA_DESTINATIONS = [
  { name: "Chennai", x: 72, y: 38, tourists: 1240, status: "safe" },
  { name: "Madurai", x: 62, y: 62, tourists: 890, status: "warning" },
  { name: "Ooty", x: 52, y: 52, tourists: 650, status: "safe" },
  { name: "Munnar", x: 42, y: 58, tourists: 720, status: "safe" },
  { name: "Hampi", x: 55, y: 22, tourists: 480, status: "alert" },
  { name: "Coorg", x: 45, y: 40, tourists: 560, status: "safe" },
  { name: "Pondicherry", x: 70, y: 45, tourists: 430, status: "safe" },
  { name: "Mahabalipuram", x: 71, y: 42, tourists: 380, status: "safe" },
  { name: "Kerala BW", x: 38, y: 62, tourists: 920, status: "safe" },
  { name: "Marina Beach", x: 73, y: 37, tourists: 1100, status: "warning" },
];

const statusColors: Record<string, string> = {
  safe: "#10b981",
  warning: "#f59e0b",
  alert: "#ef4444",
  critical: "#dc2626",
};

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [liveCount, setLiveCount] = useState(tourists.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setLiveCount((prev) => prev + Math.floor(Math.random() * 3) - 1);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Use the actual status values from the Alert type: 'Pending' | 'Resolved'
  const pendingAlerts = alerts.filter((a) => a.status === "Pending").length;
  const resolvedAlerts = alerts.filter((a) => a.status === "Resolved").length;
  const criticalAlerts = alerts.filter((a) => a.severity === "critical").length;

  // Sort by timestamp safely, falling back to time string
  const recentAlerts: Alert[] = [...alerts]
    .sort((a, b) => {
      const ta = a.timestamp ? new Date(a.timestamp).getTime() : 0;
      const tb = b.timestamp ? new Date(b.timestamp).getTime() : 0;
      return tb - ta;
    })
    .slice(0, 5);

  const recentAnomalies = [
    {
      id: 1,
      type: "Crowd Surge",
      location: "Marina Beach",
      severity: "high",
      time: "2 min ago",
    },
    {
      id: 2,
      type: "Unusual Movement",
      location: "Hampi Ruins",
      severity: "medium",
      time: "7 min ago",
    },
    {
      id: 3,
      type: "SOS Signal",
      location: "Ooty Hills",
      severity: "critical",
      time: "12 min ago",
    },
    {
      id: 4,
      type: "Geo-fence Breach",
      location: "Madurai Temple",
      severity: "low",
      time: "18 min ago",
    },
    {
      id: 5,
      type: "Night Activity",
      location: "Pondicherry Beach",
      severity: "medium",
      time: "25 min ago",
    },
  ];

  const quickActions = [
    {
      label: "Live Map",
      page: "map" as const,
      icon: MapPin,
      color: "bg-primary text-primary-foreground",
    },
    {
      label: "Analytics",
      page: "analytics" as const,
      icon: Activity,
      color: "bg-accent text-accent-foreground",
    },
    {
      label: "Admin Panel",
      page: "admin" as const,
      icon: Shield,
      color: "bg-secondary text-secondary-foreground",
    },
    {
      label: "Emergency",
      page: "emergency" as const,
      icon: AlertTriangle,
      color: "bg-destructive text-destructive-foreground",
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

  const _formatAlertTime = (alert: Alert): string => {
    if (alert.timestamp) {
      const d = new Date(alert.timestamp);
      if (!Number.isNaN(d.getTime())) return d.toLocaleTimeString();
    }
    return alert.time;
  };

  return (
    <div className="page-container space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Overview Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Real-time tourist safety monitoring across South India
          </p>
        </div>
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 text-xs text-muted-foreground shadow-sm">
          <Clock size={13} />
          <span className="font-mono font-medium text-foreground">
            {currentTime.toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="stat-label">Active Tourists</p>
              <p className="stat-value">{liveCount.toLocaleString()}</p>
              <p className="stat-change positive">
                <TrendingUp size={12} /> +3.2% today
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Users size={20} className="text-primary" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="stat-label">Pending Alerts</p>
              <p className="stat-value text-destructive">{pendingAlerts}</p>
              <p className="stat-change negative">
                <TrendingUp size={12} /> {criticalAlerts} critical
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={20} className="text-destructive" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="stat-label">Resolved Today</p>
              <p className="stat-value text-emerald-600 dark:text-emerald-400">
                {resolvedAlerts}
              </p>
              <p className="stat-change positive">
                <TrendingUp size={12} /> 94% resolution rate
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
              <Shield
                size={20}
                className="text-emerald-600 dark:text-emerald-400"
              />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="stat-label">Destinations</p>
              <p className="stat-value">{destinations.length}</p>
              <p className="stat-change positive">
                <TrendingDown size={12} /> All monitored
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
              <MapPin size={20} className="text-accent-foreground" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mini Map */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h3 className="font-semibold text-foreground">
                Destination Overview
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Tourist distribution across South India
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("map")}
              className="flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
            >
              Full Map <ChevronRight size={13} />
            </button>
          </div>
          <div
            className="relative p-4"
            style={{
              height: "280px",
              background:
                "linear-gradient(135deg, oklch(0.18 0.04 210 / 0.3), oklch(0.14 0.025 220 / 0.2))",
            }}
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="grid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 10 0 L 0 0 0 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.2"
                    className="text-border"
                    opacity="0.4"
                  />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
              <path
                d="M 35 10 L 80 10 L 85 25 L 82 40 L 78 55 L 72 70 L 60 85 L 50 92 L 40 85 L 30 70 L 25 55 L 28 35 L 35 10 Z"
                fill="oklch(0.42 0.12 195 / 0.08)"
                stroke="oklch(0.42 0.12 195 / 0.3)"
                strokeWidth="0.5"
              />
              {SOUTH_INDIA_DESTINATIONS.map((dest) => (
                <g key={dest.name}>
                  <circle
                    cx={dest.x}
                    cy={dest.y}
                    r="3.5"
                    fill={statusColors[dest.status]}
                    opacity="0.85"
                    className="cursor-pointer"
                  />
                  <circle
                    cx={dest.x}
                    cy={dest.y}
                    r="5.5"
                    fill="none"
                    stroke={statusColors[dest.status]}
                    strokeWidth="0.5"
                    opacity="0.4"
                  />
                  <text
                    x={dest.x + 5}
                    y={dest.y + 1}
                    fontSize="3.5"
                    fill="currentColor"
                    className="text-foreground"
                    opacity="0.8"
                  >
                    {dest.name}
                  </text>
                </g>
              ))}
            </svg>
            <div className="absolute bottom-3 left-3 flex items-center gap-3 bg-card/80 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-border/50">
              {Object.entries(statusColors).map(([status, color]) => (
                <div key={status} className="flex items-center gap-1">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-xs text-muted-foreground capitalize">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Anomaly Feed Preview */}
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Zap size={15} className="text-accent-foreground" />
              <h3 className="font-semibold text-foreground">Live Anomalies</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("anomaly")}
              className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              View All <ChevronRight size={13} />
            </button>
          </div>
          <div className="divide-y divide-border/50">
            {recentAnomalies.map((anomaly) => (
              <div
                key={anomaly.id}
                className="px-4 py-3 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {anomaly.type}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                      <MapPin size={10} /> {anomaly.location}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className={getSeverityClass(anomaly.severity)}>
                      {anomaly.severity}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {anomaly.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <AlertTriangle size={15} className="text-destructive" />
              <h3 className="font-semibold text-foreground">Recent Alerts</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("admin")}
              className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              Manage <ChevronRight size={13} />
            </button>
          </div>
          <div className="divide-y divide-border/50">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="px-4 py-3 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {alert.type ?? alert.alertType}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {alert.location}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className={getSeverityClass(alert.severity)}>
                      {alert.severity ?? "low"}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        alert.status === "Pending"
                          ? "text-destructive"
                          : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {alert.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground">Quick Actions</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Navigate to key sections
            </p>
          </div>
          <div className="p-4 grid grid-cols-2 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  type="button"
                  key={action.label}
                  onClick={() => onNavigate(action.page)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl font-medium text-sm transition-all duration-150 hover:scale-105 active:scale-95 shadow-sm ${action.color}`}
                >
                  <Icon size={22} />
                  {action.label}
                </button>
              );
            })}
          </div>

          {/* Destination Stats */}
          <div className="px-5 pb-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Top Destinations
            </p>
            <div className="space-y-2">
              {SOUTH_INDIA_DESTINATIONS.slice(0, 4).map((dest) => (
                <div key={dest.name} className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: statusColors[dest.status] }}
                  />
                  <span className="text-sm text-foreground flex-1 truncate">
                    {dest.name}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {dest.tourists.toLocaleString()}
                  </span>
                  <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(dest.tourists / 1240) * 100}%`,
                        backgroundColor: statusColors[dest.status],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Destination Grid */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Eye size={15} className="text-primary" />
            <h3 className="font-semibold text-foreground">
              All Monitored Destinations
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("places")}
            className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            View Details <ChevronRight size={13} />
          </button>
        </div>
        <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {SOUTH_INDIA_DESTINATIONS.map((dest) => (
            <div
              key={dest.name}
              className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-muted/40 hover:bg-muted/70 transition-colors cursor-pointer border border-border/50"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: statusColors[dest.status] }}
              />
              <span className="text-xs font-semibold text-foreground text-center leading-tight">
                {dest.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {dest.tourists.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
