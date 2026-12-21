/**
 * ============================================================================
 * BIOLIGHT MEDITECH — COMPREHENSIVE ICU SOLUTIONS
 * Offline Interactive Critical Care Touchscreen Application
 *
 * EDITABLE CONFIGURATION & CONTENT JSON
 * Update any object below to customize module copy, parameters, devices,
 * local brochure PDF paths, or QR image filenames without touching UI logic.
 * ============================================================================
 */

const EXHIBITION_CONFIG = {
  idleTimeoutMs: 60000, // 60 seconds before idle screensaver activates
  screensaverCycleMs: 5000 // 5 seconds per module highlight in screensaver
};

/**
 * Curated Highlight Sets cycled across the 4 floating HUD chips on the Home Attract Screen
 */
const SCREENSAVER_HUD_SETS = [
  [
    { title: "CNS ACTIVITY", sub: "BIS™ · 4-Ch EEG · rSO2", color: "orange" },
    { title: "ANYVIEW P SERIES", sub: "P22 / P18 / P15 / P12 / P1", color: "blue" },
    { title: "BIOFLUID™ SOLUTION", sub: "BioFusion P/S/M · UM100", color: "green" },
    { title: "HEMODYNAMICS", sub: "10-Ch IBP · Medis ICG · C.O.", color: "orange" }
  ],
  [
    { title: "DIAGNOSTIC GASES", sub: "EtCO2 · AG MAC · BioView C100", color: "blue" },
    { title: "CARDIAC & RM", sub: "12-Lead ECG · 27 ARR · Artema", color: "orange" },
    { title: "BIOVISION CMS", sub: "LAN / Wi-Fi · 64 Beds · HL7 Export", color: "green" },
    { title: "NMT & OXIMETRY", sub: "AMG/EMG · Masimo SpO2 · RRP", color: "blue" }
  ],
  [
    { title: "BIOFUSION P / S / M", sub: "TCI · PCA · BioLink Sync", color: "orange" },
    { title: "UM100 URINE MONITOR", sub: "Automated UOI · Net Gain", color: "green" },
    { title: "D800 HEMODIALYSIS", sub: "6 Built-In Safety Profiles", color: "orange" },
    { title: "RENAL FULL-CHAIN", sub: "PES Dialyzer · DF210 · RO", color: "blue" }
  ]
];

/**
 * 7 Clinical Modules (Pure English, aligned with Biolight clinical terminology)
 */
