import {
  AlertTriangle,
  Bell,
  CheckCircle,
  LayoutDashboard,
  Map as MapIcon,
  Phone,
  Shield,
} from "lucide-react";

interface Theme {
  id: string;
  name: string;
  subtitle: string;
  bg: string;
  sidebar: string;
  header: string;
  accentText: string;
  accentSoft: string;
  text: string;
  textMuted: string;
  border: string;
  orb1: string;
  card: string;
}

const themes: Theme[] = [
  {
    id: "ocean-command",
    name: "Ocean Command",
    subtitle: "Deep Navy + Teal Cyan",
    bg: "#050d1a",
    sidebar: "rgba(10,18,40,0.85)",
    header: "rgba(10,18,40,0.75)",
    accentText: "#4dd9e8",
    accentSoft: "oklch(0.68 0.2 195 / 0.18)",
    text: "rgba(240,248,255,0.92)",
    textMuted: "rgba(180,210,230,0.55)",
    border: "oklch(0.68 0.2 195 / 0.18)",
    orb1: "oklch(0.5 0.25 195 / 0.3)",
    card: "rgba(15,28,55,0.7)",
  },
  {
    id: "forest-guardian",
    name: "Forest Guardian",
    subtitle: "Deep Forest + Emerald Green",
    bg: "#061409",
    sidebar: "rgba(6,20,10,0.88)",
    header: "rgba(6,20,10,0.78)",
    accentText: "#4ade80",
    accentSoft: "oklch(0.65 0.22 145 / 0.18)",
    text: "rgba(235,255,240,0.92)",
    textMuted: "rgba(160,220,170,0.55)",
    border: "oklch(0.65 0.22 145 / 0.2)",
    orb1: "oklch(0.45 0.25 145 / 0.3)",
    card: "rgba(8,28,14,0.72)",
  },
  {
    id: "golden-heritage",
    name: "Golden Heritage",
    subtitle: "Rich Dark + Tamil Gold",
    bg: "#150b00",
    sidebar: "rgba(22,12,0,0.88)",
    header: "rgba(22,12,0,0.78)",
    accentText: "#fbbf24",
    accentSoft: "oklch(0.72 0.18 60 / 0.18)",
    text: "rgba(255,248,230,0.92)",
    textMuted: "rgba(220,190,130,0.55)",
    border: "oklch(0.72 0.18 60 / 0.22)",
    orb1: "oklch(0.55 0.22 55 / 0.3)",
    card: "rgba(28,16,0,0.72)",
  },
  {
    id: "crimson-alert",
    name: "Crimson Alert",
    subtitle: "Midnight Dark + Crimson Red",
    bg: "#0f0008",
    sidebar: "rgba(15,0,10,0.88)",
    header: "rgba(15,0,10,0.78)",
    accentText: "#f87171",
    accentSoft: "oklch(0.62 0.26 15 / 0.18)",
    text: "rgba(255,240,240,0.92)",
    textMuted: "rgba(220,160,160,0.55)",
    border: "oklch(0.62 0.26 15 / 0.22)",
    orb1: "oklch(0.45 0.28 15 / 0.3)",
    card: "rgba(22,5,12,0.72)",
  },
  {
    id: "royal-violet",
    name: "Royal Violet",
    subtitle: "Deep Indigo + Purple Glow",
    bg: "#07030f",
    sidebar: "rgba(10,5,22,0.88)",
    header: "rgba(10,5,22,0.78)",
    accentText: "#a78bfa",
    accentSoft: "oklch(0.66 0.24 285 / 0.18)",
    text: "rgba(240,235,255,0.92)",
    textMuted: "rgba(180,160,230,0.55)",
    border: "oklch(0.66 0.24 285 / 0.22)",
    orb1: "oklch(0.45 0.26 285 / 0.3)",
    card: "rgba(14,8,30,0.72)",
  },
];

