// ─── New typed interfaces ────────────────────────────────────────────────────

export interface OpeningHours {
  monday?: string;
  tuesday?: string;
  wednesday?: string;
  thursday?: string;
  friday?: string;
  saturday?: string;
  sunday?: string;
  holidays?: string;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  lat: number;
  lon: number;
  // legacy compat
  lng: number;
  type:
    | "beach"
    | "temple"
    | "hill"
    | "heritage"
    | "backwater"
    | "wildlife"
    | "city";
  status: "open" | "closed" | "crowded" | "restricted";
  touristCount: number;
  activeAlerts: number;
  description?: string;
  entryFee?: number;
  openingHours?: OpeningHours;
  nearestPoliceStation?: string;
  // legacy compat fields
  nearbyPoliceStation?: string;
  nearbyHospital?: string;
  riskLevel?: "Low" | "Medium" | "High";
  emergencyContact?: string;
  rating?: number;
  image?: string;
}

export interface Tourist {
  id: string;
  // legacy compat
  tid: string;
  name: string;
  nationality: string;
  age: number;
  currentLocation: string;
  // legacy compat
  location: string;
  checkInTime: string;
  // legacy compat
  timestamp: string;
  status: "safe" | "sos" | "missing" | "checked-out" | "caution" | "alert";
  safetyScore: number;
  phone?: string;
  passportNumber?: string;
}

// Legacy Alert type used by AdminPanel / Analytics
export interface Alert {
  id: string;
  tid: string;
  name: string;
  location: string;
  alertType: string;
  time: string;
  status: "Pending" | "Resolved";
  // new fields
  type?: string;
  severity?: "low" | "medium" | "high" | "critical";
  destinationId?: string;
  message?: string;
  timestamp?: string;
  resolved?: boolean;
  touristId?: string;
}

export interface ActivityDataPoint {
  hour: string;
  count: number;
}

export interface DestinationCount {
  name: string;
  count: number;
}

export interface SafetySegment {
  range: string;
  count: number;
  color: string;
}

export interface AnomalyTemplate {
  severity: "Low" | "Medium" | "High" | "Critical";
  message: string;
}

// ─── Destinations ────────────────────────────────────────────────────────────