const CLINICAL_MODULES = [
  {
    id: "hemodynamics",
    number: "01",
    badgeLabel: "Hemodynamics",
    title: "Hemodynamics",
    shortSubtitle: "IBP / MAP / PPV / ICG / C.O. / rSO2",
    zoneLabel: "Vascular & Perfusion",
    hotspotCoords: { x: 342, y: 238 },
    heroImage: "./assets/hero-hemodynamics.jpg",
    heroObjectPosition: "center 14%",
    productVisual: {
      src: "./assets/prod-p-series.png",
      label: "AnyView P Series (P22 / P18 / P15 / P12 / P1)"
    },
    tagline:
      "Continuous, coordinated cardiovascular and vascular perfusion assessment for physiological equilibrium.",
    keyParameters: [
      "IBP (Up to 10 ch)",
      "MAP",
      "PPV",
      "ICP / CPP",
      "PAWP",
      "ICG (C.I., SV, SVR, SVRI, TFC, DO2I)",
      "C.O.",
      "rSO2"
    ],
    clinicalValue: [
      "Up to 10-channel Invasive Blood Pressure (IBP) monitoring with more accurate continuous MAP than NIBP, plus PPV and PAWP guidance.",
      "Non-invasive Impedance Cardiography (ICG) for painless, continuous Cardiac Output (C.O.) monitoring without invasive complications.",
      "Regional Oxygen Saturation (rSO2) to visualize tissue perfusion and resuscitation effects in real time."
    ],
    connectedDevices: [
      "AnyView P Series (P22 / P18 / P15 / P12 / P1 Transport)",
      "Medis ICG Module",
      "Masimo rSO2 Module",
      "Invasive Pressure & C.O. Modules"
    ],
    brochure: {
      pdfAvailable: true,
      pdfName: "Biolight_PMLS_Product_Catalogue.pdf",
      pdfPath: "./assets/Biolight_PMLS_Product_Catalogue.pdf",
      qrImagePath: "./assets/brochure-qr.png",
      summary:
        "Technical specifications for 10-channel IBP, Medis ICG non-invasive cardiac output, thermodilution C.O., and PAWP hemodynamic workflows."
    },
    gallery: [
      { src: "./assets/hemo-ibp.jpg", caption: "IBP — Up to 10-channel Invasive Blood Pressure, PPV & PAWP" },
      { src: "./assets/hemo-icg.jpg", caption: "ICG — Non-invasive Impedance Cardiography (Medis)" },
      { src: "./assets/hemo-co.jpg", caption: "C.O. — Thermodilution Cardiac Output Measurement" },
      { src: "./assets/hemo-rso2.jpg", caption: "rSO2 — Regional Oxygen Saturation (Masimo)" }
    ]
  },
  {
    id: "diagnostic-gases",
    number: "02",
    badgeLabel: "Diagnostic Gases",
    title: "Diagnostic Gases",
    shortSubtitle: "EtCO2 / O2 / AG (MAC)",
    zoneLabel: "Upper Airway & Gas Exchange",
    hotspotCoords: { x: 270, y: 122 },
    heroImage: "./assets/hero-diagnostic-gases.jpg",
    heroObjectPosition: "center 14%",
    productVisual: {
      src: "./assets/prod-icu-banner.jpg",
      label: "AnyView P Series & BioView C100 Airway Ecosystem"
    },
    tagline:
      "Comprehensive airway gas analysis and 720P HD airway visualization supporting ventilation safety and precise anesthetic titration.",
    keyParameters: [
      "EtCO2 (Mainstream / Sidestream / Microflow)",
      "awRR",
      "O2",
      "AG (Anesthesia Gas)",
      "MAC",
      "ENF / ISO / DES / SEV / HAL",
      "N2O",
      "Airway Visualization (BioView C100)"
    ],
    clinicalValue: [
      "Flexible Mainstream, Sidestream, and Microflow EtCO2 monitoring suitable for Adult, Pediatric, and Neonatal patients.",
      "Real-time Minimum Alveolar Concentration (MAC) measurement across volatile anesthetic agents (Enflurane, Isoflurane, Desflurane, Sevoflurane, Halothane).",
      "BioView C100 Video Laryngoscope delivers 720P HD imaging (≥66° FOV, IP67 waterproof, 3.5\" touchscreen) for confident routine and difficult intubation."
    ],
    connectedDevices: [
      "AnyView P Series (P22 / P18 / P15 / P12 / P1)",
      "Mainstream / Sidestream / Microflow CO2 Modules",
      "Multi-Gas (AG) Analyzer Module",
      "BioView C100 Video Laryngoscope"
    ],
    brochure: {
      pdfAvailable: true,
      pdfName: "Biolight_PMLS_Product_Catalogue.pdf",
      pdfPath: "./assets/Biolight_PMLS_Product_Catalogue.pdf",
      qrImagePath: "./assets/brochure-qr.png",
      summary:
        "Detailed specifications covering Mainstream, Sidestream, and Microflow capnography, Multi-Gas (AG) MAC monitoring, and BioView C100 Video Laryngoscope."
    },
    gallery: [
      { src: "./assets/gas-etco2.jpg", caption: "EtCO2 — Mainstream, Sidestream & Microflow Capnography" },
      { src: "./assets/gas-ag.jpg", caption: "AG — Multi-Agent Anesthesia Gas & MAC Monitoring" }
    ]
  },
  {
    id: "cardiac-respiratory",
    number: "03",
    badgeLabel: "Cardiac & Respiratory",
    title: "Cardiac Monitoring & Respiratory Mechanics",
    shortSubtitle: "12-Lead ECG / ARR / ST / QT / RM",
    zoneLabel: "Thoracic Cardiopulmonary",
    hotspotCoords: { x: 274, y: 216 },
    heroImage: "./assets/hero-cardiac-respiratory.jpg",
    heroObjectPosition: "center 14%",
    productVisual: {
      src: "./assets/prod-p-series.png",
      label: "AnyView P Series — 12-Lead ECG & Artema RM"
    },
    tagline:
      "Precision multi-lead cardiac diagnostics paired with continuous spirometry and respiratory mechanics.",
    keyParameters: [
      "3 / 5 / 6 / 12-Lead ECG",
      "27 Arrhythmia Types",
      "ST Graphic & ST View",
      "QT / QTc (4 Formulas)",
      "RM (Flow, Paw, Vol)",
      "PV / FV Loops",
      "PEEP / PIP / Pplat / Compl / Resi",
      "EWS & GCS"
    ],
    clinicalValue: [
      "Multi-lead, multi-parameter algorithm suite featuring 27 arrhythmia types, QT/QTc View, Visualizing AlarmView, ST Graphic/View, and EWS & GCS scoring.",
      "Continuous, non-invasive Respiratory Mechanics (RM) monitoring via Artema Flow Sensor with Flow, Paw, and Vol waveforms plus PV/FV Loops.",
      "Essential pulmonary function evaluation for mechanically ventilated ICU patients."
    ],
    connectedDevices: [
      "AnyView P Series (P22 / P18 / P15 / P12 / P1)",
      "12-Lead ECG Module",
      "Artema Technology RM Module",
      "ICU Ventilator Interface"
    ],
    brochure: {
      pdfAvailable: true,
      pdfName: "Biolight_PMLS_Product_Catalogue.pdf",
      pdfPath: "./assets/Biolight_PMLS_Product_Catalogue.pdf",
      qrImagePath: "./assets/brochure-qr.png",
      summary:
        "Clinical overview of 27-type arrhythmia detection, ST/QTc diagnostics, Visualizing AlarmView, EWS/GCS scoring, and Artema Respiratory Mechanics."
    },
    gallery: [
      { src: "./assets/cardiac-alg.jpg", caption: "Cardiac — 27 Arrhythmia Types, QT/QTc, ST View, AlarmView & EWS" },
      { src: "./assets/cardiac-rm.jpg", caption: "RM — Continuous Respiratory Mechanics & PV/FV Loops (Artema)" }
    ]
  },
  {
    id: "cns-activity",
    number: "04",
    badgeLabel: "CNS Activity",
    title: "CNS Activity Monitoring",
    shortSubtitle: "BIS™ / Multi-Channel EEG / rSO2",
    zoneLabel: "Cerebral Cortex",
    hotspotCoords: { x: 270, y: 74 },
    heroImage: "./assets/hero-cns-activity.jpg",
    heroObjectPosition: "center 14%",
    productVisual: {
      src: "./assets/prod-icu-banner.jpg",
      label: "Integrated Neuro-Monitoring — BIS™ / EEG / rSO2"
    },
    tagline:
      "Integrated depth-of-anesthesia, cortical EEG, and cerebral oxygenation monitoring for neuroprotection.",
    keyParameters: [
      "BIS™ (SQI, EMG, SR, SEF)",
      "Multi-Channel EEG (Fp1, Fp2, T3, T4)",
      "rSO2 (Bilateral Forehead)",
      "BL / ΔBL / AUC"
    ],
    clinicalValue: [
      "BIS™ monitoring helps reduce hypnotic anesthetic usage, decrease intraoperative awareness, accelerate wake-up and extubation, and shorten PACU stays.",
      "Electroencephalography (EEG) with automated Sensor Check assists in detecting seizures, encephalopathy, stroke, and head-injury brain dysfunction.",
      "Cerebral rSO2 monitoring evaluates cerebral perfusion and reduces cerebral hypoxia incidence in surgery, shock, and trauma."
    ],
    connectedDevices: [
      "AnyView P Series (P22 / P18 / P15 / P12 / P1)",
      "BIS™ Depth-of-Anesthesia Module",
      "Biolight 4-Channel EEG Module",
      "Masimo rSO2 Cerebral Oximetry"
    ],
    brochure: {
      pdfAvailable: true,
      pdfName: "Biolight_PMLS_Product_Catalogue.pdf",
      pdfPath: "./assets/Biolight_PMLS_Product_Catalogue.pdf",
      qrImagePath: "./assets/brochure-qr.png",
      summary:
        "Neuro-monitoring solutions integrating BIS™ depth-of-anesthesia indexing, 4-channel EEG with impedance check, and Masimo cerebral rSO2."
    },
    gallery: [
      { src: "./assets/cns-eeg.jpg", caption: "EEG — 4-Channel Cortical Monitoring & Sensor Check" },
      { src: "./assets/cns-bis.jpg", caption: "BIS™ — Depth of Anesthesia Index (SQI, EMG, SR, SEF)" },
      { src: "./assets/cns-rso2.jpg", caption: "rSO2 — Bilateral Cerebral Oxygenation Monitoring" }
    ]
  },
  {
    id: "nmt-oximetry",
    number: "05",
    badgeLabel: "NMT & Pulse Oximetry",
    title: "Neuromuscular Transmission Monitoring & Pulse Oximetry",
    shortSubtitle: "NMT (AMG/EMG) / SpO2 / Rainbow / RRP",
    zoneLabel: "Peripheral Nerve & Oximetry",
    hotspotCoords: { x: 152, y: 360 },
    heroImage: "./assets/hero-nmt-oximetry.jpg",
    heroObjectPosition: "center 16%",
    productVisual: {
      src: "./assets/prod-p-series.png",
      label: "AnyView P Series — NMT (AMG/EMG) & Masimo SpO2"
    },
    tagline:
      "Quantitative neuromuscular blockade tracking combined with motion-tolerant pulse oximetry and plethysmography.",
    keyParameters: [
      "NMT (TOF, DB, PTC, TWI, TET, SMC)",
      "AMG & EMG Modes",
      "SpO2 (Masimo / Rainbow)",
      "PR / PI / Pleth",
      "RRP (Respiration Rate from Pleth)",
      "Neonatal OCRG"
    ],
    clinicalValue: [
      "Dual AMG (Acceleromyography) and EMG (Electromyography) NMT guides accurate neuromuscular blocking drug dosing, intubation readiness, and full recovery prior to extubation.",
      "Biolight P Series derives Respiration Rate from the Pleth (RRP) directly from the oximeter sensor.",
      "Masimo SpO2 delivers accurate oxygenation even during motion, with dedicated Single SpO2 and Oxygen Cardio Respirogram (OCRG) views for neonates."
    ],
    connectedDevices: [
      "AnyView P Series (P22 / P18 / P15 / P12 / P1)",
      "Biolight NMT Module (AMG / EMG)",
      "Masimo SpO2 & Rainbow SET®"
    ],
    brochure: {
      pdfAvailable: true,
      pdfName: "Biolight_PMLS_Product_Catalogue.pdf",
      pdfPath: "./assets/Biolight_PMLS_Product_Catalogue.pdf",
      qrImagePath: "./assets/brochure-qr.png",
      summary:
        "Datasheet on quantitative NMT (TOF, PTC, DBS) with AMG/EMG sensing, Masimo SET® motion-tolerant SpO2, RRP, and neonatal OCRG."
    },
    gallery: [
      { src: "./assets/nmt-amg-emg.jpg", caption: "NMT — Dual AMG & EMG Neuromuscular Transmission (TOF)" },
      { src: "./assets/nmt-rrp.jpg", caption: "RRP — Respiration Rate Derived from Pleth Waveform" },
      { src: "./assets/nmt-neonate-spo2.jpg", caption: "Masimo SpO2 & Neonatal Oxygen Cardio Respirogram (OCRG)" }
    ]
  },
  {
    id: "biofluid",
    number: "06",
    badgeLabel: "BioFluid™ Balance",
    title: "BioFluid™ - Body Fluid Balance",
    shortSubtitle: "Automated I/O / Net Gain / UOI / 72h Trends",
    zoneLabel: "Fluid Balance & Output",
    hotspotCoords: { x: 270, y: 362 },
    heroImage: "./assets/hero-biofluid.png",
    heroObjectPosition: "center 12%",
    productVisual: {
      src: "./assets/prod-biofluid-diagram.png",
      label: "BioFluid™ — P Series + UM100 + BioFusion P / S / M",
      contain: true
    },
    tagline:
      "BioFluid transforms raw infusion and urine data into actionable insights, making fluid balance management visual, intuitive, and reliable.",
    keyParameters: [
      "Fluid I/O Balance",
      "Net Gain (mL)",
      "UOI (Urine Output Index)",
      "PPV & CVP Fluid Responsiveness",
      "Fluid Relative Trends (72h)",
      "Alarm Statistics (72h)"
    ],
    clinicalValue: [
      "Connects P Series Patient Monitor, BioFusion P, S & M Series infusion & syringe pumps, and UM100 Urine Monitor via BioLink to eliminate manual paper charting.",
      "Unified BioFluid™ View and BioFluid™ Trends correlate drug infusions (TCI / PCA / Drug Library), UOI, PPV, CVP, ART, HR, and SpO2 over 72 hours.",
      "Enables rapid clinical evaluation of fluid balance, fluid responsiveness, and critical care decisions at a glance."
    ],
    connectedDevices: [
      "AnyView P Series (BioFluid™ View & Trends)",
      "BioFusion P / S / M Series Infusion & Syringe Pumps",
      "UM100 Urine Output Monitor",
      "DS100 Docking Station & BioLink"
    ],
    brochure: {
      pdfAvailable: true,
      pdfName: "Biolight_PMLS_Product_Catalogue.pdf",
      pdfPath: "./assets/Biolight_PMLS_Product_Catalogue.pdf",
      qrImagePath: "./assets/brochure-qr.png",
      summary:
        "Automated ICU fluid management connecting BioFusion P300 infusion pumps and UM100 urine output via BioLink into AnyView P Series BioFluid™ View & Trends."
    },
    gallery: [
      { src: "./assets/biofluid-icu-scene.jpg", caption: "BioFluid™ Bedside Clinical Setup — AnyView P Series, BioFusion Pump Stack & UM100 Connected via BioLink" },
      { src: "./assets/prod-biofluid-ecosystem.png", caption: "BioFluid™ Ecosystem — Patient Monitor, BioFusion Pumps & UM100 Urine Monitor" },
      { src: "./assets/biofluid-overview.jpg", caption: "AnyView P22 — BioFluid™ Balance, Input/Output & Fluid Responsiveness" },
      { src: "./assets/biofluid-trends.jpg", caption: "BioFluid™ View & 72h Trends with Alarm Statistics" }
    ]
  },
  {
    id: "renal-care",
    number: "07",
    badgeLabel: "Renal Care",
    title: "Renal Care",
    shortSubtitle: "D800 Series / Full-Spectrum Renal Care",
    zoneLabel: "Full-Spectrum Renal Care",
    hotspotCoords: { x: 298, y: 288 },
    heroImage: "./assets/hero-renal-care.png",
    heroObjectPosition: "right 12%",
    productVisual: {
      src: "./assets/prod-d800-clean.png?v=4",
      label: "D800 Series Hemodialysis (Standalone Line)",
      contain: true
    },
    tagline:
      "Dedicated standalone hemodialysis and blood purification line maintaining fluid, electrolyte, and acid-base homeostasis independently of bedside monitoring.",
    keyParameters: [
      "Six Built-in Profiles (Na+, UF, Flow, Temperature, Bicarbonate, Heparin)",
      "UF Goal & UF Rate",
      "Blood Flow Rate",
      "Kt/V Adequacy"
    ],
    clinicalValue: [
      "Supports core renal functions: metabolic waste excretion, blood pressure and fluid regulation, and acid-base/electrolyte homeostasis.",
      "Six Built-in Treatment Profiles (Na+, UF, Flow, Temperature, Bicarbonate, Heparin) enhance therapy safety, precision, and clinical efficiency.",
      "Operates as Biolight's standalone Renal Care full-chain portfolio spanning hemodialysis machines, PES dialyzers, DF210 filters, and RO water systems."
    ],
    connectedDevices: [
      "Biolight D800 Series Hemodialysis Machine (D800 / D800H / D80)",
      "PES Dialyzers & DF210 Dialysis Fluid Filters",
      "RO Water Plant, Concentrates & Disinfectants"
    ],
    brochure: {
      pdfAvailable: true,
      pdfName: "D800_Serie_Brochure2025-12-22.pdf",
      pdfPath: "./assets/D800_Serie_Brochure2025-12-22.pdf",
      qrImagePath: "./assets/brochure-qr.png",
      summary:
        "Complete D800 Series Hemodialysis brochure detailing Six Built-in Profiles (Na+, UF, Flow, Temperature, Bicarbonate, Heparin) and renal therapy safety."
    },
    gallery: [
      { src: "./assets/renal-d800.png", caption: "D800 Series Hemodialysis Machine & Six Built-In Profiles" }
    ]
  }
];

