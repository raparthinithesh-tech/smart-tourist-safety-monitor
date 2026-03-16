import {
  AlertTriangle,
  Clock,
  DollarSign,
  Eye,
  EyeOff,
  MapPin,
  Navigation,
  Phone,
  Shield,
  Star,
  Users,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { DESTINATIONS, type Destination, TOURISTS } from "../data/mockData";

// Tile map utilities for Web Mercator projection
function _lon2tile(lon: number, zoom: number) {
  return Math.floor(((lon + 180) / 360) * 2 ** zoom);
}
function _lat2tile(lat: number, zoom: number) {
  return Math.floor(
    ((1 -
      Math.log(
        Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180),
      ) /
        Math.PI) /
      2) *
      2 ** zoom,
  );
}
function _tile2lon(x: number, zoom: number) {
  return (x / 2 ** zoom) * 360 - 180;
}
function _tile2lat(y: number, zoom: number) {
  const n = Math.PI - (2 * Math.PI * y) / 2 ** zoom;
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}
function latLonToPixel(
  lat: number,
  lon: number,
  centerLat: number,
  centerLon: number,
  zoom: number,
  width: number,
  height: number,
) {
  const scale = 2 ** zoom;
  const worldSize = 256 * scale;
  function lonToX(l: number) {
    return ((l + 180) / 360) * worldSize;
  }
  function latToY(l: number) {
    const sinLat = Math.sin((l * Math.PI) / 180);
    return (
      (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * worldSize
    );
  }
  const cx = lonToX(centerLon);
  const cy = latToY(centerLat);
  const px = lonToX(lon) - cx + width / 2;
  const py = latToY(lat) - cy + height / 2;
  return { x: px, y: py };
}

interface TileMapProps {
  centerLat: number;
  centerLon: number;
  zoom: number;
  width: number;
  height: number;
  children?: React.ReactNode;
}

function TileMap({
  centerLat,
  centerLon,
  zoom,
  width,
  height,
  children,
}: TileMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tileCache = useRef<Map<string, HTMLImageElement>>(new Map());

  const drawTiles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#1a2a3a";
    ctx.fillRect(0, 0, width, height);

    const tileSize = 256;
    const scale = 2 ** zoom;
    const _worldSize = tileSize * scale;

    function lonToTileX(lon: number) {
      return ((lon + 180) / 360) * scale;
    }
    function latToTileY(lat: number) {
      const sinLat = Math.sin((lat * Math.PI) / 180);
      return (
        ((1 - Math.log((1 + sinLat) / (1 - sinLat)) / (2 * Math.PI)) / 2) *
        scale
      );
    }

    const centerTileX = lonToTileX(centerLon);
    const centerTileY = latToTileY(centerLat);

    const offsetX = width / 2 - centerTileX * tileSize;
    const offsetY = height / 2 - centerTileY * tileSize;

    const startTileX = Math.floor(centerTileX - width / (2 * tileSize)) - 1;
    const endTileX = Math.ceil(centerTileX + width / (2 * tileSize)) + 1;
    const startTileY = Math.floor(centerTileY - height / (2 * tileSize)) - 1;
    const endTileY = Math.ceil(centerTileY + height / (2 * tileSize)) + 1;

    for (let tx = startTileX; tx <= endTileX; tx++) {
      for (let ty = startTileY; ty <= endTileY; ty++) {
        const tileX = ((tx % scale) + scale) % scale;
        const tileY = ty;
        if (tileY < 0 || tileY >= scale) continue;

        const key = `${zoom}/${tileX}/${tileY}`;
        const drawX = tx * tileSize + offsetX;
        const drawY = ty * tileSize + offsetY;

        if (tileCache.current.has(key)) {
          const img = tileCache.current.get(key)!;
          if (img.complete && img.naturalWidth > 0) {
            ctx.drawImage(img, drawX, drawY, tileSize, tileSize);
          }
        } else {
          const img = new Image();
          img.crossOrigin = "anonymous";
          // Esri World Imagery - free satellite tiles, no API key needed
          img.src = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${zoom}/${tileY}/${tileX}`;
          tileCache.current.set(key, img);
          img.onload = () => drawTiles();
          img.onerror = () => {
            // fallback: draw dark tile
            ctx.fillStyle = "#1a2a3a";
            ctx.fillRect(drawX, drawY, tileSize, tileSize);
          };
        }
      }
    }
  }, [centerLat, centerLon, zoom, width, height]);

  useEffect(() => {
    drawTiles();
  }, [drawTiles]);

  return (
    <div style={{ position: "relative", width, height, overflow: "hidden" }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          pointerEvents: "none",
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Heatmap overlay points
const HEATMAP_POINTS = [
  { lat: 13.0827, lon: 80.2707, intensity: 0.9 }, // Chennai
  { lat: 9.9252, lon: 78.1198, intensity: 0.85 }, // Madurai
  { lat: 11.4102, lon: 76.695, intensity: 0.7 }, // Ooty
  { lat: 15.335, lon: 76.46, intensity: 0.75 }, // Hampi
  { lat: 10.0889, lon: 77.0595, intensity: 0.8 }, // Munnar
  { lat: 12.6269, lon: 80.1927, intensity: 0.65 }, // Mahabalipuram
  { lat: 11.8745, lon: 75.3704, intensity: 0.6 }, // Wayanad
  { lat: 9.2648, lon: 76.787, intensity: 0.7 }, // Alleppey
  { lat: 11.9416, lon: 79.8083, intensity: 0.55 }, // Pondicherry
  { lat: 12.3375, lon: 75.8069, intensity: 0.65 }, // Coorg
];

const POLICE_STATIONS = [
  { lat: 13.06, lon: 80.25, name: "Chennai Central PS" },
  { lat: 9.91, lon: 78.1, name: "Madurai East PS" },
  { lat: 11.4, lon: 76.7, name: "Ooty PS" },
  { lat: 15.32, lon: 76.45, name: "Hampi PS" },
  { lat: 10.07, lon: 77.04, name: "Munnar PS" },
];

const HOSPITALS = [
  { lat: 13.07, lon: 80.26, name: "Chennai General Hospital" },
  { lat: 9.92, lon: 78.11, name: "Madurai Medical College" },
  { lat: 11.41, lon: 76.69, name: "Ooty Government Hospital" },
  { lat: 10.08, lon: 77.05, name: "Munnar Hospital" },
];

const GEO_FENCES = [
  {
    lat: 13.0827,
    lon: 80.2707,
    radius: 30,
    name: "Chennai Zone",
    color: "#f59e0b",
  },
  {
    lat: 9.9252,
    lon: 78.1198,
    radius: 25,
    name: "Madurai Zone",
    color: "#3b82f6",
  },
  {
    lat: 11.4102,
    lon: 76.695,
    radius: 20,
    name: "Ooty Zone",
    color: "#10b981",
  },
];

export default function LiveMap() {
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showPolice, setShowPolice] = useState(true);
  const [showHospitals, setShowHospitals] = useState(false);
  const [showGeoFences, setShowGeoFences] = useState(true);
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [hoveredDest, setHoveredDest] = useState<string | null>(null);
  const [touristPositions, setTouristPositions] = useState<
    Record<string, { lat: number; lon: number }>
  >({});
  const containerRef = useRef<HTMLDivElement>(null);
  const [mapSize, setMapSize] = useState({ width: 800, height: 600 });

  // South India center
  const CENTER_LAT = 11.5;
  const CENTER_LON = 78.5;
  const ZOOM = 6;

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMapSize({ width: rect.width || 800, height: rect.height || 600 });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Simulate tourist movement
  useEffect(() => {
    const init: Record<string, { lat: number; lon: number }> = {};
    for (const t of TOURISTS) {
      const dest = DESTINATIONS.find((d) => d.id === t.currentLocation);
      if (dest) {
        init[t.id] = {
          lat: dest.lat + (Math.random() - 0.5) * 0.05,
          lon: dest.lon + (Math.random() - 0.5) * 0.05,
        };
      }
    }
    setTouristPositions(init);

    const interval = setInterval(() => {
      setTouristPositions((prev) => {
        const next = { ...prev };
        for (const id of Object.keys(next)) {
          next[id] = {
            lat: next[id].lat + (Math.random() - 0.5) * 0.002,
            lon: next[id].lon + (Math.random() - 0.5) * 0.002,
          };
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getPixel = (lat: number, lon: number) =>
    latLonToPixel(
      lat,
      lon,
      CENTER_LAT,
      CENTER_LON,
      ZOOM,
      mapSize.width,
      mapSize.height,
    );

  const destTouristCount = (destId: string) =>
    TOURISTS.filter((t) => t.currentLocation === destId).length;

  return (
    <div className="flex flex-col h-full bg-map-bg">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
        <div className="flex items-center gap-2">
          <Navigation className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-foreground">
            Live Satellite Map — South India
          </h2>
          <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
            LIVE
          </span>
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          <LayerToggle
            active={showHeatmap}
            onClick={() => setShowHeatmap((v) => !v)}
            color="text-orange-400"
            label="Heatmap"
          />
          <LayerToggle
            active={showPolice}
            onClick={() => setShowPolice((v) => !v)}
            color="text-blue-400"
            label="Police"
          />
          <LayerToggle
            active={showHospitals}
            onClick={() => setShowHospitals((v) => !v)}
            color="text-green-400"
            label="Hospitals"
          />
          <LayerToggle
            active={showGeoFences}
            onClick={() => setShowGeoFences((v) => !v)}
            color="text-yellow-400"
            label="Geo-Fences"
          />
        </div>
      </div>

      {/* Map + Panel */}
      <div className="flex flex-1 overflow-hidden">
        {/* Map */}
        <div ref={containerRef} className="flex-1 relative overflow-hidden">
          {mapSize.width > 0 && (
            <TileMap
              centerLat={CENTER_LAT}
              centerLon={CENTER_LON}
              zoom={ZOOM}
              width={mapSize.width}
              height={mapSize.height}
            >
              {/* SVG overlay for all markers and layers */}
              <svg
                aria-hidden="true"
                width={mapSize.width}
                height={mapSize.height}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  pointerEvents: "none",
                }}
              >
                <defs>
                  <filter id="glow-blue">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="glow-orange">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <radialGradient id="heatGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ff4500" stopOpacity="0.7" />
                    <stop offset="60%" stopColor="#ff8c00" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#ff4500" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Heatmap */}
                {showHeatmap &&
                  HEATMAP_POINTS.map((pt, i) => {
                    const { x, y } = getPixel(pt.lat, pt.lon);
                    const r = 40 * pt.intensity;
                    return (
                      // biome-ignore lint/suspicious/noArrayIndexKey: static SVG data
                      <g key={i}>
                        <circle
                          cx={x}
                          cy={y}
                          r={r}
                          fill="url(#heatGrad)"
                          opacity={pt.intensity * 0.6}
                        />
                        <circle
                          cx={x}
                          cy={y}
                          r={r * 0.4}
                          fill="#ff4500"
                          opacity={pt.intensity * 0.4}
                        />
                      </g>
                    );
                  })}

                {/* Geo-fences */}
                {showGeoFences &&
                  GEO_FENCES.map((gf, i) => {
                    const { x, y } = getPixel(gf.lat, gf.lon);
                    return (
                      <circle
                        // biome-ignore lint/suspicious/noArrayIndexKey: static SVG data
                        key={i}
                        cx={x}
                        cy={y}
                        r={gf.radius}
                        fill="none"
                        stroke={gf.color}
                        strokeWidth={2}
                        strokeDasharray="6 3"
                        opacity={0.8}
                      />
                    );
                  })}

                {/* Police stations */}
                {showPolice &&
                  POLICE_STATIONS.map((ps) => {
                    const { x, y } = getPixel(ps.lat, ps.lon);
                    return (
                      <g key={ps.name} filter="url(#glow-blue)">
                        <circle
                          cx={x}
                          cy={y}
                          r={8}
                          fill="#3b82f6"
                          opacity={0.9}
                        />
                        <text
                          x={x}
                          y={y + 4}
                          textAnchor="middle"
                          fontSize={9}
                          fill="white"
                          fontWeight="bold"
                        >
                          P
                        </text>
                      </g>
                    );
                  })}

                {/* Hospitals */}
                {showHospitals &&
                  HOSPITALS.map((h, i) => {
                    const { x, y } = getPixel(h.lat, h.lon);
                    return (
                      // biome-ignore lint/suspicious/noArrayIndexKey: static SVG data
                      <g key={i}>
                        <circle
                          cx={x}
                          cy={y}
                          r={8}
                          fill="#10b981"
                          opacity={0.9}
                        />
                        <text
                          x={x}
                          y={y + 4}
                          textAnchor="middle"
                          fontSize={9}
                          fill="white"
                          fontWeight="bold"
                        >
                          H
                        </text>
                      </g>
                    );
                  })}

                {/* Tourist dots */}
                {Object.entries(touristPositions).map(([id, pos]) => {
                  const { x, y } = getPixel(pos.lat, pos.lon);
                  return (
                    <circle
                      key={id}
                      cx={x}
                      cy={y}
                      r={3}
                      fill="#facc15"
                      opacity={0.85}
                    />
                  );
                })}

                {/* Destination markers */}
                {DESTINATIONS.map((dest) => {
                  const { x, y } = getPixel(dest.lat, dest.lon);
                  const isHovered = hoveredDest === dest.id;
                  const isSelected = selectedDest?.id === dest.id;
                  const count = destTouristCount(dest.id);
                  return (
                    <g key={dest.id}>
                      {isHovered && (
                        <circle
                          cx={x}
                          cy={y}
                          r={22}
                          fill="none"
                          stroke="#60a5fa"
                          strokeWidth={2}
                          opacity={0.7}
                        >
                          <animate
                            attributeName="r"
                            values="18;26;18"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.7;0.2;0.7"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      {isSelected && (
                        <circle
                          cx={x}
                          cy={y}
                          r={24}
                          fill="none"
                          stroke="#f97316"
                          strokeWidth={3}
                          opacity={0.9}
                          filter="url(#glow-orange)"
                        />
                      )}
                      <circle
                        cx={x}
                        cy={y}
                        r={14}
                        fill={
                          isSelected
                            ? "#f97316"
                            : isHovered
                              ? "#3b82f6"
                              : "#e11d48"
                        }
                        stroke="white"
                        strokeWidth={2}
                        opacity={0.95}
                      />
                      <text
                        x={x}
                        y={y + 4}
                        textAnchor="middle"
                        fontSize={9}
                        fill="white"
                        fontWeight="bold"
                      >
                        {count}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Clickable destination hit areas */}
              {DESTINATIONS.map((dest) => {
                const { x, y } = getPixel(dest.lat, dest.lon);
                return (
                  <button
                    type="button"
                    key={dest.id}
                    style={{
                      position: "absolute",
                      left: x - 18,
                      top: y - 18,
                      width: 36,
                      height: 36,
                      cursor: "pointer",
                      pointerEvents: "auto",
                      zIndex: 10,
                      background: "none",
                      border: "none",
                      padding: 0,
                    }}
                    onClick={() => setSelectedDest(dest)}
                    onMouseEnter={() => setHoveredDest(dest.id)}
                    onMouseLeave={() => setHoveredDest(null)}
                  >
                    {/* Tooltip */}
                    {hoveredDest === dest.id && (
                      <div
                        style={{
                          position: "absolute",
                          bottom: "110%",
                          left: "50%",
                          transform: "translateX(-50%)",
                          whiteSpace: "nowrap",
                          pointerEvents: "none",
                        }}
                        className="bg-card border border-border text-foreground text-xs px-2 py-1 rounded shadow-lg z-20"
                      >
                        {dest.name}
                      </div>
                    )}
                  </button>
                );
              })}

              {/* Map attribution */}
              <div
                style={{
                  position: "absolute",
                  bottom: 4,
                  right: 8,
                  pointerEvents: "auto",
                  zIndex: 20,
                }}
                className="text-xs text-white/60 bg-black/40 px-1 rounded"
              >
                © Esri, Maxar, Earthstar Geographics
              </div>
            </TileMap>
          )}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-card/90 border border-border rounded-lg p-3 text-xs space-y-1 z-20">
            <div className="font-semibold text-foreground mb-1">Legend</div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />{" "}
              Destination
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block" />{" "}
              Tourist
            </div>
            {showPolice && (
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500 inline-block" />{" "}
                Police
              </div>
            )}
            {showHospitals && (
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />{" "}
                Hospital
              </div>
            )}
            {showHeatmap && (
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-orange-500 inline-block" />{" "}
                Crowd Density
              </div>
            )}
          </div>
        </div>

        {/* Side panel */}
        {selectedDest && (
          <DestinationPanel
            dest={selectedDest}
            onClose={() => setSelectedDest(null)}
            touristCount={destTouristCount(selectedDest.id)}
          />
        )}
      </div>
    </div>
  );
}

function LayerToggle({
  active,
  onClick,
  color,
  label,
}: { active: boolean; onClick: () => void; color: string; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1 px-2 py-1 rounded text-xs border transition-colors ${
        active
          ? "bg-primary/20 border-primary/40 text-foreground"
          : "bg-muted/30 border-border text-muted-foreground"
      }`}
    >
      {active ? (
        <Eye className={`w-3 h-3 ${color}`} />
      ) : (
        <EyeOff className="w-3 h-3" />
      )}
      {label}
    </button>
  );
}

function DestinationPanel({
  dest,
  onClose,
  touristCount,
}: { dest: Destination; onClose: () => void; touristCount: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-80 bg-card border-l border-border flex flex-col overflow-y-auto">
      {/* Photo header */}
      {dest.image && !imgError ? (
        <div className="relative h-40 flex-shrink-0">
          <img
            src={dest.image}
            alt={dest.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-2 left-3 text-white">
            <h3 className="font-bold text-base leading-tight">{dest.name}</h3>
            <p className="text-xs text-white/80">{dest.state}</p>
          </div>
        </div>
      ) : (
        <div className="relative h-24 bg-gradient-to-br from-primary/30 to-accent/30 flex-shrink-0 flex items-center justify-center">
          <MapPin className="w-8 h-8 text-primary/60" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-2 right-2 bg-muted hover:bg-muted/80 text-foreground rounded-full p-1 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-2 left-3">
            <h3 className="font-bold text-base text-foreground">{dest.name}</h3>
            <p className="text-xs text-muted-foreground">{dest.state}</p>
          </div>
        </div>
      )}

      <div className="p-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-muted/30 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-primary">{touristCount}</div>
            <div className="text-xs text-muted-foreground">Active Tourists</div>
          </div>
          <div className="bg-muted/30 rounded-lg p-2 text-center">
            <div
              className={`text-sm font-semibold ${dest.status === "open" ? "text-green-400" : dest.status === "crowded" ? "text-yellow-400" : "text-red-400"}`}
            >
              {dest.status.toUpperCase()}
            </div>
            <div className="text-xs text-muted-foreground">Status</div>
          </div>
        </div>

        {/* Description */}
        {dest.description && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {dest.description}
          </p>
        )}

        {/* Details */}
        <div className="space-y-2 text-sm">
          {dest.entryFee !== undefined && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="w-4 h-4 text-primary" />
              <span>
                Entry:{" "}
                <span className="text-foreground font-medium">
                  ₹{dest.entryFee === 0 ? "Free" : dest.entryFee}
                </span>
              </span>
            </div>
          )}
          {dest.openingHours && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-foreground text-xs">
                {JSON.stringify(dest.openingHours).slice(0, 60)}
              </span>
            </div>
          )}
          {dest.emergencyContact && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4 text-primary" />
              <span className="text-foreground font-medium">
                {dest.emergencyContact}
              </span>
            </div>
          )}
          {dest.rating && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-foreground font-medium">
                {dest.rating}/5
              </span>
            </div>
          )}
        </div>

        {/* Alerts */}
        {dest.activeAlerts && dest.activeAlerts > 0 && (
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-lg p-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-400">
              {dest.activeAlerts} active alert{dest.activeAlerts > 1 ? "s" : ""}
            </span>
          </div>
        )}

        {/* Nearby police */}
        <div>
          <div className="flex items-center gap-1 text-xs font-semibold text-muted-foreground mb-1">
            <Shield className="w-3 h-3" /> Nearest Police
          </div>
          <div className="text-sm text-foreground">
            {dest.nearestPoliceStation || "N/A"}
          </div>
        </div>
      </div>
    </div>
  );
}