export const DESTINATIONS: Destination[] = [
  {
    id: "marina-beach",
    name: "Marina Beach",
    state: "Tamil Nadu",
    lat: 13.05,
    lon: 80.2824,
    lng: 80.2824,
    type: "beach",
    status: "crowded",
    touristCount: 1240,
    activeAlerts: 2,
    description:
      "World's second longest beach stretching 13 km along the Bay of Bengal.",
    entryFee: 0,
    openingHours: {
      monday: "24 hours",
      tuesday: "24 hours",
      wednesday: "24 hours",
      thursday: "24 hours",
      friday: "24 hours",
      saturday: "24 hours",
      sunday: "24 hours",
    },
    nearestPoliceStation: "Marina Beach Police Station",
    nearbyPoliceStation: "Marina Beach Police Station",
    nearbyHospital: "Government General Hospital Chennai",
    riskLevel: "Low",
    emergencyContact: "044-28440050",
    rating: 4.2,
    image: "/assets/generated/marina-beach.dim_800x500.png",
  },
  {
    id: "meenakshi-temple",
    name: "Madurai Meenakshi",
    state: "Tamil Nadu",
    lat: 9.9195,
    lon: 78.1193,
    lng: 78.1193,
    type: "temple",
    status: "open",
    touristCount: 890,
    activeAlerts: 0,
    description:
      "A historic Hindu temple dedicated to Goddess Meenakshi, featuring stunning Dravidian architecture.",
    entryFee: 50,
    openingHours: {
      monday: "5:00-12:30, 16:00-21:30",
      tuesday: "5:00-12:30, 16:00-21:30",
      wednesday: "5:00-12:30, 16:00-21:30",
      thursday: "5:00-12:30, 16:00-21:30",
      friday: "5:00-12:30, 16:00-21:30",
      saturday: "5:00-12:30, 16:00-21:30",
      sunday: "5:00-12:30, 16:00-21:30",
    },
    nearestPoliceStation: "Madurai Central Police Station",
    nearbyPoliceStation: "Madurai Central Police Station",
    nearbyHospital: "Government Rajaji Hospital Madurai",
    riskLevel: "Low",
    emergencyContact: "0452-2345678",
    rating: 4.8,
    image: "/assets/generated/meenakshi-temple.dim_800x500.png",
  },
  {
    id: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    lat: 11.4102,
    lon: 76.695,
    lng: 76.695,
    type: "hill",
    status: "open",
    touristCount: 560,
    activeAlerts: 1,
    description:
      'The "Queen of Hill Stations" nestled in the Nilgiri Hills at 2,240m elevation.',
    entryFee: 0,
    openingHours: {
      monday: "6:00-20:00",
      tuesday: "6:00-20:00",
      wednesday: "6:00-20:00",
      thursday: "6:00-20:00",
      friday: "6:00-20:00",
      saturday: "6:00-20:00",
      sunday: "6:00-20:00",
    },
    nearestPoliceStation: "Ooty Town Police Station",
    nearbyPoliceStation: "Ooty Town Police Station",
    nearbyHospital: "Government Nilgiris District Hospital",
    riskLevel: "Low",
    emergencyContact: "0423-2443300",
    rating: 4.5,
    image: "/assets/generated/ooty-hills.dim_800x500.png",
  },
  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    lat: 15.335,
    lon: 76.46,
    lng: 76.46,
    type: "heritage",
    status: "open",
    touristCount: 320,
    activeAlerts: 0,
    description:
      "A UNESCO World Heritage Site and the last capital of the Vijayanagara Empire.",
    entryFee: 40,
    openingHours: {
      monday: "6:00-18:00",
      tuesday: "6:00-18:00",
      wednesday: "6:00-18:00",
      thursday: "6:00-18:00",
      friday: "6:00-18:00",
      saturday: "6:00-18:00",
      sunday: "6:00-18:00",
    },
    nearestPoliceStation: "Hampi Police Station",
    nearbyPoliceStation: "Hampi Police Station",
    nearbyHospital: "Hospet Government Hospital",
    riskLevel: "Low",
    emergencyContact: "08394-241234",
    rating: 4.7,
    image: "/assets/generated/hampi-ruins.dim_800x500.png",
  },
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    lat: 10.0889,
    lon: 77.0595,
    lng: 77.0595,
    type: "hill",
    status: "open",
    touristCount: 480,
    activeAlerts: 0,
    description:
      "A breathtaking hill station in the Western Ghats, renowned for its vast tea plantations.",
    entryFee: 0,
    openingHours: {
      monday: "6:00-19:00",
      tuesday: "6:00-19:00",
      wednesday: "6:00-19:00",
      thursday: "6:00-19:00",
      friday: "6:00-19:00",
      saturday: "6:00-19:00",
      sunday: "6:00-19:00",
    },
    nearestPoliceStation: "Munnar Police Station",
    nearbyPoliceStation: "Munnar Police Station",
    nearbyHospital: "Munnar Government Hospital",
    riskLevel: "Medium",
    emergencyContact: "04865-231234",
    rating: 4.6,
    image: "/assets/generated/munnar-tea.dim_800x500.png",
  },
  {
    id: "mahabalipuram",
    name: "Mahabalipuram",
    state: "Tamil Nadu",
    lat: 12.6269,
    lon: 80.1927,
    lng: 80.1927,
    type: "heritage",
    status: "open",
    touristCount: 290,
    activeAlerts: 0,
    description:
      "A UNESCO World Heritage Site with 7th-century rock-cut temples by the Pallava dynasty.",
    entryFee: 40,
    openingHours: {
      monday: "6:00-18:00",
      tuesday: "6:00-18:00",
      wednesday: "6:00-18:00",
      thursday: "6:00-18:00",
      friday: "6:00-18:00",
      saturday: "6:00-18:00",
      sunday: "6:00-18:00",
    },
    nearestPoliceStation: "Mahabalipuram Police Station",
    nearbyPoliceStation: "Mahabalipuram Police Station",
    nearbyHospital: "Government Hospital Mahabalipuram",
    riskLevel: "Low",
    emergencyContact: "044-27442345",
    rating: 4.5,
    image: "/assets/generated/mahabalipuram-temple.dim_800x500.png",
  },
  {
    id: "wayanad",
    name: "Wayanad",
    state: "Kerala",
    lat: 11.6854,
    lon: 76.132,
    lng: 76.132,
    type: "wildlife",
    status: "open",
    touristCount: 210,
    activeAlerts: 0,
    description:
      "A lush green district in the Western Ghats, home to wildlife sanctuaries and ancient caves.",
    entryFee: 150,
    openingHours: {
      monday: "6:00-18:00",
      tuesday: "6:00-18:00",
      wednesday: "6:00-18:00",
      thursday: "6:00-18:00",
      friday: "6:00-18:00",
      saturday: "6:00-18:00",
      sunday: "6:00-18:00",
    },
    nearestPoliceStation: "Kalpetta Police Station",
    nearbyPoliceStation: "Kalpetta Police Station",
    nearbyHospital: "Government District Hospital Kalpetta",
    riskLevel: "Medium",
    emergencyContact: "04936-202345",
    rating: 4.4,
    image: "/assets/generated/kerala-backwaters.dim_800x450.jpg",
  },
  {
    id: "alleppey",
    name: "Alleppey Backwaters",
    state: "Kerala",
    lat: 9.4981,
    lon: 76.3388,
    lng: 76.3388,
    type: "backwater",
    status: "open",
    touristCount: 380,
    activeAlerts: 1,
    description:
      'The "Venice of the East" — famous for its tranquil backwaters and houseboat cruises.',
    entryFee: 0,
    openingHours: {
      monday: "24 hours",
      tuesday: "24 hours",
      wednesday: "24 hours",
      thursday: "24 hours",
      friday: "24 hours",
      saturday: "24 hours",
      sunday: "24 hours",
    },
    nearestPoliceStation: "Alappuzha Police Station",
    nearbyPoliceStation: "Alappuzha Police Station",
    nearbyHospital: "Alappuzha District Hospital",
    riskLevel: "Low",
    emergencyContact: "0477-2251234",
    rating: 4.6,
    image: "/assets/generated/kerala-backwaters.dim_800x450.jpg",
  },
  {
    id: "pondicherry",
    name: "Pondicherry",
    state: "Puducherry",
    lat: 11.9416,
    lon: 79.8083,
    lng: 79.8083,
    type: "city",
    status: "open",
    touristCount: 430,
    activeAlerts: 0,
    description:
      "A charming coastal town with French colonial architecture and vibrant cafes.",
    entryFee: 0,
    openingHours: {
      monday: "24 hours",
      tuesday: "24 hours",
      wednesday: "24 hours",
      thursday: "24 hours",
      friday: "24 hours",
      saturday: "24 hours",
      sunday: "24 hours",
    },
    nearestPoliceStation: "Pondicherry Central Police Station",
    nearbyPoliceStation: "Pondicherry Central Police Station",
    nearbyHospital: "JIPMER Hospital Pondicherry",
    riskLevel: "Low",
    emergencyContact: "0413-2334567",
    rating: 4.3,
    image: "/assets/generated/pondicherry.dim_800x450.jpg",
  },
  {
    id: "coorg",
    name: "Coorg",
    state: "Karnataka",
    lat: 12.3375,
    lon: 75.8069,
    lng: 75.8069,
    type: "hill",
    status: "open",
    touristCount: 270,
    activeAlerts: 0,
    description:
      'The "Scotland of India" — a misty hill district famous for coffee and spice plantations.',
    entryFee: 0,
    openingHours: {
      monday: "6:00-19:00",
      tuesday: "6:00-19:00",
      wednesday: "6:00-19:00",
      thursday: "6:00-19:00",
      friday: "6:00-19:00",
      saturday: "6:00-19:00",
      sunday: "6:00-19:00",
    },
    nearestPoliceStation: "Madikeri Police Station",
    nearbyPoliceStation: "Madikeri Police Station",
    nearbyHospital: "Coorg Institute of Dental Sciences Hospital",
    riskLevel: "Low",
    emergencyContact: "08272-225234",
    rating: 4.5,
    image: "/assets/generated/coorg.dim_800x450.jpg",
  },
  {
    id: "mysore",
    name: "Mysore",
    state: "Karnataka",
    lat: 12.2958,
    lon: 76.6394,
    lng: 76.6394,
    type: "heritage",
    status: "open",
    touristCount: 510,
    activeAlerts: 0,
    description:
      'The "City of Palaces" — famous for the grand Mysore Palace and Dasara celebrations.',
    entryFee: 70,
    openingHours: {
      monday: "10:00-17:30",
      tuesday: "10:00-17:30",
      wednesday: "10:00-17:30",
      thursday: "10:00-17:30",
      friday: "10:00-17:30",
      saturday: "10:00-17:30",
      sunday: "10:00-17:30",
    },
    nearestPoliceStation: "Mysore City Police HQ",
    nearbyPoliceStation: "Mysore City Police HQ",
    nearbyHospital: "Mysore Medical College & Research Institute",
    riskLevel: "Low",
    emergencyContact: "0821-2415555",
    rating: 4.6,
    image: "/assets/generated/hampi.dim_800x450.jpg",
  },
  {
    id: "kodaikanal",
    name: "Kodaikanal",
    state: "Tamil Nadu",
    lat: 10.2381,
    lon: 77.4892,
    lng: 77.4892,
    type: "hill",
    status: "open",
    touristCount: 190,
    activeAlerts: 0,
    description:
      'The "Princess of Hill Stations" — known for its star-shaped lake and lush forests.',
    entryFee: 0,
    openingHours: {
      monday: "6:00-18:00",
      tuesday: "6:00-18:00",
      wednesday: "6:00-18:00",
      thursday: "6:00-18:00",
      friday: "6:00-18:00",
      saturday: "6:00-18:00",
      sunday: "6:00-18:00",
    },
    nearestPoliceStation: "Kodaikanal Police Station",
    nearbyPoliceStation: "Kodaikanal Police Station",
    nearbyHospital: "Government Hospital Kodaikanal",
    riskLevel: "Low",
    emergencyContact: "04542-241234",
    rating: 4.3,
    image: "/assets/generated/ooty.dim_800x450.jpg",
  },
];