/**
 * 4 Connected Nodes for ICU Workflow View (BioFluid Bedside Solution -> BioVision CMS)
 */
const WORKFLOW_NODES = {
  "monitor-hub": {
    id: "monitor-hub",
    role: "BEDSIDE CORE HUB",
    title: "AnyView P Series Patient Monitor",
    heroImage: "./assets/wf-icon-p22.png?v=4",
    heroFit: "contain",
    heroPosition: "right center",
    tagline:
      "Bedside hub uniting BioFusion P / S / M infusion pumps and UM100 urine monitoring via BioLink to form BioFluid™, streaming complete patient data to BioVision CMS over LAN / Wi-Fi via BLT Private Protocol.",
    streams: [
      "BioFusion Intake via BioLink",
      "UM100 UOI via BioLink",
      "BioFluid™ View & 72h Trends",
      "10-ch IBP & 12-Lead ECG / RM",
      "LAN / Wi-Fi to BioVision CMS",
      "BLT Private Protocol"
    ],
    benefits: [
      "Combines with BioFusion P / S / M pumps and UM100 urine monitoring to establish the integrated BioFluid™ closed-loop fluid balance solution.",
      "Correlates infusion rates and urine output directly against PPV, CVP, ART, and HR across a 72-hour bedside window.",
      "Transmits unified vital signs, waveforms, alarms, and fluid balance charts over wired LAN or Wi-Fi via BLT Private Protocol directly to BioVision CMS."
    ],
    relatedModules: ["hemodynamics", "cardiac-respiratory", "cns-activity", "biofluid"],
    brochureAction: {
      type: "module-modal",
      label: "View BioFluid™ Visuals & QR",
      moduleId: "biofluid"
    }
  },
  biofusion: {
    id: "biofusion",
    role: "INPUT CHANNEL · BIOFLUID™",
    title: "BioFusion P / S / M Series",
    heroImage: "./assets/wf-icon-biofusion.png?v=4",
    heroFit: "contain",
    heroPosition: "right center",
    tagline:
      "BioFusion P, S & M Series syringe and volumetric infusion pumps (P300 / P300 Neo / P300 Ex / P300 Pro, P500, S300, S500, M Series) streaming intake into AnyView P Series via BioLink.",
    streams: [
      "BioFusion P / S / M Series",
      "DS100 Docking & BioLink",
      "Target-Controlled Infusion (TCI)",
      "Patient-Controlled Analgesia (PCA)",
      "Real-Time Rate & VTBI Stream"
    ],
    benefits: [
      "Streams live infusion rate, drug library parameters, and cumulative VTBI directly into AnyView P Series through BioLink.",
      "Smart infusion alerts (Syringe Near Empty) and safety limits synchronize with bedside monitor alarm views.",
      "Eliminates manual intake charting as a core pillar of the BioFluid™ bedside solution."
    ],
    relatedModules: ["biofluid", "hemodynamics"],
    brochureAction: {
      type: "module-modal",
      label: "View BioFluid™ Visuals & QR",
      moduleId: "biofluid"
    }
  },
  "biofluid-system": {
    id: "biofluid-system",
    role: "OUTPUT CHANNEL · BIOFLUID™",
    title: "UM100 Urine Monitor",
    heroImage: "./assets/wf-icon-um100.png?v=4",
    heroFit: "contain",
    heroPosition: "right center",
    tagline:
      "Continuous automated urine output monitoring (UM100) connected via BioLink to AnyView P Series, powering real-time Urine Output Index (UOI) and Net Gain calculations.",
    streams: [
      "Continuous UOI Waveform",
      "Hourly & Cumulative Urine Output",
      "BioLink Sync to P Series",
      "Automated Net Gain (Input − Output)"
    ],
    benefits: [
      "Replaces manual measuring cylinders and paper clipboards with precision automated bedside urine output tracking.",
      "Pairs Urine Output Index (UOI) trends with BioFusion intake, PPV, and CVP on AnyView P Series to guide fluid responsiveness.",
      "Automatically forwards hourly output and Net Gain balances through AnyView P Series to BioVision CMS, and onward to EMR via Standard HL7."
    ],
    relatedModules: ["biofluid", "hemodynamics"],
    brochureAction: {
      type: "module-modal",
      label: "View BioFluid™ Visuals & QR",
      moduleId: "biofluid"
    }
  },
  biolink: {
    id: "biolink",
    role: "ONE HUB · MULTIPLE DEVICES",
    title: "BioLink — 4-Port Connectivity Hub",
    heroImage: "./assets/wf-icon-biolink.png",
    heroFit: "contain",
    heroPosition: "right center",
    tagline:
      "BioLink enables real-time data transmission between compatible medical devices and Biolight patient monitors, bringing clinical data together to support integrated patient monitoring.",
    streams: [
      "Real-Time Data Transfer",
      "RJ45 Connector (4-Port)",
      "Multi-Device Compatibility",
      "Infusion & Syringe Pumps",
      "Urine Monitor (UM100)",
      "Ventilator & Anesthesia Machine"
    ],
    benefits: [
      "Consolidated Parameter Display: View parameters from connected medical devices directly on the Biolight patient monitor.",
      "Multi-Device Connectivity: 4-port RJ45 communication hub connecting compatible devices across infusion, urine, ventilator, and anesthesia categories.",
      "Simplified Data Visibility: Access connected multi-brand device parameters from a single bedside monitoring screen."
    ],
    compatibleBrands: [
      {
        brand: "Biolight",
        models: "Syringe Pump: S300, P300 · Infusion Pump: S500, P500 · Urine Monitor: UM100"
      },
      {
        brand: "Löwenstein Medical",
        models: "Anesthesia: LeonPlus, Leon · Ventilator: Leoni Plus series, Charisma, NI60, ELISA series"
      },
      {
        brand: "Penlon",
        models: "Anesthesia Machine: Prima 460"
      }
    ],
    compatibleNote:
      "More to come — Designed for all brands connectivity. Ready for development, open for cooperation.",
    relatedModules: ["biofluid", "cardiac-respiratory", "diagnostic-gases", "hemodynamics"],
    brochureAction: {
      type: "image",
      label: "View BioLink Brochure",
      badge: "BIOLINK V2-2026 BROCHURE",
      title: "BioLink — Seamless Interconnectivity",
      src: "./assets/brochure-biolink.jpg"
    }
  },
  "central-station": {
    id: "central-station",
    role: "ENTERPRISE CMS & IT",
    title: "BioVision Central Monitoring System",
    heroImage: "./assets/prod-biovision.png?v=4",
    heroFit: "contain",
    heroPosition: "right center",
    tagline:
      "Centralized surveillance (BioStation, BioViewer, BioMobile Viewer) receiving bedside monitor data over LAN / Wi-Fi via BLT Private Protocol for up to 64 beds, with Standard HL7 export to HIS, EMR, PICIS, and PDMS.",
    streams: [
      "LAN / Wi-Fi (BLT Private Protocol)",
      "Up to 64 Devices (P / S / NM / A / Q)",
      "1–4 Screens (36–64 Beds)",
      "240h Full Disclosure & Trends",
      "1000 Alarm Events & 300 Patients",
      "Standard HL7 → HIS / EMR / PICIS / PDMS"
    ],
    benefits: [
      "Receives continuous bedside telemetry over LAN or Wi-Fi using BLT Private Protocol (up to 36 beds on 1–2 screens or 64 beds on 3–4 screens).",
      "Stores 240 hours of full-disclosure waveforms and trends, 1000 NIBP / 720 C.O. / 1000 alarm events, 48h OxyCRG, and 300 discharged patient records.",
      "Supports Night, Privacy, and Standby modes and exports standardized HL7 data from BioVision CMS to HIS, EMR, PICIS, and PDMS."
    ],
    relatedModules: ["cardiac-respiratory", "biofluid", "hemodynamics"],
    brochureAction: {
      type: "qr-modal",
      label: "Scan Digital Catalog QR"
    }
  }
};

