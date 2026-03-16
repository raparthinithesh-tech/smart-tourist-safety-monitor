import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Download,
  MapPin,
  Phone,
  Printer,
  RefreshCw,
  Upload,
  User,
} from "lucide-react";
import { useState } from "react";
import { destinations } from "../data/mockData";

const boardingPoints = [
  {
    value: "chennai-airport",
    label: "Chennai International Airport",
    type: "Airport",
  },
  {
    value: "bengaluru-airport",
    label: "Kempegowda Intl Airport, Bengaluru",
    type: "Airport",
  },
  {
    value: "hyderabad-airport",
    label: "Rajiv Gandhi Intl Airport, Hyderabad",
    type: "Airport",
  },
  {
    value: "kochi-airport",
    label: "Cochin International Airport",
    type: "Airport",
  },
  {
    value: "trivandrum-airport",
    label: "Thiruvananthapuram Intl Airport",
    type: "Airport",
  },
  {
    value: "chennai-central",
    label: "Chennai Central Railway Station",
    type: "Railway",
  },
  {
    value: "ksr-bengaluru",
    label: "KSR Bengaluru City Railway Station",
    type: "Railway",
  },
  {
    value: "secunderabad",
    label: "Secunderabad Railway Station",
    type: "Railway",
  },
  {
    value: "ernakulam",
    label: "Ernakulam Junction Railway Station",
    type: "Railway",
  },
  { value: "coimbatore", label: "Coimbatore Railway Station", type: "Railway" },
];

const relationships = [
  "Spouse",
  "Parent",
  "Sibling",
  "Child",
  "Friend",
  "Colleague",
  "Other",
];

interface FormData {
  fullName: string;
  age: string;
  nationality: string;
  photoName: string;
  idType: "aadhaar" | "passport";
  aadhaarNumber: string;
  passportNumber: string;
  boardingPoint: string;
  boardingDate: string;
  returnDate: string;
  destination: string;
  groupSize: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
}

interface SafetyCard {
  tid: string;
  safetyScore: number;
  formData: FormData;
  hospital: string;
  policeStation: string;
  destinationState: string;
}

const stepLabels = [
  "Personal Details",
  "Identity",
  "Travel Info",
  "Emergency Contact",
];