// ─── Legacy alias ─────────────────────────────────────────────────────────────
export const destinations = DESTINATIONS;

// ─── Tourists ────────────────────────────────────────────────────────────────

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

const firstNames = [
  "Arjun",
  "Priya",
  "Rahul",
  "Sneha",
  "Vikram",
  "Ananya",
  "Karthik",
  "Divya",
  "Suresh",
  "Meera",
  "James",
  "Emma",
  "Liam",
  "Olivia",
  "Noah",
  "Ava",
  "William",
  "Sophia",
  "Benjamin",
  "Isabella",
];
const lastNames = [
  "Kumar",
  "Sharma",
  "Patel",
  "Singh",
  "Reddy",
  "Nair",
  "Iyer",
  "Menon",
  "Pillai",
  "Rao",
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Wilson",
  "Taylor",
];
const nationalities = [
  "Indian",
  "Indian",
  "Indian",
  "Indian",
  "Indian",
  "American",
  "British",
  "German",
  "French",
  "Australian",
  "Japanese",
  "Canadian",
  "Singaporean",
  "Malaysian",
  "Chinese",
];

function generateSafetyScore(
  riskLevel: "Low" | "Medium" | "High" = "Low",
): number {
  if (riskLevel === "Low") return randomBetween(75, 100);
  if (riskLevel === "Medium") return randomBetween(50, 74);
  return randomBetween(20, 49);
}