/**
 * Standalone Blood Purification Full-Chain Products (Separate from Bedside Monitor)
 */
const RENAL_CHAIN_PRODUCTS = [
  {
    id: "hd-machine",
    category: "EQUIPMENT",
    name: "Hemodialysis Machine",
    image: "./assets/renal-chain-hd.png?v=4",
    summary:
      "Flagship D800 Series (D800 / D800H / D80) hemodialysis platforms engineered with German R&D standards and Six Built-in Safety Profiles.",
    highlights: ["Six Built-in Profiles", "Online Kt/V", "Standalone Renal Unit"]
  },
  {
    id: "pd-machine",
    category: "EQUIPMENT",
    name: "Peritoneal Dialysis Machine",
    image: "./assets/renal-chain-pd.png?v=4",
    summary:
      "Automated peritoneal dialysis cycler providing gentle, flexible home and inpatient renal replacement therapy with intuitive touchscreen guidance.",
    highlights: ["Automated PD Cycler", "Precision Dwell Control", "Touch UI"]
  },
  {
    id: "dialyzer",
    category: "CONSUMABLES",
    name: "PES Membrane Dialyzer",
    image: "./assets/renal-chain-dialyzer.png?v=4",
    summary:
      "High-flux and low-flux hollow-fiber PES membrane dialyzers produced at scale with superior biocompatibility and middle-molecule clearance.",
    highlights: ["High-Flux F18H / NX-190", "PES Membrane", "Made in Germany & China"]
  },
  {
    id: "fluid-filter",
    category: "CONSUMABLES",
    name: "DF210 Dialysis Fluid Filter",
    image: "./assets/renal-chain-filter.png?v=4",
    summary:
      "Ultrapure endotoxin and pyrogen retention filter delivering safe sterile-pathway dialysate for high-flux and HDF treatments.",
    highlights: ["Model DF210", "Endotoxin Retention", "Ultrapure Dialysate"]
  },
  {
    id: "concentrate",
    category: "CONSUMABLES",
    name: "Hemodialysis Concentrate",
    image: "./assets/renal-chain-concentrate.png?v=4",
    summary:
      "Acid liquid concentrate and B-powder formulations quality-controlled for accurate electrolyte conductivity and bicarbonate balance.",
    highlights: ["Acid Liquid & Powder", "A / B Formulas", "High Purity"]
  },
  {
    id: "ro-water",
    category: "SYSTEM",
    name: "RO Osmosis Water Plant",
    image: "./assets/renal-chain-ro.png?v=4",
    summary:
      "Dual-pass reverse osmosis water purification system ensuring reliable, bacteriologically controlled dialysis center water supply.",
    highlights: ["Dual-Pass RO", "Automated Sanitization", "Dialysis Center Scale"]
  },
  {
    id: "disinfectant",
    category: "CONSUMABLES",
    name: "Citric Acid Disinfectant",
    image: "./assets/renal-chain-disinfectant.png?v=4",
    summary:
      "Biolight 50% citric acid thermal-chemical disinfectant formulated to decalcify and sanitize hemodialysis fluid pathways safely.",
    highlights: ["50% Citric Acid", "Thermal Descaling", "Machine Protection"]
  },
  {
    id: "fistula-needle",
    category: "CONSUMABLES",
    name: "A.V. Fistula Needle",
    image: "./assets/renal-chain-needle.png?v=4",
    summary:
      "Precision ultra-thin-wall arteriovenous fistula needles with siliconized bevel geometry and rotatable color-coded wings.",
    highlights: ["Minimal Puncture Trauma", "Color-Coded Wings", "Smooth Blood Flow"]
  },
  {
    id: "blood-line",
    category: "CONSUMABLES",
    name: "Extracorporeal Blood Line",
    image: "./assets/renal-chain-bloodline.png?v=4",
    summary:
      "DEHP-free medical-grade extracorporeal blood tubing sets with anti-kink pump segments and secure Luer-lock drip chambers.",
    highlights: ["Low Priming Volume", "DEHP-Free Option", "Precision Pump Segment"]
  }
];

/* ============================================================================
 * APPLICATION STATE & DOM REFERENCES
 * ============================================================================ */

const state = {
  activeView: "body",
  activeModuleId: CLINICAL_MODULES[0].id,
  activeWorkflowId: "monitor-hub",
  activeRenalProductId: RENAL_CHAIN_PRODUCTS[0].id,
  modalOpen: false,
  modalTab: "visuals",
  galleryIndex: 0,
  screensaverActive: false,
  screensaverIndex: 0,
  screensaverHudSetIndex: 0
};

let idleTimerId = null;
let screensaverIntervalId = null;
let panelUpdateTimerId = null;

