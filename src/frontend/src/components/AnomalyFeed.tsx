import {
  AlertTriangle,
  Clock,
  Filter,
  MapPin,
  Pause,
  Play,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { generateAlertEntry } from "../data/mockData";

interface AnomalyEntry {
  id: string;
  type: string;
  location: string;
  severity: "low" | "medium" | "high" | "critical";
  timestamp: string;
  description: string;
  confidence: number;
}

const anomalyTypes = [
  "Crowd Surge Detected",
  "Unusual Movement Pattern",
  "SOS Signal Received",
  "Geo-fence Breach",
  "Night Activity Alert",
  "Suspicious Gathering",
  "Tourist Distress Signal",
  "Unauthorized Zone Entry",
  "Emergency Beacon Triggered",
  "Abnormal Crowd Density",
];

const locations = [
  "Marina Beach, Chennai",
  "Hampi Ruins, Karnataka",
  "Ooty Hills, Tamil Nadu",
  "Madurai Meenakshi Temple",
  "Munnar Tea Gardens",
  "Coorg Coffee Estates",
  "Pondicherry Promenade",
  "Mahabalipuram Shore Temple",
  "Kerala Backwaters",
  "Mysore Palace Grounds",
];

function generateAnomaly(): AnomalyEntry {
  const severities: AnomalyEntry["severity"][] = [
    "low",
    "medium",
    "high",
    "critical",
  ];
  const weights = [0.4, 0.35, 0.18, 0.07];
  const rand = Math.random();
  let cumulative = 0;
  let severity: AnomalyEntry["severity"] = "low";
  for (let i = 0; i < weights.length; i++) {
    cumulative += weights[i];
    if (rand < cumulative) {
      severity = severities[i];
      break;
    }
  }

  return {
    id: `anomaly-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type: anomalyTypes[Math.floor(Math.random() * anomalyTypes.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    severity,
    timestamp: new Date().toISOString(),
    description: `AI detection confidence: ${Math.floor(Math.random() * 30 + 70)}%. Automated response initiated.`,
    confidence: Math.floor(Math.random() * 30 + 70),
  };
}

export default function AnomalyFeed() {
  const [entries, setEntries] = useState<AnomalyEntry[]>(() =>
    Array.from({ length: 12 }, generateAnomaly),
  );
  const [paused, setPaused] = useState(false);
  const [filter, setFilter] = useState<
    "all" | "low" | "medium" | "high" | "critical"
  >("all");
  const [stats, setStats] = useState({ total: 12, critical: 0, high: 0 });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const criticalCount = entries.filter(
      (e) => e.severity === "critical",
    ).length;
    const highCount = entries.filter((e) => e.severity === "high").length;
    setStats({
      total: entries.length,
      critical: criticalCount,
      high: highCount,
    });
  }, [entries]);

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setEntries((prev) => [generateAnomaly(), ...prev.slice(0, 29)]);
      }, 5000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused]);

  const filteredEntries =
    filter === "all" ? entries : entries.filter((e) => e.severity === filter);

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

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case "critical":
        return "border-l-4 border-l-red-500 bg-red-500/5";
      case "high":
        return "border-l-4 border-l-orange-500 bg-orange-500/5";
      case "medium":
        return "border-l-4 border-l-amber-500 bg-amber-500/5";
      default:
        return "border-l-4 border-l-emerald-500 bg-emerald-500/5";
    }
  };

  const filterOptions: Array<{ value: typeof filter; label: string }> = [
    { value: "all", label: "All" },
    { value: "critical", label: "Critical" },
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" },
  ];

  return (
    <div className="page-container space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            AI Anomaly Detection Feed
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Real-time AI-powered anomaly detection across all monitored
            destinations
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
            paused
              ? "bg-primary text-primary-foreground hover:opacity-90"
              : "bg-secondary text-secondary-foreground hover:bg-muted"
          }`}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
          {paused ? "Resume" : "Pause"}
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="stat-label">Total Detected</p>
              <p className="stat-value">{stats.total}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-primary" />
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="stat-label">Critical</p>
              <p className="stat-value text-destructive">{stats.critical}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <AlertTriangle size={20} className="text-destructive" />
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="stat-label">High Priority</p>
              <p className="stat-value text-orange-600 dark:text-orange-400">
                {stats.high}
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
              <Zap size={20} className="text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        {/* Feed Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            {!paused && <div className="live-dot" />}
            <h3 className="font-semibold text-foreground">
              {paused ? "Feed Paused" : "Live Feed"}
            </h3>
            <span className="text-xs text-muted-foreground">
              ({filteredEntries.length} entries)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-muted-foreground" />
            <div className="flex gap-1">
              {filterOptions.map((opt) => (
                <button
                  type="button"
                  key={opt.value}
                  onClick={() => setFilter(opt.value)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    filter === opt.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Feed Entries */}
        <div className="divide-y divide-border/50 max-h-[600px] overflow-y-auto custom-scrollbar">
          {filteredEntries.map((entry, idx) => (
            <div
              key={entry.id}
              className={`px-5 py-3.5 hover:bg-muted/20 transition-colors ${getSeverityBg(entry.severity)} ${idx === 0 && !paused ? "animate-fade-in" : ""}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={getSeverityClass(entry.severity)}>
                      {entry.severity}
                    </span>
                    <span className="text-sm font-semibold text-foreground truncate">
                      {entry.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin size={10} /> {entry.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} />{" "}
                      {new Date(entry.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    {entry.description}
                  </p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <div className="text-xs font-bold text-foreground">
                    {entry.confidence}%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    confidence
                  </div>
                  <div className="w-12 h-1 bg-muted rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${entry.confidence}%`,
                        backgroundColor:
                          entry.confidence >= 90
                            ? "#10b981"
                            : entry.confidence >= 75
                              ? "#f59e0b"
                              : "#ef4444",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