function scoreToStatus(score: number): "safe" | "caution" | "alert" {
  if (score >= 70) return "safe";
  if (score >= 45) return "caution";
  return "alert";
}

export const TOURISTS: Tourist[] = Array.from({ length: 50 }, (_, i) => {
  const dest = DESTINATIONS[i % DESTINATIONS.length];
  const score = generateSafetyScore(dest.riskLevel);
  const now = new Date();
  now.setMinutes(now.getMinutes() - randomBetween(0, 120));
  const tid = `TID-${String(1000 + i).padStart(4, "0")}`;
  const name = `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`;
  return {
    id: tid,
    tid,
    name,
    nationality: nationalities[i % nationalities.length],
    age: randomBetween(18, 72),
    currentLocation: dest.id,
    location: dest.name,
    checkInTime: now.toISOString(),
    timestamp: formatTime(now),
    status: scoreToStatus(score),
    safetyScore: score,
    phone: `+91-${randomBetween(7000000000, 9999999999)}`,
  };
});

// Legacy alias
export const tourists = TOURISTS;

// ─── Alerts ──────────────────────────────────────────────────────────────────

export const alertTypes = [
  "SOS Triggered",
  "Location Drop-off",
  "Route Deviation",
  "Prolonged Inactivity",
  "Geo-fence Breach",
  "Low Battery Alert",
  "Medical Emergency",
];