const dom = {
  btnLogoHome: document.getElementById("btn-logo-home"),
  btnViewBody: document.getElementById("btn-view-body"),
  btnViewWorkflow: document.getElementById("btn-view-workflow"),
  btnViewRenal: document.getElementById("btn-view-renal"),
  btnHeaderQr: document.getElementById("btn-header-qr"),
  btnFullscreen: document.getElementById("btn-fullscreen"),
  viewBody: document.getElementById("view-body"),
  viewWorkflow: document.getElementById("view-workflow"),
  viewRenal: document.getElementById("view-renal"),
  btnJumpRenalLine: document.getElementById("btn-jump-renal-line"),
  btnRenalQr: document.getElementById("btn-renal-qr"),
  renalChainGrid: document.getElementById("renal-chain-grid"),
  renalDetailImg: document.getElementById("renal-detail-img"),
  renalDetailCat: document.getElementById("renal-detail-cat"),
  renalDetailName: document.getElementById("renal-detail-name"),
  renalDetailSummary: document.getElementById("renal-detail-summary"),
  renalDetailHighlights: document.getElementById("renal-detail-highlights"),

  moduleCardList: document.getElementById("module-card-list"),
  hotspotGroups: Array.from(document.querySelectorAll(".hotspot-group")),
  organLayers: Array.from(document.querySelectorAll(".organ-layer")),

  detailPanel: document.getElementById("detail-panel"),
  detailHeroImg: document.getElementById("detail-hero-img"),
  detailBadge: document.getElementById("detail-badge"),
  detailZone: document.getElementById("detail-zone"),
  detailTitle: document.getElementById("detail-title"),
  detailTagline: document.getElementById("detail-tagline"),
  detailParameters: document.getElementById("detail-parameters"),
  detailClinicalValue: document.getElementById("detail-clinical-value"),
  detailDevices: document.getElementById("detail-devices"),
  detailProductCard: document.getElementById("detail-product-card"),
  detailProductImg: document.getElementById("detail-product-img"),
  detailProductLabel: document.getElementById("detail-product-label"),
  btnBrochure: document.getElementById("btn-brochure"),

  wfNodes: Array.from(document.querySelectorAll(".wf-node")),
  wfDetailPanel: document.getElementById("wf-detail-panel"),
  wfHeroImg: document.getElementById("wf-hero-img"),
  wfDetailRole: document.getElementById("wf-detail-role"),
  wfDetailTitle: document.getElementById("wf-detail-title"),
  wfDetailTagline: document.getElementById("wf-detail-tagline"),
  wfDetailStreams: document.getElementById("wf-detail-streams"),
  wfDetailBenefits: document.getElementById("wf-detail-benefits"),
  wfCompatCard: document.getElementById("wf-compat-card"),
  wfCompatList: document.getElementById("wf-compat-list"),
  wfDetailModules: document.getElementById("wf-detail-modules"),
  wfBrochureBtn: document.getElementById("wf-brochure-btn"),
  wfBrochureLabel: document.getElementById("wf-brochure-label"),
  btnRenalVisuals: document.getElementById("btn-renal-visuals"),
  brochureViewerModal: document.getElementById("brochure-viewer-modal"),
  bvBadge: document.getElementById("bv-badge"),
  bvTitle: document.getElementById("bv-title"),
  bvStage: document.getElementById("bv-stage"),
  bvImg: document.getElementById("bv-img"),
  bvZoomBtn: document.getElementById("bv-zoom-btn"),
  bvCloseBtn: document.getElementById("bv-close-btn"),

  modalBackdrop: document.getElementById("brochure-modal"),
  modalClose: document.getElementById("modal-close"),
  modalDoneBtn: document.getElementById("modal-done-btn"),
  modalBadge: document.getElementById("modal-badge"),
  modalTitle: document.getElementById("modal-title"),
  tabBtnVisuals: document.getElementById("tab-btn-visuals"),
  tabBtnBrochure: document.getElementById("tab-btn-brochure"),
  tabPanelVisuals: document.getElementById("tab-panel-visuals"),
  tabPanelBrochure: document.getElementById("tab-panel-brochure"),
  galleryImg: document.getElementById("gallery-img"),
  galleryPrev: document.getElementById("gallery-prev"),
  galleryNext: document.getElementById("gallery-next"),
  galleryCounter: document.getElementById("gallery-counter"),
  galleryCaption: document.getElementById("gallery-caption"),
  modalDesc: document.getElementById("modal-desc"),
  modalPdfName: document.getElementById("modal-pdf-name"),
  modalPdfPath: document.getElementById("modal-pdf-path"),
  modalPdfLink: document.getElementById("modal-pdf-link"),

  qrQuickModal: document.getElementById("qr-quick-modal"),
  qrQuickClose: document.getElementById("qr-quick-close"),
  qrQuickDone: document.getElementById("qr-quick-done"),
  btnOpenContactWall: document.getElementById("btn-open-contact-wall"),
  contactWallModal: document.getElementById("contact-wall-modal"),
  contactWallFrame: document.getElementById("contact-wall-frame"),

  screensaver: document.getElementById("screensaver"),
  ssOrganBeacon: document.getElementById("ss-organ-beacon"),
  ssFloatChips: Array.from(document.querySelectorAll(".ss-float-chip")),
  ssSpotlight: document.getElementById("ss-spotlight"),
  ssModIndex: document.getElementById("ss-mod-index"),
  ssModHero: document.getElementById("ss-mod-hero"),
  ssModTitle: document.getElementById("ss-mod-title"),
  ssModTagline: document.getElementById("ss-mod-tagline"),
  ssModParams: document.getElementById("ss-mod-params"),
  ssProgressBar: document.getElementById("ss-progress-bar")
};

/* ============================================================================
 * RENDERING HELPERS
 * ============================================================================ */

function getModuleById(id) {
  return CLINICAL_MODULES.find((mod) => mod.id === id) || CLINICAL_MODULES[0];
}

function renderModuleCards() {
  const fragment = document.createDocumentFragment();

  CLINICAL_MODULES.forEach((mod) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "module-card";
    btn.dataset.module = mod.id;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(mod.id === state.activeModuleId));
    if (mod.id === state.activeModuleId) {
      btn.classList.add("is-active");
    }

    const numSpan = document.createElement("span");
    numSpan.className = "module-num";
    numSpan.textContent = mod.number;

    const textWrap = document.createElement("span");
    textWrap.className = "module-card-text";

    const titleSpan = document.createElement("span");
    titleSpan.className = "module-card-title";
    titleSpan.textContent = mod.title;

    const subSpan = document.createElement("span");
    subSpan.className = "module-card-sub";
    subSpan.textContent = mod.shortSubtitle;

    textWrap.appendChild(titleSpan);
    textWrap.appendChild(subSpan);

    const arrowSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    arrowSvg.setAttribute("viewBox", "0 0 20 20");
    arrowSvg.setAttribute("fill", "none");
    arrowSvg.setAttribute("aria-hidden", "true");
    arrowSvg.classList.add("module-arrow");

    const arrowPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    arrowPath.setAttribute("d", "M7.5 4.5L13 10L7.5 15.5");
    arrowPath.setAttribute("stroke", "currentColor");
    arrowPath.setAttribute("stroke-width", "1.8");
    arrowPath.setAttribute("stroke-linecap", "round");
    arrowPath.setAttribute("stroke-linejoin", "round");
    arrowSvg.appendChild(arrowPath);

    btn.appendChild(numSpan);
    btn.appendChild(textWrap);
    btn.appendChild(arrowSvg);

    btn.addEventListener("click", () => {
      selectModule(mod.id);
    });

    fragment.appendChild(btn);
  });

  dom.moduleCardList.innerHTML = "";
  dom.moduleCardList.appendChild(fragment);
}

function updateDetailPanelContent(mod) {
  if (dom.detailHeroImg && mod.heroImage) {
    dom.detailHeroImg.src = mod.heroImage;
    dom.detailHeroImg.alt = `${mod.title} 3D clinical illustration`;
    dom.detailHeroImg.style.objectPosition = mod.heroObjectPosition || "center 14%";
  }

  dom.detailBadge.textContent = mod.badgeLabel || mod.title;
  dom.detailZone.textContent = mod.zoneLabel;
  dom.detailTitle.textContent = mod.title;
  dom.detailTagline.textContent = mod.tagline;

  dom.detailParameters.innerHTML = "";
  mod.keyParameters.forEach((param) => {
    const chip = document.createElement("span");
    chip.className = "param-chip";
    chip.textContent = param;
    dom.detailParameters.appendChild(chip);
  });

  dom.detailClinicalValue.innerHTML = "";
  mod.clinicalValue.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    dom.detailClinicalValue.appendChild(li);
  });

  dom.detailDevices.innerHTML = "";
  mod.connectedDevices.forEach((dev) => {
    const pill = document.createElement("div");
    pill.className = "device-pill";
    pill.textContent = dev;
    dom.detailDevices.appendChild(pill);
  });

  if (dom.detailProductImg && mod.productVisual) {
    dom.detailProductImg.src = mod.productVisual.src;
    dom.detailProductImg.alt = mod.productVisual.label;
    dom.detailProductImg.classList.toggle("is-contain", Boolean(mod.productVisual.contain));
    dom.detailProductLabel.textContent = mod.productVisual.label;
  }

  if (dom.btnJumpRenalLine) {
    dom.btnJumpRenalLine.hidden = mod.id !== "renal-care";
  }
}

function syncBodyHighlights(mod) {
  // Sync cards
  const cards = dom.moduleCardList.querySelectorAll(".module-card");
  cards.forEach((card) => {
    const isMatch = card.dataset.module === mod.id;
    card.classList.toggle("is-active", isMatch);
    card.setAttribute("aria-selected", String(isMatch));
  });

  // Sync SVG hotspots
  dom.hotspotGroups.forEach((group) => {
    group.classList.toggle("is-active", group.dataset.module === mod.id);
  });

  // Sync SVG organ highlight layers
  dom.organLayers.forEach((layer) => {
    layer.classList.toggle("is-active", layer.dataset.module === mod.id);
  });
}

function selectModule(moduleId, skipAnimation = false) {
  const mod = getModuleById(moduleId);
  state.activeModuleId = mod.id;
  syncBodyHighlights(mod);

  if (skipAnimation) {
    updateDetailPanelContent(mod);
    return;
  }

  clearTimeout(panelUpdateTimerId);
  dom.detailPanel.classList.add("is-updating");
  panelUpdateTimerId = setTimeout(() => {
    updateDetailPanelContent(mod);
    dom.detailPanel.classList.remove("is-updating");
  }, 130);
}

/* ============================================================================
 * VIEW SWITCHING & WORKFLOW LOGIC
 * ============================================================================ */

