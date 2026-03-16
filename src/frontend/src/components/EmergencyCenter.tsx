import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Copy,
  Hospital,
  MapPin,
  Navigation,
  Phone,
  Shield,
  Siren,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const EMERGENCY_CONTACTS = [
  {
    name: "Police Emergency",
    number: "100",
    icon: Shield,
    color: "bg-primary/10 text-primary",
  },
  {
    name: "Ambulance",
    number: "108",
    icon: Hospital,
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    name: "Fire Brigade",
    number: "101",
    icon: AlertTriangle,
    color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
  {
    name: "Tourist Helpline",
    number: "1800-425-4747",
    icon: Navigation,
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    name: "Women Helpline",
    number: "181",
    icon: Phone,
    color: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  },
  {
    name: "Disaster Mgmt",
    number: "1077",
    icon: Siren,
    color: "bg-destructive/10 text-destructive",
  },
];

const NEAREST_HELP = [
  {
    type: "Police Station",
    name: "Marina Beach Police Station",
    distance: "0.8 km",
    eta: "3 min",
  },
  {
    type: "Hospital",
    name: "Government General Hospital",
    distance: "1.2 km",
    eta: "5 min",
  },
  {
    type: "Tourist Help",
    name: "Tourism Information Center",
    distance: "0.5 km",
    eta: "2 min",
  },
];

export default function EmergencyCenter() {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [sosConfirmed, setSosConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentLocation] = useState("Marina Beach, Chennai, Tamil Nadu");
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (sosActive && !sosConfirmed) {
      setCountdown(5);
      countdownRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownRef.current!);
            setSosConfirmed(true);
            setSosActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [sosActive, sosConfirmed]);

  const handleSOS = () => {
    if (!sosActive && !sosConfirmed) {
      setSosActive(true);
    }
  };

  const handleCancelSOS = () => {
    setSosActive(false);
    if (countdownRef.current) clearInterval(countdownRef.current);
    setCountdown(5);
  };

  const handleReset = () => {
    setSosConfirmed(false);
    setSosActive(false);
    setCountdown(5);
  };

  const handleCopyLocation = () => {
    navigator.clipboard.writeText(currentLocation).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="page-container space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Emergency Center</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Immediate assistance and emergency response for tourists
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SOS Panel */}
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Siren size={16} className="text-destructive" />
              Emergency SOS
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Press and hold to send emergency alert to nearest authorities
            </p>
          </div>
          <div className="p-6 flex flex-col items-center gap-6">
            {/* SOS Button */}
            {!sosConfirmed ? (
              <div className="relative flex items-center justify-center">
                {sosActive && (
                  <div
                    className="absolute inset-0 rounded-full bg-destructive/20 animate-ping"
                    style={{ width: "160px", height: "160px" }}
                  />
                )}
                <button
                  type="button"
                  onClick={sosActive ? handleCancelSOS : handleSOS}
                  className={`relative w-36 h-36 rounded-full font-bold text-lg transition-all duration-200 shadow-lg ${
                    sosActive
                      ? "bg-destructive text-destructive-foreground scale-105 animate-pulse-ring"
                      : "bg-destructive/90 text-destructive-foreground hover:bg-destructive hover:scale-105 active:scale-95"
                  }`}
                >
                  {sosActive ? (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-4xl font-black">{countdown}</span>
                      <span className="text-xs font-medium opacity-80">
                        Tap to cancel
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1">
                      <AlertTriangle size={28} />
                      <span className="text-base font-black">SOS</span>
                    </div>
                  )}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle
                    size={40}
                    className="text-emerald-600 dark:text-emerald-400"
                  />
                </div>
                <div className="text-center">
                  <h4 className="font-bold text-foreground text-lg">
                    SOS Alert Sent!
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Emergency services have been notified. Help is on the way.
                  </p>
                </div>
                <div className="w-full space-y-2">
                  {NEAREST_HELP.map((help) => (
                    <div
                      key={help.type}
                      className="flex items-center justify-between bg-muted/40 rounded-lg px-4 py-2.5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-foreground">
                          {help.type}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {help.name}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-primary">
                          {help.eta}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {help.distance}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors"
                >
                  Reset
                </button>
              </div>
            )}

            {/* Location Share */}
            <div className="w-full bg-muted/40 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    Your Location
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyLocation}
                  className="flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                >
                  {copied ? <CheckCircle size={12} /> : <Copy size={12} />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <p className="text-sm text-muted-foreground">{currentLocation}</p>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Phone size={16} className="text-primary" />
              Emergency Contacts
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Tap to call emergency services
            </p>
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EMERGENCY_CONTACTS.map((contact) => {
              const Icon = contact.icon;
              return (
                <a
                  key={contact.name}
                  href={`tel:${contact.number}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl border border-border hover:border-primary/30 hover:bg-muted/30 transition-all duration-150 group"
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${contact.color}`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {contact.name}
                    </p>
                    <p className="text-lg font-black text-primary group-hover:underline">
                      {contact.number}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Nearest Help */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Navigation size={16} className="text-primary" />
            Nearest Help Centers
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Based on your current location: {currentLocation}
          </p>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {NEAREST_HELP.map((help) => (
            <div
              key={help.type}
              className="bg-muted/40 rounded-xl p-4 border border-border/50"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  {help.type}
                </span>
                <span className="text-xs font-bold text-primary">
                  {help.eta}
                </span>
              </div>
              <p className="text-sm font-semibold text-foreground">
                {help.name}
              </p>
              <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                <MapPin size={11} />
                {help.distance} away
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Tips */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Shield size={16} className="text-primary" />
            Safety Guidelines
          </h3>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            "Always carry a copy of your passport and visa documents.",
            "Share your itinerary with family or friends before traveling.",
            "Keep emergency contact numbers saved on your phone.",
            "Avoid isolated areas, especially after dark.",
            "Use registered taxis and transportation services only.",
            "Stay hydrated and carry basic first aid supplies.",
          ].map((tip, idx) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: static tip list
              key={idx}
              className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
            >
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-primary">
                  {idx + 1}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {tip}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