let alertCounter = 100;

export function generateAlertEntry(): Alert {
  alertCounter += 1;
  const tourist = TOURISTS[randomBetween(0, TOURISTS.length - 1)];
  const alertType = alertTypes[randomBetween(0, alertTypes.length - 1)];
  const now = new Date();
  return {
    id: `ALT-${String(alertCounter).padStart(3, "0")}`,
    tid: tourist.tid,
    name: tourist.name,
    location: tourist.location,
    alertType,
    time: formatTime(now),
    status: Math.random() > 0.4 ? "Pending" : "Resolved",
    type: alertType.toLowerCase().includes("sos") ? "sos" : "anomaly",
    severity:
      Math.random() > 0.7 ? "high" : Math.random() > 0.5 ? "medium" : "low",
    destinationId: tourist.currentLocation,
    message: `${alertType} reported at ${tourist.location}`,
    timestamp: now.toISOString(),
    resolved: Math.random() > 0.4,
    touristId: tourist.id,
  };
}

export const ALERTS: Alert[] = [
  {
    id: "ALT-001",
    tid: "TID-1000",
    name: "Arjun Kumar",
    location: "Munnar",
    alertType: "SOS Triggered",
    time: "09:42 AM",
    status: "Pending",
    type: "sos",
    severity: "critical",
    destinationId: "munnar",
    message: "SOS Triggered at Munnar",
    timestamp: new Date().toISOString(),
    resolved: false,
  },
  {
    id: "ALT-002",
    tid: "TID-1001",
    name: "Emma Smith",
    location: "Wayanad",
    alertType: "Location Drop-off",
    time: "10:15 AM",
    status: "Pending",
    type: "missing",
    severity: "high",
    destinationId: "wayanad",
    message: "Location Drop-off at Wayanad",
    timestamp: new Date().toISOString(),
    resolved: false,
  },
  {
    id: "ALT-003",
    tid: "TID-1002",
    name: "Vikram Singh",
    location: "Hampi",
    alertType: "Route Deviation",
    time: "08:30 AM",
    status: "Resolved",
    type: "anomaly",
    severity: "medium",
    destinationId: "hampi",
    message: "Route Deviation at Hampi",
    timestamp: new Date().toISOString(),
    resolved: true,
  },
  {
    id: "ALT-004",
    tid: "TID-1003",
    name: "Priya Sharma",
    location: "Coorg",
    alertType: "Prolonged Inactivity",
    time: "11:05 AM",
    status: "Pending",
    type: "anomaly",
    severity: "medium",
    destinationId: "coorg",
    message: "Prolonged Inactivity at Coorg",
    timestamp: new Date().toISOString(),
    resolved: false,
  },
  {
    id: "ALT-005",
    tid: "TID-1004",
    name: "Liam Johnson",
    location: "Kodaikanal",
    alertType: "Geo-fence Breach",
    time: "07:55 AM",
    status: "Resolved",
    type: "anomaly",
    severity: "low",
    destinationId: "kodaikanal",
    message: "Geo-fence Breach at Kodaikanal",
    timestamp: new Date().toISOString(),
    resolved: true,
  },
  {
    id: "ALT-006",
    tid: "TID-1005",
    name: "Meera Nair",
    location: "Alleppey Backwaters",
    alertType: "Medical Emergency",
    time: "12:20 PM",
    status: "Pending",
    type: "medical",
    severity: "high",
    destinationId: "alleppey",
    message: "Medical Emergency at Alleppey Backwaters",
    timestamp: new Date().toISOString(),
    resolved: false,
  },
  {
    id: "ALT-007",
    tid: "TID-1006",
    name: "Noah Williams",
    location: "Ooty",
    alertType: "Low Battery Alert",
    time: "06:45 AM",
    status: "Resolved",
    type: "anomaly",
    severity: "low",
    destinationId: "ooty",
    message: "Low Battery Alert at Ooty",
    timestamp: new Date().toISOString(),
    resolved: true,
  },
];