function switchView(viewName) {
  if (viewName !== "body" && viewName !== "workflow" && viewName !== "renal") return;
  state.activeView = viewName;

  const views = [
    { key: "body", btn: dom.btnViewBody, panel: dom.viewBody },
    { key: "workflow", btn: dom.btnViewWorkflow, panel: dom.viewWorkflow },
    { key: "renal", btn: dom.btnViewRenal, panel: dom.viewRenal }
  ];

  views.forEach(({ key, btn, panel }) => {
    const active = key === viewName;
    if (btn) {
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    }
    if (panel) {
      if (active) {
        panel.hidden = false;
        requestAnimationFrame(() => panel.classList.add("is-active"));
      } else {
        panel.classList.remove("is-active");
        panel.hidden = true;
      }
    }
  });
}

function selectWorkflowNode(nodeId, skipAnimation = false) {
  const nodeData = WORKFLOW_NODES[nodeId] || WORKFLOW_NODES["monitor-hub"];
  state.activeWorkflowId = nodeData.id;

  dom.wfNodes.forEach((node) => {
    node.classList.toggle("is-active", node.dataset.wf === nodeData.id);
  });

  // Highlight relevant data streams
  const streamMap = {
    biofusion: ["stream-biofusion", "stream-biolink-hub"],
    "biofluid-system": ["stream-biofluid-wf", "stream-biolink-hub"],
    biolink: ["stream-biofusion", "stream-biofluid-wf", "stream-biolink-hub"],
    "central-station": ["stream-central", "stream-hl7-export"],
    "monitor-hub": ["stream-biofusion", "stream-biofluid-wf", "stream-biolink-hub", "stream-central"]
  };
  const highlightedIds = streamMap[nodeData.id] || [];
  document.querySelectorAll(".data-stream").forEach((path) => {
    path.classList.toggle("is-highlighted", highlightedIds.includes(path.id));
  });

  const applyContent = () => {
    if (dom.wfHeroImg && nodeData.heroImage) {
      dom.wfHeroImg.src = nodeData.heroImage;
      dom.wfHeroImg.alt = nodeData.title;
      dom.wfHeroImg.classList.toggle("is-contain", nodeData.heroFit === "contain");
      dom.wfHeroImg.style.objectPosition = nodeData.heroPosition || "center";
    }
    dom.wfDetailRole.textContent = nodeData.role;
    dom.wfDetailTitle.textContent = nodeData.title;
    dom.wfDetailTagline.textContent = nodeData.tagline;

    dom.wfDetailStreams.innerHTML = "";
    nodeData.streams.forEach((stream) => {
      const chip = document.createElement("span");
      chip.className = "param-chip";
      chip.textContent = stream;
      dom.wfDetailStreams.appendChild(chip);
    });

    dom.wfDetailBenefits.innerHTML = "";
    nodeData.benefits.forEach((benefit) => {
      const li = document.createElement("li");
      li.textContent = benefit;
      dom.wfDetailBenefits.appendChild(li);
    });

    if (dom.wfCompatCard && dom.wfCompatList) {
      if (Array.isArray(nodeData.compatibleBrands) && nodeData.compatibleBrands.length > 0) {
        dom.wfCompatList.innerHTML = "";
        nodeData.compatibleBrands.forEach((entry) => {
          const row = document.createElement("div");
          row.className = "wf-compat-row";
          const brandEl = document.createElement("div");
          brandEl.className = "wf-compat-brand";
          brandEl.textContent = entry.brand;
          const modelsEl = document.createElement("div");
          modelsEl.className = "wf-compat-models";
          modelsEl.textContent = entry.models;
          row.appendChild(brandEl);
          row.appendChild(modelsEl);
          dom.wfCompatList.appendChild(row);
        });
        if (nodeData.compatibleNote) {
          const noteEl = document.createElement("div");
          noteEl.className = "wf-compat-note";
          noteEl.textContent = nodeData.compatibleNote;
          dom.wfCompatList.appendChild(noteEl);
        }
        dom.wfCompatCard.hidden = false;
      } else {
        dom.wfCompatList.innerHTML = "";
        dom.wfCompatCard.hidden = true;
      }
    }

    if (dom.wfBrochureBtn && dom.wfBrochureLabel) {
      const action = nodeData.brochureAction || {
        type: "qr-modal",
        label: "Scan Digital Catalog QR"
      };
      dom.wfBrochureLabel.textContent = action.label;
    }

    dom.wfDetailModules.innerHTML = "";
    nodeData.relatedModules.forEach((modId) => {
      const mod = getModuleById(modId);
      const jumpBtn = document.createElement("button");
      jumpBtn.type = "button";
      jumpBtn.className = "wf-jump-btn";
      jumpBtn.textContent = `${mod.number} ${mod.title}`;
      jumpBtn.addEventListener("click", () => {
        switchView("body");
        selectModule(mod.id);
      });
      dom.wfDetailModules.appendChild(jumpBtn);
    });
  };

  if (skipAnimation) {
    applyContent();
    return;
  }

  dom.wfDetailPanel.classList.add("is-updating");
  setTimeout(() => {
    applyContent();
    dom.wfDetailPanel.classList.remove("is-updating");
  }, 120);
}

/* ============================================================================
 * STANDALONE RENAL CARE FULL-CHAIN LOGIC
 * ============================================================================ */

function selectRenalProduct(productId) {
  const item =
    RENAL_CHAIN_PRODUCTS.find((p) => p.id === productId) || RENAL_CHAIN_PRODUCTS[0];
  if (!item) return;
  state.activeRenalProductId = item.id;

  if (dom.renalChainGrid) {
    dom.renalChainGrid.querySelectorAll(".renal-chain-card").forEach((card) => {
      const match = card.dataset.renalId === item.id;
      card.classList.toggle("is-active", match);
      card.setAttribute("aria-selected", String(match));
    });
  }

  if (dom.renalDetailImg) {
    dom.renalDetailImg.src = item.image;
    dom.renalDetailImg.alt = item.name;
  }
  if (dom.renalDetailCat) dom.renalDetailCat.textContent = item.category;
  if (dom.renalDetailName) dom.renalDetailName.textContent = item.name;
  if (dom.renalDetailSummary) dom.renalDetailSummary.textContent = item.summary;
  if (dom.renalDetailHighlights) {
    dom.renalDetailHighlights.innerHTML = "";
    item.highlights.forEach((hl) => {
      const chip = document.createElement("span");
      chip.className = "param-chip";
      chip.textContent = hl;
      dom.renalDetailHighlights.appendChild(chip);
    });
  }
}

function renderRenalChainGrid() {
  if (!dom.renalChainGrid) return;
  const fragment = document.createDocumentFragment();

  RENAL_CHAIN_PRODUCTS.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "renal-chain-card";
    btn.dataset.renalId = item.id;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(item.id === state.activeRenalProductId));
    if (item.id === state.activeRenalProductId) {
      btn.classList.add("is-active");
    }

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.className = "renal-chain-thumb";

    const cat = document.createElement("span");
    cat.className = "renal-chain-card-cat";
    cat.textContent = item.category;

    const title = document.createElement("span");
    title.className = "renal-chain-card-title";
    title.textContent = item.name;

    btn.appendChild(img);
    btn.appendChild(cat);
    btn.appendChild(title);
    btn.addEventListener("click", () => selectRenalProduct(item.id));
    fragment.appendChild(btn);
  });

  dom.renalChainGrid.innerHTML = "";
  dom.renalChainGrid.appendChild(fragment);
  selectRenalProduct(state.activeRenalProductId);
}

/* ============================================================================
 * CLINICAL VISUALS & BROCHURE / QR MODAL
 * ============================================================================ */

function switchModalTab(tabName) {
  const isVisuals = tabName === "visuals";
  state.modalTab = isVisuals ? "visuals" : "brochure";

  dom.tabBtnVisuals.classList.toggle("is-active", isVisuals);
  dom.tabBtnVisuals.setAttribute("aria-selected", String(isVisuals));
  dom.tabBtnBrochure.classList.toggle("is-active", !isVisuals);
  dom.tabBtnBrochure.setAttribute("aria-selected", String(!isVisuals));

  dom.tabPanelVisuals.hidden = !isVisuals;
  dom.tabPanelBrochure.hidden = isVisuals;
}

function renderGallerySlide() {
  const mod = getModuleById(state.modalModuleId || state.activeModuleId);
  const slides = mod.gallery || [];
  if (slides.length === 0) return;

  const idx = Math.max(0, Math.min(state.galleryIndex, slides.length - 1));
  state.galleryIndex = idx;
  const slide = slides[idx];

  dom.galleryImg.src = slide.src;
  dom.galleryImg.alt = slide.caption;
  dom.galleryCaption.textContent = slide.caption;
  dom.galleryCounter.textContent = `${idx + 1} / ${slides.length}`;
  dom.galleryPrev.disabled = slides.length <= 1;
  dom.galleryNext.disabled = slides.length <= 1;
}