const statItems = [
  { label: "Tourists", value: "248", colorKey: "accent" as const },
  { label: "Alerts", value: "3", colorKey: "red" as const },
  { label: "Safe", value: "99%", colorKey: "green" as const },
];

const alertRows = [
  { place: "Ooty Lake", status: "Safe", colorKey: "accent" as const },
  { place: "Kodaikanal", status: "Alert", colorKey: "amber" as const },
  { place: "Munnar", status: "Critical", colorKey: "red" as const },
];

const navLinks = [
  { id: "dash", Icon: LayoutDashboard, active: true },
  { id: "map", Icon: MapIcon, active: false },
  { id: "alert", Icon: AlertTriangle, active: false },
  { id: "phone", Icon: Phone, active: false },
];

function resolveColor(
  key: "accent" | "red" | "green" | "amber",
  theme: Theme,
): string {
  if (key === "accent") return theme.accentText;
  if (key === "red") return "#f87171";
  if (key === "amber") return "#fbbf24";
  return "#34d399";
}

function MiniAppMockup({ theme }: { theme: Theme }) {
  return (
    <div
      className="rounded-xl overflow-hidden flex"
      style={{
        background: theme.bg,
        height: 220,
        border: `1px solid ${theme.border}`,
        boxShadow: `0 0 40px ${theme.orb1}`,
      }}
    >
      {/* Mini Sidebar */}
      <div
        className="flex flex-col"
        style={{
          width: 72,
          background: theme.sidebar,
          borderRight: `1px solid ${theme.border}`,
          backdropFilter: "blur(12px)",
          flexShrink: 0,
        }}
      >
        <div
          className="flex items-center justify-center py-3"
          style={{ borderBottom: `1px solid ${theme.border}` }}
        >
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: theme.accentSoft }}
          >
            <Shield size={14} style={{ color: theme.accentText }} />
          </div>
        </div>
        <div className="flex flex-col gap-0.5 px-2 py-2">
          {navLinks.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-center rounded-md py-1.5"
              style={{
                background: item.active ? theme.accentSoft : "transparent",
              }}
            >
              <item.Icon
                size={13}
                style={{
                  color: item.active ? theme.accentText : theme.textMuted,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div
          className="flex items-center justify-between px-3 py-2"
          style={{
            background: theme.header,
            borderBottom: `1px solid ${theme.border}`,
            backdropFilter: "blur(12px)",
          }}
        >
          <div>
            <div style={{ color: theme.text, fontSize: 10, fontWeight: 700 }}>
              SafeTrail Dashboard
            </div>
            <div style={{ color: theme.textMuted, fontSize: 8 }}>
              South India Safety System
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className="flex items-center gap-1 rounded-full px-1.5 py-0.5"
              style={{ background: "rgba(52,211,153,0.15)", fontSize: 7 }}
            >
              <span
                className="w-1 h-1 rounded-full inline-block"
                style={{ background: "#34d399" }}
              />
              <span style={{ color: "#34d399" }}>Live</span>
            </div>
            <Bell size={10} style={{ color: theme.textMuted }} />
          </div>
        </div>

        <div
          className="flex-1 p-2.5 flex flex-col gap-2"
          style={{ background: "transparent" }}
        >
          <div className="grid grid-cols-3 gap-1.5">
            {statItems.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg p-1.5"
                style={{
                  background: theme.card,
                  border: `1px solid ${theme.border}`,
                  backdropFilter: "blur(8px)",
                }}
              >
                <div
                  style={{
                    color: resolveColor(stat.colorKey, theme),
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ color: theme.textMuted, fontSize: 7 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div
            className="rounded-lg p-1.5 flex-1"
            style={{
              background: theme.card,
              border: `1px solid ${theme.border}`,
              backdropFilter: "blur(8px)",
            }}
          >
            <div
              className="font-semibold mb-1"
              style={{ color: theme.text, fontSize: 8 }}
            >
              Recent Alerts
            </div>
            {alertRows.map((row, idx) => (
              <div
                key={row.place}
                className="flex items-center justify-between py-0.5"
                style={{
                  borderBottom: idx < 2 ? `1px solid ${theme.border}` : "none",
                }}
              >
                <span style={{ color: theme.textMuted, fontSize: 7 }}>
                  {row.place}
                </span>
                <span
                  className="rounded-full px-1"
                  style={{
                    background: `${resolveColor(row.colorKey, theme)}22`,
                    color: resolveColor(row.colorKey, theme),
                    fontSize: 6,
                    fontWeight: 600,
                  }}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ThemePreviewProps {
  onSelectTheme: (themeId: string) => void;
  selectedTheme: string;
}

export default function ThemePreview({
  onSelectTheme,
  selectedTheme,
}: ThemePreviewProps) {
  return (
    <div className="page-container">
      <div className="mb-8">
        <h2 className="section-header">Choose Your Color Theme</h2>
        <p className="section-subheader">
          Pick one of the 5 themes below. Each preview shows exactly how your
          app will look.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {themes.map((theme) => {
          const isSelected = selectedTheme === theme.id;
          return (
            <div
              key={theme.id}
              data-ocid={`theme.${theme.id}.card`}
              className="rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer"
              style={{
                border: isSelected
                  ? `2px solid ${theme.accentText}`
                  : "2px solid oklch(0.68 0.2 195 / 0.15)",
                boxShadow: isSelected
                  ? `0 0 24px ${theme.orb1}, 0 8px 32px rgba(0,0,0,0.4)`
                  : "0 4px 20px rgba(0,0,0,0.3)",
                transform: isSelected ? "scale(1.02)" : "scale(1)",
              }}
            >
              <div
                className="p-3"
                style={{ background: "oklch(0.14 0.05 235 / 0.6)" }}
              >
                <MiniAppMockup theme={theme} />
              </div>

              <div
                className="px-4 py-3 flex items-center justify-between"
                style={{
                  background: "oklch(0.12 0.04 235 / 0.8)",
                  borderTop: "1px solid oklch(0.68 0.2 195 / 0.12)",
                }}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ background: theme.accentText }}
                      />
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{
                          background: theme.bg,
                          border: `1px solid ${theme.border}`,
                        }}
                      />
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ background: "#34d399" }}
                      />
                    </div>
                    <span className="text-sm font-bold text-white/90">
                      {theme.name}
                    </span>
                  </div>
                  <p className="text-xs text-white/45 mt-0.5">
                    {theme.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  data-ocid={`theme.${theme.id}.button`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTheme(theme.id);
                  }}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-150"
                  style={{
                    background: isSelected
                      ? theme.accentSoft
                      : "rgba(255,255,255,0.06)",
                    color: isSelected
                      ? theme.accentText
                      : "rgba(255,255,255,0.55)",
                    border: `1px solid ${
                      isSelected
                        ? `${theme.accentText}55`
                        : "rgba(255,255,255,0.1)"
                    }`,
                  }}
                >
                  {isSelected ? (
                    <span className="flex items-center gap-1">
                      <CheckCircle size={11} /> Selected
                    </span>
                  ) : (
                    "Select"
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedTheme && (
        <div
          className="mt-8 rounded-xl px-6 py-4 flex items-center justify-between"
          style={{
            background: "oklch(0.45 0.18 160 / 0.15)",
            border: "1px solid oklch(0.65 0.18 160 / 0.3)",
          }}
        >
          <div>
            <p className="text-sm font-semibold text-emerald-300">
              Theme selected: {themes.find((t) => t.id === selectedTheme)?.name}
            </p>
            <p className="text-xs text-white/50 mt-0.5">
              Tell me which theme you want and I'll apply it to the full app!
            </p>
          </div>
          <CheckCircle size={22} className="text-emerald-400 flex-shrink-0" />
        </div>
      )}
    </div>
  );
}