// Legacy alias
export const alerts = ALERTS;

// ─── Anomaly templates ────────────────────────────────────────────────────────

export const anomalyTemplates: AnomalyTemplate[] = [
  {
    severity: "Low",
    message: "Tourist {TID} has been stationary for 45 minutes at {LOCATION}",
  },
  {
    severity: "Low",
    message: "Minor route deviation detected for {TID} near {LOCATION}",
  },
  {
    severity: "Low",
    message: "Battery level below 20% for tourist {TID} at {LOCATION}",
  },
  {
    severity: "Medium",
    message: "Tourist {TID} has exited the designated geo-fence at {LOCATION}",
  },
  {
    severity: "Medium",
    message: "Unusual crowd density detected near {TID} at {LOCATION}",
  },
  {
    severity: "Medium",
    message: "Tourist {TID} has not checked in for 2 hours at {LOCATION}",
  },
  {
    severity: "High",
    message: "SOS signal detected from tourist {TID} at {LOCATION}",
  },
  {
    severity: "High",
    message: "Tourist {TID} location signal lost at {LOCATION}",
  },
  {
    severity: "High",
    message: "Rapid movement anomaly detected for {TID} near {LOCATION}",
  },
  {
    severity: "Critical",
    message: "Emergency SOS activated by tourist {TID} at {LOCATION}",
  },
  {
    severity: "Critical",
    message: "Tourist {TID} reported missing at {LOCATION}",
  },
  {
    severity: "Critical",
    message: "Medical emergency signal from tourist {TID} at {LOCATION}",
  },
];

// ─── Analytics data ───────────────────────────────────────────────────────────

export const touristActivityData: ActivityDataPoint[] = Array.from(
  { length: 24 },
  (_, i) => ({
    hour: `${String(i).padStart(2, "0")}:00`,
    count:
      i < 6
        ? randomBetween(5, 20)
        : i < 10
          ? randomBetween(20, 60)
          : i < 14
            ? randomBetween(60, 120)
            : i < 18
              ? randomBetween(80, 140)
              : i < 21
                ? randomBetween(40, 90)
                : randomBetween(10, 40),
  }),
);

export const destinationDistribution: DestinationCount[] = DESTINATIONS.map(
  (d) => ({
    name: d.name.length > 12 ? `${d.name.substring(0, 12)}…` : d.name,
    count: randomBetween(8, 45),
  }),
);

export const safetyScoreDistribution: SafetySegment[] = [
  {
    range: "Low Risk (71-100)",
    count: TOURISTS.filter((t) => t.safetyScore >= 71).length,
    color: "#22c55e",
  },
  {
    range: "Medium Risk (41-70)",
    count: TOURISTS.filter((t) => t.safetyScore >= 41 && t.safetyScore < 71)
      .length,
    color: "#eab308",
  },
  {
    range: "High Risk (0-40)",
    count: TOURISTS.filter((t) => t.safetyScore < 41).length,
    color: "#ef4444",
  },
];

// ─── Helper functions ─────────────────────────────────────────────────────────

export function isDestinationOpen(dest: Destination): boolean {
  return dest.status === "open" || dest.status === "crowded";
}

export function getTodayHours(dest: Destination): string {
  if (!dest.openingHours) return "Hours not available";
  const days = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ] as const;
  const today = days[new Date().getDay()];
  return dest.openingHours[today] || "Closed";
}