function stepGallery(delta) {
  const mod = getModuleById(state.modalModuleId || state.activeModuleId);
  const slides = mod.gallery || [];
  if (slides.length <= 1) return;
  state.galleryIndex = (state.galleryIndex + delta + slides.length) % slides.length;
  renderGallerySlide();
}

function openBrochureModalForModule(moduleId) {
  const mod = getModuleById(moduleId);
  state.modalModuleId = mod.id;
  state.modalOpen = true;
  state.galleryIndex = 0;

  dom.modalBadge.textContent = `${(mod.badgeLabel || mod.title).toUpperCase()} · CLINICAL RESOURCES`;
  dom.modalTitle.textContent = `${mod.title} — Visuals & Brochure`;
  dom.modalDesc.textContent = mod.brochure.summary;
  dom.modalPdfName.textContent = mod.brochure.pdfName;
  dom.modalPdfPath.textContent = mod.brochure.pdfPath;

  if (dom.modalPdfLink) {
    if (mod.brochure.pdfAvailable) {
      dom.modalPdfLink.href = mod.brochure.pdfPath;
      dom.modalPdfLink.hidden = false;
    } else {
      dom.modalPdfLink.href = "#";
      dom.modalPdfLink.hidden = true;
    }
  }

  renderGallerySlide();
  switchModalTab("visuals");

  dom.modalBackdrop.hidden = false;
  dom.modalClose.focus();
}

function openBrochureModal() {
  openBrochureModalForModule(state.activeModuleId);
}

function openBrochureImageViewer({ badge, title, src }) {
  if (!dom.brochureViewerModal || !dom.bvImg) return;
  if (dom.bvBadge) dom.bvBadge.textContent = badge || "PRODUCT BROCHURE";
  if (dom.bvTitle) dom.bvTitle.textContent = title || "Product Brochure";
  dom.bvImg.src = src;
  dom.bvImg.alt = title || "Product Brochure";
  if (dom.bvStage) {
    dom.bvStage.classList.remove("is-zoomed");
    dom.bvStage.scrollTop = 0;
    dom.bvStage.scrollLeft = 0;
  }
  if (dom.bvZoomBtn) {
    dom.bvZoomBtn.textContent = "Zoom In";
    dom.bvZoomBtn.setAttribute("aria-pressed", "false");
  }
  dom.brochureViewerModal.hidden = false;
  document.documentElement.classList.add("is-screensaver-open");
  document.body.classList.add("is-screensaver-open");
  if (dom.bvCloseBtn) dom.bvCloseBtn.focus();
  resetIdleTimer();
}

function closeBrochureImageViewer() {
  if (!dom.brochureViewerModal) return;
  dom.brochureViewerModal.hidden = true;
  if (dom.bvStage) dom.bvStage.classList.remove("is-zoomed");
  if (
    !state.screensaverActive &&
    (!dom.contactWallModal || dom.contactWallModal.hidden)
  ) {
    document.documentElement.classList.remove("is-screensaver-open");
    document.body.classList.remove("is-screensaver-open");
  }
  resetIdleTimer();
}

function toggleBrochureZoom() {
  if (!dom.bvStage || !dom.bvZoomBtn) return;
  const zoomed = dom.bvStage.classList.toggle("is-zoomed");
  dom.bvZoomBtn.textContent = zoomed ? "Fit to Screen" : "Zoom In";
  dom.bvZoomBtn.setAttribute("aria-pressed", String(zoomed));
}

function closeBrochureModal() {
  state.modalOpen = false;
  dom.modalBackdrop.hidden = true;
}

function openQuickQrModal() {
  if (!dom.qrQuickModal) return;
  dom.qrQuickModal.hidden = false;
  if (dom.qrQuickClose) dom.qrQuickClose.focus();
}

function closeQuickQrModal() {
  if (!dom.qrQuickModal) return;
  dom.qrQuickModal.hidden = true;
}

function openContactWallModal() {
  if (!dom.contactWallModal || !dom.contactWallFrame) return;
  closeQuickQrModal();
  dom.contactWallModal.hidden = false;
  document.documentElement.classList.add("is-screensaver-open");
  document.body.classList.add("is-screensaver-open");
  if (!dom.contactWallFrame.getAttribute("src")) {
    dom.contactWallFrame.setAttribute("src", dom.contactWallFrame.dataset.src);
  } else if (dom.contactWallFrame.contentWindow) {
    dom.contactWallFrame.contentWindow.postMessage({ type: "contact-wall-fit" }, "*");
  }
  resetIdleTimer();
}

function closeContactWallModal() {
  if (!dom.contactWallModal) return;
  dom.contactWallModal.hidden = true;
  if (!state.screensaverActive) {
    document.documentElement.classList.remove("is-screensaver-open");
    document.body.classList.remove("is-screensaver-open");
  }
  resetIdleTimer();
}

/* ============================================================================
 * 60-SECOND IDLE SCREENSAVER
 * ============================================================================ */

function renderScreensaverSpotlight() {
  const mod = CLINICAL_MODULES[state.screensaverIndex % CLINICAL_MODULES.length];
  dom.ssModIndex.textContent = `${mod.number} / 0${CLINICAL_MODULES.length}`;
  dom.ssModTitle.textContent = mod.title;
  dom.ssModTagline.textContent = mod.tagline;

  if (dom.ssOrganBeacon && mod.hotspotCoords) {
    dom.ssOrganBeacon.style.left = `${((mod.hotspotCoords.x / 540) * 100).toFixed(1)}%`;
    dom.ssOrganBeacon.style.top = `${((mod.hotspotCoords.y / 720) * 100).toFixed(1)}%`;
  }

  if (dom.ssModHero && mod.heroImage) {
    dom.ssModHero.src = mod.heroImage;
    dom.ssModHero.alt = mod.title;
    dom.ssModHero.style.objectPosition = mod.heroObjectPosition || "center 14%";
  }

  if (dom.ssProgressBar) {
    dom.ssProgressBar.classList.remove("is-running");
    void dom.ssProgressBar.offsetWidth;
    dom.ssProgressBar.classList.add("is-running");
  }

  dom.ssModParams.innerHTML = "";
  mod.keyParameters.slice(0, 5).forEach((param) => {
    const chip = document.createElement("span");
    chip.className = "param-chip";
    chip.textContent = param;
    dom.ssModParams.appendChild(chip);
  });
}

function renderScreensaverHudChips(setIndex, animate = true) {
  if (!dom.ssFloatChips || dom.ssFloatChips.length === 0) return;
  const chips = SCREENSAVER_HUD_SETS[setIndex % SCREENSAVER_HUD_SETS.length];
  if (!chips) return;

  dom.ssFloatChips.forEach((chipEl, idx) => {
    const item = chips[idx];
    if (!item) return;

    const applyChip = () => {
      const strong = chipEl.querySelector(".chip-title");
      const sub = chipEl.querySelector(".chip-sub");
      const dot = chipEl.querySelector(".chip-dot");
      if (strong) strong.textContent = item.title;
      if (sub) sub.textContent = item.sub;
      if (dot) {
        dot.classList.remove("chip-dot--blue", "chip-dot--green");
        if (item.color === "blue") dot.classList.add("chip-dot--blue");
        if (item.color === "green") dot.classList.add("chip-dot--green");
      }
      chipEl.classList.remove("is-swapping");
    };

    if (!animate) {
      applyChip();
      return;
    }

    setTimeout(() => {
      chipEl.classList.add("is-swapping");
      setTimeout(applyChip, 260);
    }, idx * 70);
  });
}

const ssGesture = { active: false, x: 0, y: 0, scrollTop: 0, moved: false };

function activateScreensaver() {
  if (state.screensaverActive) return;
  state.screensaverActive = true;
  ssGesture.active = false;
  ssGesture.moved = false;
  state.screensaverIndex = CLINICAL_MODULES.findIndex((m) => m.id === state.activeModuleId);
  if (state.screensaverIndex < 0) state.screensaverIndex = 0;
  state.screensaverHudSetIndex = 0;

  renderScreensaverSpotlight();
  renderScreensaverHudChips(state.screensaverHudSetIndex, false);
  dom.screensaver.scrollTop = 0;
  document.documentElement.classList.add("is-screensaver-open");
  document.body.classList.add("is-screensaver-open");
  dom.screensaver.hidden = false;
  dom.screensaver.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => {
    dom.screensaver.classList.add("is-visible");
  });

  clearInterval(screensaverIntervalId);
  screensaverIntervalId = setInterval(() => {
    dom.ssSpotlight.style.opacity = "0";
    state.screensaverHudSetIndex =
      (state.screensaverHudSetIndex + 1) % SCREENSAVER_HUD_SETS.length;
    renderScreensaverHudChips(state.screensaverHudSetIndex, true);

    setTimeout(() => {
      state.screensaverIndex = (state.screensaverIndex + 1) % CLINICAL_MODULES.length;
      renderScreensaverSpotlight();
      dom.ssSpotlight.style.opacity = "1";
    }, 300);
  }, EXHIBITION_CONFIG.screensaverCycleMs);
}

