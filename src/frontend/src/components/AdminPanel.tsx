import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  FileText,
  Filter,
  MapPin,
  Search,
  Shield,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { type Alert, alerts, destinations, tourists } from "../data/mockData";

type LocalAlertStatus = "Pending" | "Resolved" | "Escalated";

interface AlertEntry {
  id: string;
  tid: string;
  name: string;
  type: string;
  location: string;
  severity: string;
  status: LocalAlertStatus;
  timestamp: string;
  touristId?: string;
}

interface TouristProfile {
  id: string;
  name: string;
  nationality: string;
  location: string;
  status: string;
  phone: string;
  emergencyContact: string;
  registeredAt: string;
}

function toAlertEntry(a: Alert): AlertEntry {
  return {
    id: a.id,
    tid: a.tid,
    name: a.name,
    type: a.type ?? a.alertType,
    location: a.location,
    severity: a.severity ?? "low",
    status: (a.status === "Resolved"
      ? "Resolved"
      : "Pending") as LocalAlertStatus,
    timestamp: a.timestamp ?? a.time,
    touristId: a.touristId,
  };
}

export default function AdminPanel() {
  const [alertList, setAlertList] = useState<AlertEntry[]>(
    alerts.map(toAlertEntry),
  );
  const [selectedTourist, setSelectedTourist] = useState<TouristProfile | null>(
    null,
  );
  const [firAlert, setFirAlert] = useState<AlertEntry | null>(null);
  const [firNumber, setFirNumber] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");

  const handleMarkSafe = (id: string) => {
    setAlertList((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "Resolved" as LocalAlertStatus } : a,
      ),
    );
  };

  const handleEscalate = (id: string) => {
    setAlertList((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "Escalated" as LocalAlertStatus } : a,
      ),
    );
  };

  const handleViewProfile = (touristId?: string) => {
    if (!touristId) return;
    const tourist = tourists.find(
      (t) => t.id === touristId || t.tid === touristId,
    );
    if (tourist) {
      setSelectedTourist({
        id: tourist.id,
        name: tourist.name,
        nationality: tourist.nationality,
        location: tourist.location,
        status: tourist.status,
        phone: tourist.phone ?? "+91 98765 43210",
        emergencyContact: "Family Member: +91 87654 32109",
        registeredAt: tourist.checkInTime,
      });
    }
  };

  const handleGenerateFIR = (alert: AlertEntry) => {
    setFirAlert(alert);
    setFirNumber(null);
  };

  const handleConfirmFIR = () => {
    const num = `FIR-${Date.now().toString().slice(-6)}`;
    setFirNumber(num);
  };

  const filteredAlerts = alertList.filter((a) => {
    const matchesSearch =
      a.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity =
      severityFilter === "all" || a.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const summaryStats = [
    {
      label: "Total Alerts",
      value: alertList.length,
      icon: AlertTriangle,
      iconBg: "bg-destructive/10",
      iconColor: "text-destructive",
    },
    {
      label: "Pending",
      value: alertList.filter((a) => a.status === "Pending").length,
      icon: Clock,
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "Resolved",
      value: alertList.filter((a) => a.status === "Resolved").length,
      icon: CheckCircle,
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Escalated",
      value: alertList.filter((a) => a.status === "Escalated").length,
      icon: TrendingUp,
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
    },
  ];

  const getSeverityClass = (severity: string) => {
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

  const getStatusClass = (status: string) => {
    switch (status) {
      case "Pending":
        return "badge-alert";
      case "Resolved":
        return "badge-safe";
      case "Escalated":
        return "badge-critical";
      default:
        return "badge-warning";
    }
  };

  const getRiskColor = (riskLevel?: string) => {
    if (riskLevel === "Low") return "border-emerald-500/30 bg-emerald-500/5";
    if (riskLevel === "Medium") return "border-amber-500/30 bg-amber-500/5";
    return "border-destructive/30 bg-destructive/5";
  };

  const getRiskSeverity = (riskLevel?: string) => {
    if (riskLevel === "Low") return "low";
    if (riskLevel === "Medium") return "medium";
    return "high";
  };

  const getRiskBarColor = (riskLevel?: string) => {
    if (riskLevel === "Low") return "#10b981";
    if (riskLevel === "Medium") return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="page-container space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Police & tourism authority dashboard for alert management
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="stat-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-value">{stat.value}</p>
                </div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${stat.iconBg}`}
                >
                  <Icon size={20} className={stat.iconColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alerts Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-foreground">
                Alert Management
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Review and respond to active alerts
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="text"
                  placeholder="Search alerts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground w-44"
                />
              </div>
              <div className="relative">
                <Filter
                  size={14}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <select
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground appearance-none cursor-pointer"
                >
                  <option value="all">All Severity</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Location</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAlerts.map((alert) => (
                <tr key={alert.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <AlertTriangle
                        size={14}
                        className="text-muted-foreground flex-shrink-0"
                      />
                      <span className="font-medium text-foreground">
                        {alert.type}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <MapPin size={12} />
                      {alert.location}
                    </div>
                  </td>
                  <td>
                    <span className={getSeverityClass(alert.severity)}>
                      {alert.severity}
                    </span>
                  </td>
                  <td>
                    <span className={getStatusClass(alert.status)}>
                      {alert.status}
                    </span>
                  </td>
                  <td className="text-muted-foreground text-xs">
                    {alert.timestamp
                      ? Number.isNaN(Date.parse(alert.timestamp))
                        ? alert.timestamp
                        : new Date(alert.timestamp).toLocaleTimeString()
                      : "—"}
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {alert.status === "Pending" && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleMarkSafe(alert.id)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                          >
                            <CheckCircle size={11} /> Safe
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEscalate(alert.id)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
                          >
                            <XCircle size={11} /> Escalate
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => handleViewProfile(alert.touristId)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <Eye size={11} /> Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => handleGenerateFIR(alert)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
                      >
                        <FileText size={11} /> E-FIR
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tourist Clusters */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-primary" />
            <h3 className="font-semibold text-foreground">
              Tourist Clusters by Destination
            </h3>
          </div>
        </div>
        <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {destinations.map((dest) => {
            const count = tourists.filter(
              (t) => t.currentLocation === dest.id || t.location === dest.name,
            ).length;
            return (
              <div
                key={dest.id}
                className={`rounded-xl p-3 border ${getRiskColor(dest.riskLevel)} flex flex-col gap-1.5`}
              >
                <div className="flex items-center justify-between">
                  <MapPin size={13} className="text-muted-foreground" />
                  <span
                    className={getSeverityClass(
                      getRiskSeverity(dest.riskLevel),
                    )}
                  >
                    {dest.riskLevel ?? "Low"}
                  </span>
                </div>
                <p className="text-sm font-semibold text-foreground leading-tight">
                  {dest.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {count} tourists
                </p>
                <div className="w-full h-1 bg-muted rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, (count / 15) * 100)}%`,
                      backgroundColor: getRiskBarColor(dest.riskLevel),
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tourist Profile Modal */}
      {selectedTourist && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-primary" />
                <h3 className="font-semibold text-foreground">
                  Tourist Profile
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTourist(null)}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
              >
                <XCircle size={18} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-xl font-bold text-primary">
                  {selectedTourist.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-lg">
                    {selectedTourist.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedTourist.nationality}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    label: "Location",
                    value: selectedTourist.location,
                    icon: MapPin,
                  },
                  {
                    label: "Status",
                    value: selectedTourist.status,
                    icon: Shield,
                  },
                  { label: "Phone", value: selectedTourist.phone, icon: Users },
                  {
                    label: "Check-in",
                    value: Number.isNaN(
                      Date.parse(selectedTourist.registeredAt),
                    )
                      ? selectedTourist.registeredAt
                      : new Date(
                          selectedTourist.registeredAt,
                        ).toLocaleDateString(),
                    icon: Clock,
                  },
                ].map((field) => {
                  const Icon = field.icon;
                  return (
                    <div
                      key={field.label}
                      className="bg-muted/40 rounded-lg p-3"
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Icon size={12} className="text-muted-foreground" />
                        <p className="text-xs text-muted-foreground font-medium">
                          {field.label}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-foreground">
                        {field.value}
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="bg-muted/40 rounded-lg p-3">
                <p className="text-xs text-muted-foreground font-medium mb-1">
                  Emergency Contact
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {selectedTourist.emergencyContact}
                </p>
              </div>
            </div>
            <div className="px-6 pb-5">
              <button
                type="button"
                onClick={() => setSelectedTourist(null)}
                className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* E-FIR Modal */}
      {firAlert && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-primary" />
                <h3 className="font-semibold text-foreground">
                  Generate E-FIR
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFirAlert(null);
                  setFirNumber(null);
                }}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
              >
                <XCircle size={18} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {!firNumber ? (
                <>
                  <div className="bg-muted/40 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Incident Type
                      </span>
                      <span className="font-semibold text-foreground">
                        {firAlert.type}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-semibold text-foreground">
                        {firAlert.location}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Severity</span>
                      <span className={getSeverityClass(firAlert.severity)}>
                        {firAlert.severity}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Time</span>
                      <span className="font-semibold text-foreground">
                        {firAlert.timestamp
                          ? Number.isNaN(Date.parse(firAlert.timestamp))
                            ? firAlert.timestamp
                            : new Date(firAlert.timestamp).toLocaleString()
                          : "—"}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    This will generate an official Electronic First Information
                    Report for this incident.
                  </p>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setFirAlert(null);
                        setFirNumber(null);
                      }}
                      className="flex-1 py-2.5 rounded-lg border border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmFIR}
                      className="flex-1 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                    >
                      Generate FIR
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto">
                    <CheckCircle
                      size={32}
                      className="text-emerald-600 dark:text-emerald-400"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-lg">
                      FIR Generated!
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Your E-FIR has been filed successfully
                    </p>
                  </div>
                  <div className="bg-primary/10 rounded-xl p-4">
                    <p className="text-xs text-muted-foreground mb-1">
                      FIR Number
                    </p>
                    <p className="text-2xl font-bold text-primary font-mono">
                      {firNumber}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFirAlert(null);
                      setFirNumber(null);
                    }}
                    className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