export default function RegisterTourist() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    age: "",
    nationality: "",
    photoName: "",
    idType: "aadhaar",
    aadhaarNumber: "",
    passportNumber: "",
    boardingPoint: "",
    boardingDate: "",
    returnDate: "",
    destination: "",
    groupSize: "1",
    emergencyName: "",
    emergencyPhone: "",
    emergencyRelation: "Spouse",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {},
  );
  const [safetyCard, setSafetyCard] = useState<SafetyCard | null>(null);

  const update = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (step === 1) {
      if (!formData.fullName.trim())
        newErrors.fullName = "Full name is required";
      if (
        !formData.age ||
        Number.parseInt(formData.age) < 1 ||
        Number.parseInt(formData.age) > 120
      )
        newErrors.age = "Valid age required (1-120)";
      if (!formData.nationality.trim())
        newErrors.nationality = "Nationality is required";
    }
    if (step === 2) {
      if (formData.idType === "aadhaar") {
        if (!/^\d{12}$/.test(formData.aadhaarNumber))
          newErrors.aadhaarNumber = "Aadhaar must be exactly 12 digits";
      } else {
        if (!/^[A-Z0-9]{6,9}$/.test(formData.passportNumber.toUpperCase()))
          newErrors.passportNumber = "Invalid passport number format";
      }
    }
    if (step === 3) {
      if (!formData.boardingPoint)
        newErrors.boardingPoint = "Select a boarding point";
      if (!formData.boardingDate)
        newErrors.boardingDate = "Boarding date required";
      if (!formData.returnDate) newErrors.returnDate = "Return date required";
      if (!formData.destination) newErrors.destination = "Select a destination";
      if (
        formData.boardingDate &&
        formData.returnDate &&
        formData.returnDate < formData.boardingDate
      )
        newErrors.returnDate = "Return date must be after boarding date";
    }
    if (step === 4) {
      if (!formData.emergencyName.trim())
        newErrors.emergencyName = "Contact name required";
      if (!/^[6-9]\d{9}$/.test(formData.emergencyPhone))
        newErrors.emergencyPhone =
          "Valid 10-digit Indian mobile number required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) setCurrentStep((s) => s + 1);
  };

  const handleBack = () => setCurrentStep((s) => s - 1);

  const handleSubmit = () => {
    if (!validateStep(4)) return;
    const dest = destinations.find((d) => d.name === formData.destination);
    const riskLevel = dest?.riskLevel ?? "Low";
    let safetyScore: number;
    if (riskLevel === "Low") safetyScore = Math.floor(Math.random() * 16) + 85;
    else if (riskLevel === "Medium")
      safetyScore = Math.floor(Math.random() * 30) + 55;
    else safetyScore = Math.floor(Math.random() * 35) + 20;

    const tid = `TID-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    setSafetyCard({
      tid,
      safetyScore,
      formData,
      hospital: dest?.nearbyHospital ?? "Government District Hospital",
      policeStation: dest?.nearbyPoliceStation ?? "Local Police Station",
      destinationState: dest?.state ?? "",
    });
  };

  const handleReset = () => {
    setCurrentStep(1);
    setFormData({
      fullName: "",
      age: "",
      nationality: "",
      photoName: "",
      idType: "aadhaar",
      aadhaarNumber: "",
      passportNumber: "",
      boardingPoint: "",
      boardingDate: "",
      returnDate: "",
      destination: "",
      groupSize: "1",
      emergencyName: "",
      emergencyPhone: "",
      emergencyRelation: "Spouse",
    });
    setErrors({});
    setSafetyCard(null);
  };

  const scoreColor = (score: number) => {
    if (score >= 71)
      return "text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400";
    if (score >= 41)
      return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400";
    return "text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400";
  };

  const scoreLabel = (score: number) => {
    if (score >= 71) return "Low Risk";
    if (score >= 41) return "Medium Risk";
    return "High Risk";
  };

  if (safetyCard) {
    return (
      <div className="p-4 md:p-6 max-w-2xl mx-auto pb-20 md:pb-6">
        <div className="bg-card rounded-2xl border-2 border-navy shadow-card-hover overflow-hidden">
          {/* Card Header */}
          <div className="bg-navy px-6 py-4 flex items-center justify-between">
            <div>
              <p className="text-white/60 text-xs uppercase tracking-widest">
                Government of India
              </p>
              <h2 className="text-white font-bold text-lg">
                Tourist Safety Card
              </h2>
              <p className="text-white/60 text-xs">
                Ministry of Tourism – South India
              </p>
            </div>
            <div className="text-right">
              <p className="text-brand-orange font-mono font-bold text-xl">
                {safetyCard.tid}
              </p>
              <p className="text-white/50 text-xs">Tourist ID</p>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {/* Tourist Info + QR */}
            <div className="flex gap-4">
              <div className="flex-1 space-y-2">
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wide">
                    Full Name
                  </p>
                  <p className="font-bold text-foreground text-lg">
                    {safetyCard.formData.fullName}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <p className="text-muted-foreground text-xs">Age</p>
                    <p className="font-semibold text-foreground">
                      {safetyCard.formData.age}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Nationality</p>
                    <p className="font-semibold text-foreground">
                      {safetyCard.formData.nationality}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Group Size</p>
                    <p className="font-semibold text-foreground">
                      {safetyCard.formData.groupSize}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">
                    {safetyCard.formData.idType === "aadhaar"
                      ? "Aadhaar"
                      : "Passport"}
                  </p>
                  <p className="font-semibold text-foreground font-mono">
                    {safetyCard.formData.idType === "aadhaar"
                      ? `XXXX-XXXX-${safetyCard.formData.aadhaarNumber.slice(-4)}`
                      : safetyCard.formData.passportNumber.toUpperCase()}
                  </p>
                </div>
              </div>

              {/* QR Code Placeholder */}
              <div className="flex flex-col items-center gap-1">
                <div className="w-28 h-28 border-2 border-dashed border-navy/40 rounded-lg flex flex-col items-center justify-center bg-muted/30">
                  <div className="grid grid-cols-3 gap-0.5 mb-1">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div
                        // biome-ignore lint/suspicious/noArrayIndexKey: positional
                        key={i}
                        className={`w-2.5 h-2.5 rounded-sm ${Math.random() > 0.4 ? "bg-navy dark:bg-blue-300" : "bg-transparent"}`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">
                    QR Code
                  </p>
                </div>
                <p className="text-xs font-mono text-muted-foreground">
                  {safetyCard.tid}
                </p>
              </div>
            </div>

            {/* Safety Score */}
            <div className="flex items-center gap-4 p-3 rounded-xl bg-muted/40 border border-border">
              <div className="flex-1">
                <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">
                  Tourist Safety Score
                </p>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-3xl font-bold px-3 py-1 rounded-lg ${scoreColor(safetyCard.safetyScore)}`}
                  >
                    {safetyCard.safetyScore}
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">
                      {scoreLabel(safetyCard.safetyScore)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Based on destination risk assessment
                    </p>
                  </div>
                </div>
              </div>
              <div className="w-16 h-16 relative">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="w-full h-full -rotate-90"
                >
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="3"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke={
                      safetyCard.safetyScore >= 71
                        ? "#22c55e"
                        : safetyCard.safetyScore >= 41
                          ? "#eab308"
                          : "#ef4444"
                    }
                    strokeWidth="3"
                    strokeDasharray={`${safetyCard.safetyScore} ${100 - safetyCard.safetyScore}`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground">
                  {safetyCard.safetyScore}%
                </span>
              </div>
            </div>

            {/* Travel Details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-muted/30 border border-border">
                <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">
                  Destination
                </p>
                <p className="font-semibold text-foreground">
                  {safetyCard.formData.destination}
                </p>
                <p className="text-xs text-muted-foreground">
                  {safetyCard.destinationState}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted/30 border border-border">
                <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">
                  Travel Period
                </p>
                <p className="font-semibold text-foreground text-sm">
                  {safetyCard.formData.boardingDate}
                </p>
                <p className="text-xs text-muted-foreground">
                  to {safetyCard.formData.returnDate}
                </p>
              </div>
            </div>

            {/* Emergency Services */}
            <div className="grid grid-cols-1 gap-2">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">H</span>
                </div>
                <div>
                  <p className="text-xs text-red-600 dark:text-red-400 font-medium uppercase tracking-wide">
                    Nearest Hospital
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {safetyCard.hospital}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">P</span>
                </div>
                <div>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-medium uppercase tracking-wide">
                    Nearest Police Station
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {safetyCard.policeStation}
                  </p>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="p-3 rounded-lg bg-muted/30 border border-border">
              <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">
                Emergency Contact
              </p>
              <p className="font-semibold text-foreground">
                {safetyCard.formData.emergencyName}
              </p>
              <p className="text-sm text-muted-foreground">
                {safetyCard.formData.emergencyPhone} ·{" "}
                {safetyCard.formData.emergencyRelation}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="px-6 pb-6 flex gap-3">
            <button
              type="button"
              onClick={() =>
                alert(
                  "Download functionality would generate a PDF in production",
                )
              }
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy-light transition-colors"
            >
              <Download size={16} /> Download Card
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors"
            >
              <Printer size={16} /> Print
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand-orange text-white text-sm font-medium hover:bg-brand-orange-light transition-colors"
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto pb-20 md:pb-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">Register Tourist</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Complete all steps to generate a Tourist Safety ID
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center mb-8">
        {stepLabels.map((label, idx) => {
          const step = idx + 1;
          const isActive = step === currentStep;
          const isDone = step < currentStep;
          return (
            <div key={step} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    isDone
                      ? "bg-green-500 text-white"
                      : isActive
                        ? "bg-navy text-white ring-4 ring-navy/20"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isDone ? <CheckCircle size={16} /> : step}
                </div>
                <span
                  className={`text-xs mt-1 hidden sm:block ${isActive ? "text-navy dark:text-blue-300 font-medium" : "text-muted-foreground"}`}
                >
                  {label}
                </span>
              </div>
              {idx < stepLabels.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-2 transition-colors ${step < currentStep ? "bg-green-500" : "bg-border"}`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Form Card */}
      <div className="bg-card rounded-xl border border-border shadow-card p-6">
        {/* Step 1: Personal Details */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <User size={18} className="text-brand-orange" />
              <h2 className="font-semibold text-foreground">
                Personal Details
              </h2>
            </div>
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-foreground mb-1"
              >
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
              />
              {errors.fullName && (
                <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="age"
                  className="block text-sm font-medium text-foreground mb-1"
                >
                  Age *
                </label>
                <input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => update("age", e.target.value)}
                  placeholder="Age"
                  min="1"
                  max="120"
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
                />
                {errors.age && (
                  <p className="text-red-500 text-xs mt-1">{errors.age}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="nationality"
                  className="block text-sm font-medium text-foreground mb-1"
                >
                  Nationality *
                </label>
                <input
                  id="nationality"
                  type="text"
                  value={formData.nationality}
                  onChange={(e) => update("nationality", e.target.value)}
                  placeholder="e.g. Indian"
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
                />
                {errors.nationality && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.nationality}
                  </p>
                )}
              </div>
            </div>
            <div>
              <p className="block text-sm font-medium text-foreground mb-1">
                Photo (Optional)
              </p>
              <label className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-dashed border-input bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors">
                <Upload size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {formData.photoName || "Click to upload photo"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    update("photoName", e.target.files?.[0]?.name ?? "")
                  }
                />
              </label>
            </div>
          </div>
        )}

        {/* Step 2: Identity */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard size={18} className="text-brand-orange" />
              <h2 className="font-semibold text-foreground">
                Identity Verification
              </h2>
            </div>
            <div>
              <p className="block text-sm font-medium text-foreground mb-2">
                ID Type *
              </p>
              <div className="flex gap-3">
                {(["aadhaar", "passport"] as const).map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => update("idType", type)}
                    className={`flex-1 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                      formData.idType === type
                        ? "bg-navy text-white border-navy"
                        : "bg-background text-foreground border-input hover:border-navy/50"
                    }`}
                  >
                    {type === "aadhaar" ? "Aadhaar Card" : "Passport"}
                  </button>
                ))}
              </div>
            </div>
            {formData.idType === "aadhaar" ? (
              <div>
                <p className="block text-sm font-medium text-foreground mb-1">
                  Aadhaar Number *
                </p>
                <input
                  type="text"
                  value={formData.aadhaarNumber}
                  onChange={(e) =>
                    update(
                      "aadhaarNumber",
                      e.target.value.replace(/\D/g, "").slice(0, 12),
                    )
                  }
                  placeholder="12-digit Aadhaar number"
                  maxLength={12}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm font-mono focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {formData.aadhaarNumber.length}/12 digits
                </p>
                {errors.aadhaarNumber && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.aadhaarNumber}
                  </p>
                )}
              </div>
            ) : (
              <div>
                <p className="block text-sm font-medium text-foreground mb-1">
                  Passport Number *
                </p>
                <input
                  type="text"
                  value={formData.passportNumber}
                  onChange={(e) =>
                    update("passportNumber", e.target.value.toUpperCase())
                  }
                  placeholder="e.g. A1234567"
                  maxLength={9}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm font-mono focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
                />
                {errors.passportNumber && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.passportNumber}
                  </p>
                )}
              </div>
            )}
            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <p className="text-xs text-blue-700 dark:text-blue-300">
                🔒 Your identity information is encrypted and stored securely.
                It will only be used for safety verification purposes.
              </p>
            </div>
          </div>
        )}

        {/* Step 3: Travel Info */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={18} className="text-brand-orange" />
              <h2 className="font-semibold text-foreground">
                Travel Information
              </h2>
            </div>
            <div>
              <p className="block text-sm font-medium text-foreground mb-1">
                Boarding Point *
              </p>
              <select
                value={formData.boardingPoint}
                onChange={(e) => update("boardingPoint", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
              >
                <option value="">Select boarding point</option>
                <optgroup label="✈ Airports">
                  {boardingPoints
                    .filter((b) => b.type === "Airport")
                    .map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                </optgroup>
                <optgroup label="🚂 Railway Stations">
                  {boardingPoints
                    .filter((b) => b.type === "Railway")
                    .map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                </optgroup>
              </select>
              {errors.boardingPoint && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.boardingPoint}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="block text-sm font-medium text-foreground mb-1">
                  Boarding Date *
                </p>
                <input
                  type="date"
                  value={formData.boardingDate}
                  onChange={(e) => update("boardingDate", e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
                />
                {errors.boardingDate && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.boardingDate}
                  </p>
                )}
              </div>
              <div>
                <p className="block text-sm font-medium text-foreground mb-1">
                  Return Date *
                </p>
                <input
                  type="date"
                  value={formData.returnDate}
                  onChange={(e) => update("returnDate", e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
                />
                {errors.returnDate && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.returnDate}
                  </p>
                )}
              </div>
            </div>
            <div>
              <p className="block text-sm font-medium text-foreground mb-1">
                Destination *
              </p>
              <select
                value={formData.destination}
                onChange={(e) => update("destination", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
              >
                <option value="">Select destination</option>
                {destinations.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name} ({d.state}) – {d.riskLevel} Risk
                  </option>
                ))}
              </select>
              {errors.destination && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.destination}
                </p>
              )}
            </div>
            {formData.destination && (
              <div className="p-3 rounded-lg bg-muted/40 border border-border text-xs text-muted-foreground">
                {(() => {
                  const dest = destinations.find(
                    (d) => d.name === formData.destination,
                  );
                  return dest ? (
                    <div className="space-y-1">
                      <p>
                        🏥 <strong>Hospital:</strong> {dest.nearbyHospital}
                      </p>
                      <p>
                        🚔 <strong>Police:</strong> {dest.nearbyPoliceStation}
                      </p>
                    </div>
                  ) : null;
                })()}
              </div>
            )}
            <div>
              <p className="block text-sm font-medium text-foreground mb-1">
                Travel Group Size
              </p>
              <input
                type="number"
                value={formData.groupSize}
                onChange={(e) => update("groupSize", e.target.value)}
                min="1"
                max="50"
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
              />
            </div>
          </div>
        )}

        {/* Step 4: Emergency Contact */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Phone size={18} className="text-brand-orange" />
              <h2 className="font-semibold text-foreground">
                Emergency Contact
              </h2>
            </div>
            <div>
              <p className="block text-sm font-medium text-foreground mb-1">
                Contact Name *
              </p>
              <input
                type="text"
                value={formData.emergencyName}
                onChange={(e) => update("emergencyName", e.target.value)}
                placeholder="Full name of emergency contact"
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
              />
              {errors.emergencyName && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.emergencyName}
                </p>
              )}
            </div>
            <div>
              <p className="block text-sm font-medium text-foreground mb-1">
                Mobile Number *
              </p>
              <input
                type="tel"
                value={formData.emergencyPhone}
                onChange={(e) =>
                  update(
                    "emergencyPhone",
                    e.target.value.replace(/\D/g, "").slice(0, 10),
                  )
                }
                placeholder="10-digit mobile number"
                maxLength={10}
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm font-mono focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
              />
              {errors.emergencyPhone && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.emergencyPhone}
                </p>
              )}
            </div>
            <div>
              <p className="block text-sm font-medium text-foreground mb-1">
                Relationship
              </p>
              <select
                value={formData.emergencyRelation}
                onChange={(e) => update("emergencyRelation", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition-colors"
              >
                {relationships.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
              <p className="text-xs text-orange-700 dark:text-orange-300">
                ⚠️ This contact will be notified immediately in case of any
                emergency or SOS alert triggered during your trip.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-border">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors"
            >
              <ChevronLeft size={16} /> Back
            </button>
          )}
          <div className="flex-1" />
          {currentStep < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy-light transition-colors"
            >
              Next <ChevronRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-brand-orange text-white text-sm font-medium hover:bg-brand-orange-light transition-colors"
            >
              <CheckCircle size={16} /> Generate Tourist ID
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
