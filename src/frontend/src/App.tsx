import {
  AlertTriangle,
  BarChart3,
  Bell,
  ChevronRight,
  Heart,
  Landmark,
  LayoutDashboard,
  Map as MapIcon,
  Menu,
  Moon,
  Palette,
  Phone,
  Shield,
  Sun,
  UserPlus,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import AdminPanel from "./components/AdminPanel";
import Analytics from "./components/Analytics";
import AnomalyFeed from "./components/AnomalyFeed";
import Dashboard from "./components/Dashboard";
import EmergencyCenter from "./components/EmergencyCenter";
import LiveMap from "./components/LiveMap";
import RegisterTourist from "./components/RegisterTourist";
import ThemePreview from "./components/ThemePreview";
import TouristPlaces from "./components/TouristPlaces";

type Page =
  | "dashboard"
  | "map"
  | "analytics"
  | "anomaly"
  | "admin"
  | "emergency"
  | "register"
  | "places"
  | "themes";

const navItems = [
  { id: "dashboard" as Page, label: "Dashboard", icon: LayoutDashboard },
  { id: "map" as Page, label: "Live Map", icon: MapIcon },
  { id: "analytics" as Page, label: "Analytics", icon: BarChart3 },
  { id: "anomaly" as Page, label: "Anomaly Feed", icon: AlertTriangle },
  { id: "admin" as Page, label: "Admin Panel", icon: Shield },
  { id: "emergency" as Page, label: "Emergency", icon: Phone },
  { id: "register" as Page, label: "Register Tourist", icon: UserPlus },
  { id: "places" as Page, label: "Tourist Places", icon: Landmark },
  { id: "themes" as Page, label: "Color Themes", icon: Palette },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("themes");
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard onNavigate={setCurrentPage} />;
      case "map":
        return <LiveMap />;
      case "analytics":
        return <Analytics />;
      case "anomaly":
        return <AnomalyFeed />;
      case "admin":
        return <AdminPanel />;
      case "emergency":
        return <EmergencyCenter />;
      case "register":
        return <RegisterTourist />;
      case "places":
        return <TouristPlaces />;
      case "themes":
        return (
          <ThemePreview
            onSelectTheme={setSelectedTheme}
            selectedTheme={selectedTheme}
          />
        );
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  const currentNav = navItems.find((n) => n.id === currentPage);

  return (
    <div className="aurora-bg flex h-screen overflow-hidden">
      {/* Aurora animated layers */}
      <div className="orb-1" aria-hidden="true" />
      <div className="orb-2" aria-hidden="true" />
      <div className="orb-3" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />
      <div className="particles" aria-hidden="true">
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
        <span className="particle" />
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          glass-sidebar
          fixed lg:static inset-y-0 left-0 z-30 w-64 flex flex-col
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo / Brand */}
        <div
          className="flex items-center gap-3 px-5 py-5 border-b"
          style={{ borderColor: "oklch(0.68 0.2 195 / 0.15)" }}
        >
          <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0 shadow-md">
            <img
              src="/assets/generated/shield-logo.dim_128x128.png"
              alt="SafeTrail"
              className="w-full h-full object-cover"
              onError={(e) => {
                const t = e.currentTarget;
                t.style.display = "none";
                t.parentElement!.innerHTML =
                  '<div style="width:36px;height:36px;border-radius:8px;background:oklch(0.68 0.2 195);display:flex;align-items:center;justify-content:center"><span style="color:#050d1a;font-weight:700;font-size:13px">ST</span></div>';
              }}
            />
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight text-white/90">
              SafeTrail
            </h1>
            <p className="text-xs text-white/45">South India Tourism</p>
          </div>
          <button
            type="button"
            className="ml-auto lg:hidden p-1 rounded text-white/60 hover:text-white/90"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Hero Banner */}
        <div className="mx-3 mt-3 rounded-lg overflow-hidden h-16 flex-shrink-0">
          <img
            src="/assets/generated/hero-banner.dim_1200x300.png"
            alt="South India"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto custom-scrollbar">
          <p className="text-xs font-semibold uppercase tracking-widest px-3 mb-3 text-white/30">
            Navigation
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                type="button"
                key={item.id}
                data-ocid={`nav.${item.id}.link`}
                onClick={() => {
                  setCurrentPage(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer text-left ${
                  isActive ? "nav-item active" : "nav-item"
                }`}
              >
                <Icon size={17} className="flex-shrink-0" />
                <span>{item.label}</span>
                {isActive && (
                  <ChevronRight size={14} className="ml-auto opacity-70" />
                )}
                {item.id === "themes" && (
                  <span
                    className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded-full"
                    style={{
                      background: "oklch(0.68 0.2 195 / 0.25)",
                      color: "oklch(0.82 0.18 195)",
                      fontSize: 9,
                    }}
                  >
                    NEW
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div
          className="px-4 py-4 border-t"
          style={{ borderColor: "oklch(0.68 0.2 195 / 0.15)" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="live-dot" />
              <span className="text-xs font-medium text-white/55">
                System Live
              </span>
            </div>
            <button
              type="button"
              data-ocid="app.toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg transition-colors duration-150 hover:bg-white/10"
              style={{ color: "oklch(0.82 0.12 195)" }}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="glass-header flex-shrink-0 px-4 py-3 flex items-center gap-3">
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} className="text-white/70" />
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              {currentNav && (
                <currentNav.icon
                  size={18}
                  className="text-primary flex-shrink-0"
                />
              )}
              <h2 className="text-base font-semibold text-white/90 truncate">
                {currentNav?.label ?? "SafeTrail"}
              </h2>
            </div>
            <p className="text-xs text-white/40 hidden sm:block">
              South India Tourist Safety &amp; Monitoring System
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: "oklch(0.45 0.18 160 / 0.25)",
                color: "oklch(0.80 0.18 160)",
                border: "1px solid oklch(0.65 0.18 160 / 0.3)",
              }}
            >
              <div className="live-dot" />
              Live
            </div>
            <button
              type="button"
              className="relative p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Bell size={18} className="text-white/50" />
              <span
                className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
                style={{ background: "oklch(0.55 0.22 25)" }}
              />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto glass-main custom-scrollbar">
          <div className="animate-fade-in">{renderPage()}</div>
        </main>

        {/* Footer */}
        <footer className="glass-footer flex-shrink-0 px-4 py-2.5 flex items-center justify-between text-xs text-white/40">
          <span>
            &copy; {new Date().getFullYear()} SafeTrail &mdash; South India
            Tourism Safety
          </span>
          <span className="flex items-center gap-1">
            Built with{" "}
            <Heart
              size={11}
              className="mx-0.5"
              style={{
                color: "oklch(0.55 0.22 25)",
                fill: "oklch(0.55 0.22 25)",
              }}
            />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || "safetrail-app")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium"
              style={{ color: "oklch(0.72 0.18 195)" }}
            >
              caffeine.ai
            </a>
          </span>
        </footer>

        {/* Mobile Bottom Nav */}
        <nav
          className="lg:hidden flex-shrink-0 flex"
          style={{
            background: "oklch(0.08 0.05 240 / 0.85)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid oklch(0.68 0.2 195 / 0.12)",
          }}
        >
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                type="button"
                key={item.id}
                data-ocid={`mobile.nav.${item.id}.link`}
                onClick={() => setCurrentPage(item.id)}
                className={`flex-1 flex flex-col items-center gap-0.5 py-2 px-1 text-xs transition-colors ${
                  isActive ? "font-semibold" : "hover:text-white/80"
                }`}
                style={{
                  color: isActive
                    ? "oklch(0.75 0.2 195)"
                    : "oklch(0.55 0.04 220)",
                }}
              >
                <Icon size={18} />
                <span
                  className="truncate w-full text-center leading-tight"
                  style={{ fontSize: "10px" }}
                >
                  {item.label.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
