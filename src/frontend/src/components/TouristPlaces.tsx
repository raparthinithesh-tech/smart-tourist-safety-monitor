import {
  AlertTriangle,
  Clock,
  DollarSign,
  Filter,
  MapPin,
  Phone,
  Search,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  DESTINATIONS,
  type Destination,
  getTodayHours,
  isDestinationOpen,
} from "../data/mockData";

function DestinationImage({ dest }: { dest: Destination }) {
  const [error, setError] = useState(false);

  if (!dest.image || error) {
    return (
      <div className="w-full h-40 bg-gradient-to-br from-primary/20 to-accent/20 flex flex-col items-center justify-center gap-2 rounded-t-lg">
        <MapPin className="w-10 h-10 text-primary/50" />
        <span className="text-xs text-muted-foreground">{dest.name}</span>
      </div>
    );
  }

  return (
    <div className="w-full h-40 overflow-hidden rounded-t-lg">
      <img
        src={dest.image}
        alt={dest.name}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        onError={() => setError(true)}
      />
    </div>
  );
}

const STATUS_COLORS: Record<Destination["status"], string> = {
  open: "bg-green-500/20 text-green-400 border-green-500/30",
  crowded: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  closed: "bg-red-500/20 text-red-400 border-red-500/30",
  restricted: "bg-orange-500/20 text-orange-400 border-orange-500/30",
};

const TYPE_LABELS: Record<Destination["type"], string> = {
  beach: "🏖️ Beach",
  temple: "🛕 Temple",
  hill: "⛰️ Hill Station",
  heritage: "🏛️ Heritage",
  backwater: "🚤 Backwater",
  wildlife: "🌿 Wildlife",
  city: "🏙️ City",
};

export default function TouristPlaces() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<Destination["type"] | "all">(
    "all",
  );
  const [filterStatus, setFilterStatus] = useState<
    Destination["status"] | "all"
  >("all");

  const filtered = DESTINATIONS.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.state.toLowerCase().includes(search.toLowerCase()) ||
      (d.description?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchType = filterType === "all" || d.type === filterType;
    const matchStatus = filterStatus === "all" || d.status === filterStatus;
    return matchSearch && matchType && matchStatus;
  });

  const types: Array<Destination["type"] | "all"> = [
    "all",
    "beach",
    "temple",
    "hill",
    "heritage",
    "backwater",
    "wildlife",
    "city",
  ];
  const statuses: Array<Destination["status"] | "all"> = [
    "all",
    "open",
    "crowded",
    "closed",
    "restricted",
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Tourist Destinations
        </h1>
        <p className="text-muted-foreground mt-1">
          Explore South India's most iconic places — real-time status and safety
          info
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search destinations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-muted/30 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select
            value={filterType}
            onChange={(e) =>
              setFilterType(e.target.value as Destination["type"] | "all")
            }
            className="bg-muted/30 border border-border rounded-lg text-sm text-foreground px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t === "all"
                  ? "All Types"
                  : TYPE_LABELS[t as Destination["type"]]}
              </option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(e.target.value as Destination["status"] | "all")
            }
            className="bg-muted/30 border border-border rounded-lg text-sm text-foreground px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s === "all"
                  ? "All Status"
                  : s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Count */}
      <p className="text-sm text-muted-foreground">
        {filtered.length} destination{filtered.length !== 1 ? "s" : ""} found
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((dest) => (
          <DestinationCard key={dest.id} dest={dest} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-lg font-medium">No destinations found</p>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}

function DestinationCard({ dest }: { dest: Destination }) {
  const [expanded, setExpanded] = useState(false);
  const todayHours = getTodayHours(dest);
  const isOpen = isDestinationOpen(dest);

  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-200 flex flex-col">
      <DestinationImage dest={dest} />

      <div className="p-4 flex flex-col flex-1 gap-3">
        {/* Title & type */}
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-foreground text-sm leading-tight">
              {dest.name}
            </h3>
            {dest.activeAlerts > 0 && (
              <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            )}
          </div>
          <div className="flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{dest.state}</span>
          </div>
          <span className="text-xs text-muted-foreground">
            {TYPE_LABELS[dest.type]}
          </span>
        </div>

        {/* Status & rating */}
        <div className="flex items-center justify-between">
          <span
            className={`text-xs px-2 py-0.5 rounded-full border font-medium ${STATUS_COLORS[dest.status]}`}
          >
            {dest.status.toUpperCase()}
          </span>
          {dest.rating && (
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-xs text-foreground font-medium">
                {dest.rating}
              </span>
            </div>
          )}
        </div>

        {/* Tourist count */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Users className="w-3 h-3" />
          <span>{dest.touristCount.toLocaleString()} tourists today</span>
        </div>

        {/* Hours */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span className={isOpen ? "text-green-400" : "text-red-400"}>
            {todayHours}
          </span>
        </div>

        {/* Entry fee */}
        {dest.entryFee !== undefined && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <DollarSign className="w-3 h-3" />
            <span>
              {dest.entryFee === 0
                ? "Free Entry"
                : `₹${dest.entryFee} entry fee`}
            </span>
          </div>
        )}

        {/* Expand toggle */}
        {dest.description && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-xs text-primary hover:underline text-left mt-auto"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}

        {expanded && (
          <div className="space-y-2 text-xs text-muted-foreground border-t border-border pt-2">
            {dest.description && <p>{dest.description}</p>}
            {dest.emergencyContact && (
              <div className="flex items-center gap-1">
                <Phone className="w-3 h-3" />
                <span>{dest.emergencyContact}</span>
              </div>
            )}
            {dest.nearestPoliceStation && (
              <div className="text-xs text-muted-foreground">
                🚔 {dest.nearestPoliceStation}
              </div>
            )}
            {dest.activeAlerts > 0 && (
              <div className="text-red-400 font-medium">
                ⚠️ {dest.activeAlerts} active alert
                {dest.activeAlerts > 1 ? "s" : ""}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