function dismissScreensaver(event) {
  if (!state.screensaverActive) return;
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  state.screensaverActive = false;
  clearInterval(screensaverIntervalId);

  dom.screensaver.classList.remove("is-visible");
  dom.screensaver.setAttribute("aria-hidden", "true");
  document.documentElement.classList.remove("is-screensaver-open");
  document.body.classList.remove("is-screensaver-open");
  setTimeout(() => {
    if (!state.screensaverActive) {
      dom.screensaver.hidden = true;
    }
  }, 450);
  resetIdleTimer();
}

function resetIdleTimer() {
  clearTimeout(idleTimerId);
  if (!state.screensaverActive) {
    idleTimerId = setTimeout(activateScreensaver, EXHIBITION_CONFIG.idleTimeoutMs);
  }
}

/* ============================================================================
 * FULLSCREEN TOGGLE
 * ============================================================================ */

function getFullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function syncFullscreenButton() {
  if (!dom.btnFullscreen) return;
  const isFs = Boolean(getFullscreenElement());
  dom.btnFullscreen.classList.toggle("is-active", isFs);
  dom.btnFullscreen.setAttribute("aria-pressed", String(isFs));
  dom.btnFullscreen.setAttribute("aria-label", isFs ? "Exit Fullscreen" : "Enter Fullscreen");
}

function toggleFullscreen() {
  try {
    if (!getFullscreenElement()) {
      const root = document.documentElement;
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(() => {});
      } else if (root.webkitRequestFullscreen) {
        root.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    }
  } catch (_) {
    // Fullscreen may be blocked in restricted preview contexts
  }
}

/* ============================================================================
 * EVENT BINDINGS & INITIALIZATION
 * ============================================================================ */

function bindEvents() {
  if (dom.btnLogoHome) {
    dom.btnLogoHome.addEventListener("click", (e) => {
      e.stopPropagation();
      if (state.modalOpen) closeBrochureModal();
      closeQuickQrModal();
      closeContactWallModal();
      closeBrochureImageViewer();
      activateScreensaver();
    });
  }
  dom.btnViewBody.addEventListener("click", () => switchView("body"));
  dom.btnViewWorkflow.addEventListener("click", () => switchView("workflow"));
  if (dom.btnViewRenal) {
    dom.btnViewRenal.addEventListener("click", () => switchView("renal"));
  }
  if (dom.btnJumpRenalLine) {
    dom.btnJumpRenalLine.addEventListener("click", () => switchView("renal"));
  }
  if (dom.btnRenalQr) {
    dom.btnRenalQr.addEventListener("click", openQuickQrModal);
  }
  if (dom.btnHeaderQr) {
    dom.btnHeaderQr.addEventListener("click", openQuickQrModal);
  }
  if (dom.qrQuickClose) {
    dom.qrQuickClose.addEventListener("click", closeQuickQrModal);
  }
  if (dom.qrQuickDone) {
    dom.qrQuickDone.addEventListener("click", closeQuickQrModal);
  }
  if (dom.qrQuickModal) {
    dom.qrQuickModal.addEventListener("click", (e) => {
      if (e.target === dom.qrQuickModal) closeQuickQrModal();
    });
  }
  if (dom.btnOpenContactWall) {
    dom.btnOpenContactWall.addEventListener("click", openContactWallModal);
  }
  window.addEventListener("message", (e) => {
    if (!e.data) return;
    if (e.data.type === "contact-wall-close") {
      closeContactWallModal();
    } else if (e.data.type === "contact-wall-activity" && !state.screensaverActive) {
      resetIdleTimer();
    }
  });
  if (dom.btnFullscreen) {
    dom.btnFullscreen.addEventListener("click", toggleFullscreen);
  }
  document.addEventListener("fullscreenchange", syncFullscreenButton);
  document.addEventListener("webkitfullscreenchange", syncFullscreenButton);

  dom.hotspotGroups.forEach((group) => {
    const activate = () => selectModule(group.dataset.module);
    group.addEventListener("click", activate);
    group.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  dom.wfNodes.forEach((node) => {
    const activate = () => selectWorkflowNode(node.dataset.wf);
    node.addEventListener("click", activate);
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  dom.btnBrochure.addEventListener("click", openBrochureModal);
  if (dom.wfBrochureBtn) {
    dom.wfBrochureBtn.addEventListener("click", () => {
      const nodeData = WORKFLOW_NODES[state.activeWorkflowId] || WORKFLOW_NODES["monitor-hub"];
      const action = nodeData.brochureAction || { type: "qr-modal" };
      if (action.type === "image") {
        openBrochureImageViewer(action);
      } else if (action.type === "module-modal") {
        openBrochureModalForModule(action.moduleId || "biofluid");
      } else {
        openQuickQrModal();
      }
    });
  }
  if (dom.btnRenalVisuals) {
    dom.btnRenalVisuals.addEventListener("click", () => openBrochureModalForModule("renal-care"));
  }
  if (dom.bvCloseBtn) {
    dom.bvCloseBtn.addEventListener("click", closeBrochureImageViewer);
  }
  if (dom.bvZoomBtn) {
    dom.bvZoomBtn.addEventListener("click", toggleBrochureZoom);
  }
  if (dom.bvImg) {
    dom.bvImg.addEventListener("click", toggleBrochureZoom);
  }
  if (dom.brochureViewerModal) {
    dom.brochureViewerModal.addEventListener("click", (e) => {
      if (e.target === dom.brochureViewerModal) closeBrochureImageViewer();
    });
  }
  if (dom.detailProductCard) {
    dom.detailProductCard.addEventListener("click", openBrochureModal);
  }
  dom.tabBtnVisuals.addEventListener("click", () => switchModalTab("visuals"));
  dom.tabBtnBrochure.addEventListener("click", () => switchModalTab("brochure"));
  dom.galleryPrev.addEventListener("click", () => stepGallery(-1));
  dom.galleryNext.addEventListener("click", () => stepGallery(1));
  dom.modalClose.addEventListener("click", closeBrochureModal);
  dom.modalDoneBtn.addEventListener("click", closeBrochureModal);
  dom.modalBackdrop.addEventListener("click", (e) => {
    if (e.target === dom.modalBackdrop) closeBrochureModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (dom.brochureViewerModal && !dom.brochureViewerModal.hidden) closeBrochureImageViewer();
      if (dom.contactWallModal && !dom.contactWallModal.hidden) closeContactWallModal();
      if (state.modalOpen) closeBrochureModal();
      if (dom.qrQuickModal && !dom.qrQuickModal.hidden) closeQuickQrModal();
    }
  });

  // Allow vertical scrolling on screensaver; dismiss only on an explicit tap/click
  dom.screensaver.addEventListener(
    "pointerdown",
    (e) => {
      ssGesture.active = true;
      ssGesture.x = e.clientX;
      ssGesture.y = e.clientY;
      ssGesture.scrollTop = dom.screensaver.scrollTop;
      ssGesture.moved = false;
    },
    { passive: true }
  );
  dom.screensaver.addEventListener(
    "pointermove",
    (e) => {
      if (!ssGesture.active) return;
      const dist = Math.hypot(e.clientX - ssGesture.x, e.clientY - ssGesture.y);
      const scrollDelta = Math.abs(dom.screensaver.scrollTop - ssGesture.scrollTop);
      if (dist > 10 || scrollDelta > 6) {
        ssGesture.moved = true;
      }
    },
    { passive: true }
  );
  dom.screensaver.addEventListener(
    "scroll",
    () => {
      if (ssGesture.active) {
        ssGesture.moved = true;
      }
    },
    { passive: true }
  );
  dom.screensaver.addEventListener(
    "pointercancel",
    () => {
      ssGesture.active = false;
      ssGesture.moved = true;
    },
    { passive: true }
  );
  dom.screensaver.addEventListener("click", (e) => {
    const scrollDelta = Math.abs(dom.screensaver.scrollTop - ssGesture.scrollTop);
    const wasMoved = ssGesture.moved || (ssGesture.active && scrollDelta > 6);
    ssGesture.active = false;
    ssGesture.moved = false;
    if (wasMoved) return;
    dismissScreensaver(e);
  });

  // Activity listeners to reset 60s idle timer
  ["pointerdown", "touchstart", "keydown", "wheel"].forEach((evtName) => {
    document.addEventListener(
      evtName,
      () => {
        if (!state.screensaverActive) {
          resetIdleTimer();
        }
      },
      { passive: true }
    );
  });
}

function init() {
  renderModuleCards();
  renderRenalChainGrid();
  selectModule(state.activeModuleId, true);
  selectWorkflowNode(state.activeWorkflowId, true);
  bindEvents();
  resetIdleTimer();

  // Open on the screensaver home screen; tap to enter the main app
  activateScreensaver();
}

init();
