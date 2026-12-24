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
  // Group 0 — exact 1-to-1 anatomical side & height matching the Body System View map
  [
    { moduleId: "cns-activity", title: "CNS ACTIVITY", sub: "BIS™ · 4-Ch EEG · rSO2", color: "orange", side: "right", topPx: 66 },
    { moduleId: "diagnostic-gases", title: "DIAGNOSTIC GASES", sub: "EtCO2 · O2 · AG (MAC)", color: "blue", side: "left", topPx: 122 },
    { moduleId: "cardiac-respiratory", title: "CARDIAC & RM", sub: "12-Lead ECG · 27 ARR · RM", color: "orange", side: "left", topPx: 204 },
    { moduleId: "hemodynamics", title: "HEMODYNAMICS", sub: "10-Ch IBP · Medis ICG · C.O.", color: "green", side: "right", topPx: 232 }
  ],
  // Group 1 — exact 1-to-1 anatomical side & height matching the Body System View map (+ standalone renal portfolio)
  [
    { moduleId: "renal-care", title: "RENAL CARE", sub: "Standalone Line · D800 Series", color: "orange", side: "right", topPx: 258 },
    { moduleId: "biofluid", title: "BIOFLUID™ BALANCE", sub: "BioFusion P/S/M · UM100", color: "green", side: "right", topPx: 342 },
    { moduleId: "nmt-oximetry", title: "NMT & OXIMETRY", sub: "AMG/EMG · Masimo SpO2 · RRP", color: "blue", side: "left", topPx: 336 },
    { moduleId: null, title: "RENAL FULL-CHAIN", sub: "Separate Line · PES · DF210 · RO", color: "blue", side: "left", topPx: 468 }
  ]
];

// Measured exact organ center coordinates (%) on the 720×1280 rotating 3D body video (frame 0)
const ORGAN_BEACON_POS = {
  "cns-activity": { x: 50.0, y: 10.9 },
  "diagnostic-gases": { x: 50.0, y: 21.0 },
  "cardiac-respiratory": { x: 43.2, y: 29.0 },
  hemodynamics: { x: 52.8, y: 30.2 },
  "renal-care": { x: 57.5, y: 40.2 },
  biofluid: { x: 50.0, y: 50.2 },
  "nmt-oximetry": { x: 26.8, y: 47.0 }
};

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
    demoVideo: {
      src: "./assets/videos/bioview-c100-demo.mp4",
      badge: "BIOVIEW C100",
      title: "BioView C100 Series Video Laryngoscope",
      label: "BioView C100",
      aspectRatio: 16 / 9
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
      "Separate, standalone hemodialysis and blood purification product line — operates independently with no data connection to bedside monitors, infusion pumps, or UM100.",
    keyParameters: [
      "Six Built-in Profiles (Na+, UF, Flow, Temperature, Bicarbonate, Heparin)",
      "UF Goal & UF Rate",
      "Blood Flow Rate",
      "Kt/V Adequacy"
    ],
    clinicalValue: [
      "Supports core renal functions: metabolic waste excretion, blood pressure and fluid regulation, and acid-base/electrolyte homeostasis.",
      "Six Built-in Treatment Profiles (Na+, UF, Flow, Temperature, Bicarbonate, Heparin) enhance therapy safety, precision, and clinical efficiency.",
      "A separate Biolight product line from bedside monitoring, infusion pumps, and UM100 (no data interconnection), spanning hemodialysis machines, PES dialyzers, DF210 filters, and RO water systems."
    ],
    devicesHeading: "Standalone Product Line",
    productKicker: "SEPARATE PRODUCT LINE",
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
        "Separate standalone D800 Series Hemodialysis product line brochure (independent of monitoring, infusion, and UM100; no data connectivity) detailing Six Built-in Profiles and renal therapy safety."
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
    demoVideo: {
      src: "./assets/videos/biofusion-pump-demo.mp4",
      badge: "BIOFUSION P / S / M",
      title: "BioFusion S Series Infusion & Syringe Pump",
      label: "BioFusion",
      aspectRatio: 16 / 9
    },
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
    demoVideos: [
      {
        src: "./assets/videos/biovision-cms-demo.mp4",
        badge: "CMS DEMO · FUSION VIEW",
        tabLabel: "Fusion View",
        title: "BioVision CMS — Fusion View",
        label: "CMS Demo",
        aspectRatio: 16 / 10
      },
      {
        src: "./assets/videos/biovision-cms-part2.mp4",
        badge: "CMS DEMO · SEPSIS VIEW",
        tabLabel: "Sepsis View",
        title: "BioVision CMS — Sepsis View",
        aspectRatio: 16 / 9
      }
    ],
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
      "Flagship D800 Series (D800 / D800H / D80) standalone hemodialysis line engineered with German R&D standards and Six Built-in Safety Profiles. Separate from patient monitors, infusion pumps, and UM100 (no data interconnection).",
    highlights: ["Six Built-in Profiles", "Online Kt/V", "Standalone Line · No Data Link"]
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
  videoOpen: false,
  videoFullscreen: false,
  videoLoop: true,
  videoPlaylist: [],
  videoIndex: 0,
  videoAspectRatio: 16 / 9,
  videoOpenedAt: 0,
  loopCarouselOpen: false,
  loopCarouselPlaylist: [],
  loopCarouselIndex: 0,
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
  detailHeroMedia: document.getElementById("detail-hero-media"),
  detailHeroImg: document.getElementById("detail-hero-img"),
  detailVideoPill: document.getElementById("detail-video-pill"),
  detailVideoLabel: document.getElementById("detail-video-label"),
  detailBadge: document.getElementById("detail-badge"),
  detailZone: document.getElementById("detail-zone"),
  detailTitle: document.getElementById("detail-title"),
  detailTagline: document.getElementById("detail-tagline"),
  detailParameters: document.getElementById("detail-parameters"),
  detailClinicalValue: document.getElementById("detail-clinical-value"),
  detailDevicesTitle: document.getElementById("detail-devices-title"),
  detailDevices: document.getElementById("detail-devices"),
  detailProductCard: document.getElementById("detail-product-card"),
  detailProductKicker: document.getElementById("detail-product-kicker"),
  detailProductImg: document.getElementById("detail-product-img"),
  detailProductLabel: document.getElementById("detail-product-label"),
  btnBrochure: document.getElementById("btn-brochure"),

  videoModal: document.getElementById("video-player-modal"),
  vpShell: document.getElementById("vp-shell"),
  vpTopbar: document.querySelector("#vp-shell .vp-topbar"),
  vpBadge: document.getElementById("vp-badge"),
  vpTitle: document.getElementById("vp-title"),
  vpPlaylistTabs: document.getElementById("vp-playlist-tabs"),
  vpStage: document.getElementById("vp-stage"),
  vpControls: document.getElementById("vp-controls"),
  vpVideo: document.getElementById("vp-video"),
  vpPlaceholder: document.getElementById("vp-placeholder"),
  vpPhTitle: document.getElementById("vp-ph-title"),
  vpPhSub: document.getElementById("vp-ph-sub"),
  vpPhBackBtn: document.getElementById("vp-ph-back-btn"),
  vpPrevBtn: document.getElementById("vp-prev-btn"),
  vpNextBtn: document.getElementById("vp-next-btn"),
  vpPlayBtn: document.getElementById("vp-play-btn"),
  vpPlayIcon: document.getElementById("vp-play-icon"),
  vpTimeCurrent: document.getElementById("vp-time-current"),
  vpTimeDuration: document.getElementById("vp-time-duration"),
  vpSeek: document.getElementById("vp-seek"),
  vpMuteBtn: document.getElementById("vp-mute-btn"),
  vpMuteIcon: document.getElementById("vp-mute-icon"),
  vpLoopBtn: document.getElementById("vp-loop-btn"),
  vpLoopLabel: document.getElementById("vp-loop-label"),
  vpFullscreenBtn: document.getElementById("vp-fullscreen-btn"),
  vpFullscreenLabel: document.getElementById("vp-fullscreen-label"),
  vpFsIcon: document.getElementById("vp-fs-icon"),
  vpCloseBtn: document.getElementById("vp-close-btn"),

  wfNodes: Array.from(document.querySelectorAll(".wf-node")),
  wfDetailPanel: document.getElementById("wf-detail-panel"),
  wfHeroMedia: document.getElementById("wf-hero-media"),
  wfHeroImg: document.getElementById("wf-hero-img"),
  wfVideoPill: document.getElementById("wf-video-pill"),
  wfVideoLabel: document.getElementById("wf-video-label"),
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
  ssHoloStage: document.querySelector(".ss-holo-stage"),
  ssBody3dWrap: document.querySelector(".ss-body-3d-wrap"),
  ssCalloutLines: document.getElementById("ss-callout-lines"),
  ssOrganBeacon: document.getElementById("ss-organ-beacon"),
  ssBody3dVideo: document.getElementById("ss-body-3d-video"),
  ssBody3dImg: document.getElementById("ss-body-3d-img"),
  ssFloatChips: Array.from(document.querySelectorAll(".ss-float-chip")),

  btnSsSettings: document.getElementById("btn-ss-settings"),
  ssLoopModal: document.getElementById("ss-loop-modal"),
  ssLoopClose: document.getElementById("ss-loop-close"),
  ssLoopCancel: document.getElementById("btn-loop-cancel"),
  ssLoopStart: document.getElementById("btn-loop-start"),
  ssLoopList: document.getElementById("ss-loop-list"),
  ssLoopCount: document.getElementById("ss-loop-count"),
  btnLoopSelectAll: document.getElementById("btn-loop-select-all"),
  btnLoopClear: document.getElementById("btn-loop-clear"),

  lcOverlay: document.getElementById("loop-carousel-overlay"),
  lcVideo: document.getElementById("lc-video"),
  lcHud: document.getElementById("lc-hud"),
  lcStatus: document.getElementById("lc-status"),
  lcNextBtn: document.getElementById("lc-next-btn"),
  lcExitBtn: document.getElementById("lc-exit-btn"),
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

  if (dom.detailDevicesTitle) {
    dom.detailDevicesTitle.textContent = mod.devicesHeading || "Connected Devices";
  }

  dom.detailDevices.innerHTML = "";
  mod.connectedDevices.forEach((dev) => {
    const pill = document.createElement("div");
    pill.className = "device-pill";
    pill.textContent = dev;
    dom.detailDevices.appendChild(pill);
  });

  if (dom.detailProductKicker) {
    dom.detailProductKicker.textContent = mod.productKicker || "FEATURED SOLUTION";
  }

  if (dom.detailProductImg && mod.productVisual) {
    dom.detailProductImg.src = mod.productVisual.src;
    dom.detailProductImg.alt = mod.productVisual.label;
    dom.detailProductImg.classList.toggle("is-contain", Boolean(mod.productVisual.contain));
    dom.detailProductLabel.textContent = mod.productVisual.label;
  }

  if (dom.btnJumpRenalLine) {
    dom.btnJumpRenalLine.hidden = mod.id !== "renal-care";
  }

  const modVideos = getDemoVideos(mod);
  const hasVideo = modVideos.length > 0;
  if (dom.detailHeroMedia) {
    dom.detailHeroMedia.classList.toggle("hero-has-video", hasVideo);
  }
  if (dom.detailVideoPill) {
    dom.detailVideoPill.hidden = !hasVideo;
    if (hasVideo && dom.detailVideoLabel) {
      dom.detailVideoLabel.textContent = modVideos[0].label || "Open";
    }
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

function syncBackgroundSvgAnimations() {
  const wfSvg = document.getElementById("workflow-svg");
  if (wfSvg && typeof wfSvg.pauseAnimations === "function") {
    const runWf =
      state.activeView === "workflow" && !state.videoOpen && !state.screensaverActive;
    try {
      if (runWf) wfSvg.unpauseAnimations();
      else wfSvg.pauseAnimations();
    } catch (_) {}
  }

  ["ss-orbit-back", "ss-orbit-front"].forEach((id) => {
    const svg = document.getElementById(id);
    if (!svg || typeof svg.pauseAnimations !== "function") return;
    const runSs = state.screensaverActive && !state.videoOpen && !state.loopCarouselOpen;
    try {
      if (runSs) svg.unpauseAnimations();
      else svg.pauseAnimations();
    } catch (_) {}
  });
  syncBody3dWebmPlayback();
}

/* ============================================================================
 * 3D ROTATING HUMAN BODY VIDEO
 *   - Chrome / Edge / Firefox / Android: VP9 Alpha WebM (native transparency)
 *   - Mac Safari / iPhone / iPad / iOS WeChat: H.264 MP4 + multiply blend
 *   - Fallback: static transparent PNG if video fails
 * ============================================================================ */

let body3dVideoMode = "none"; // "webm" | "mp4" | "png"
let body3dInitDone = false;

function canUseTransparentWebm() {
  if (!dom.ssBody3dVideo) return false;
  if (new URLSearchParams(window.location.search).get("body3d") === "mp4") return false;
  const ua = navigator.userAgent || "";
  const isIOS = /iP(ad|hone|od)/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isSafari = /Safari/i.test(ua) && !/Chrome|Chromium|Edg|OPR|Firefox|Android/i.test(ua);
  if (isIOS || isSafari) return false;
  const support = dom.ssBody3dVideo.canPlayType('video/webm; codecs="vp9"');
  return support === "probably" || support === "maybe";
}

function setBody3dVideoSource(mode) {
  if (!dom.ssBody3dVideo) return;
  body3dVideoMode = mode;
  const useMultiply = mode === "mp4";
  if (dom.ssBody3dWrap) {
    dom.ssBody3dWrap.classList.toggle("is-mp4-multiply", useMultiply);
  }
  dom.ssBody3dVideo.classList.toggle("is-mp4-multiply", useMultiply);

  if (mode === "webm") {
    dom.ssBody3dVideo.src = "./assets/videos/glass-body-rotation-alpha.webm";
    dom.ssBody3dVideo.load();
  } else if (mode === "mp4") {
    dom.ssBody3dVideo.src = "./assets/videos/glass-body-rotation-ios.mp4";
    dom.ssBody3dVideo.load();
  } else {
    dom.ssBody3dVideo.hidden = true;
    if (dom.ssBody3dImg) {
      dom.ssBody3dImg.classList.remove("is-webm-active", "is-video-active");
    }
    if (dom.ssBody3dWrap) dom.ssBody3dWrap.classList.remove("is-mp4-multiply");
  }
  syncBody3dWebmPlayback();
}

function initBody3dWebm() {
  if (!dom.ssBody3dVideo || body3dInitDone) return;
  body3dInitDone = true;

  dom.ssBody3dVideo.muted = true;
  dom.ssBody3dVideo.defaultMuted = true;
  dom.ssBody3dVideo.loop = true;
  dom.ssBody3dVideo.playsInline = true;
  dom.ssBody3dVideo.setAttribute("playsinline", "");
  dom.ssBody3dVideo.setAttribute("webkit-playsinline", "");
  dom.ssBody3dVideo.setAttribute("muted", "");

  dom.ssBody3dVideo.addEventListener("loadeddata", () => {
    dom.ssBody3dVideo.hidden = false;
    if (dom.ssBody3dImg) {
      dom.ssBody3dImg.classList.add("is-webm-active", "is-video-active");
    }
    syncBody3dWebmPlayback();
    requestAnimationFrame(layoutScreensaverChipsAndLines);
  });

  dom.ssBody3dVideo.addEventListener("error", () => {
    if (body3dVideoMode === "webm") {
      setBody3dVideoSource("mp4");
    } else if (body3dVideoMode === "mp4") {
      setBody3dVideoSource("png");
    }
  });

  // iOS Low Power Mode autoplay retry on first user touch
  const retryPlay = () => {
    if (body3dVideoMode === "webm" || body3dVideoMode === "mp4") {
      syncBody3dWebmPlayback();
    }
  };
  document.addEventListener("touchstart", retryPlay, { passive: true, once: true });
  document.addEventListener("pointerdown", retryPlay, { passive: true, once: true });

  setBody3dVideoSource(canUseTransparentWebm() ? "webm" : "mp4");
}

function syncBody3dWebmPlayback() {
  if (!dom.ssBody3dVideo || (body3dVideoMode !== "webm" && body3dVideoMode !== "mp4")) return;
  const shouldPlay = state.screensaverActive && !state.videoOpen && !state.loopCarouselOpen;
  if (shouldPlay) {
    const p = dom.ssBody3dVideo.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }
  } else {
    try {
      dom.ssBody3dVideo.pause();
    } catch (_) {}
  }
}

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
  syncBackgroundSvgAnimations();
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
    const wfVideos = getDemoVideos(nodeData);
    const hasWfVideo = wfVideos.length > 0;
    if (dom.wfHeroMedia) {
      dom.wfHeroMedia.classList.toggle("hero-has-video", hasWfVideo);
    }
    if (dom.wfVideoPill) {
      dom.wfVideoPill.hidden = !hasWfVideo;
      if (hasWfVideo && dom.wfVideoLabel) {
        dom.wfVideoLabel.textContent = wfVideos[0].label || "Open";
      }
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

function getHudSetIndexForModule(modId) {
  const found = SCREENSAVER_HUD_SETS.findIndex((set) =>
    set.some((item) => item.moduleId === modId)
  );
  return found >= 0 ? found : 0;
}

function getRenderedBodyContentBox() {
  if (!dom.ssHoloStage || !dom.ssBody3dWrap) return null;
  const stageRect = dom.ssHoloStage.getBoundingClientRect();
  const wrapRect = dom.ssBody3dWrap.getBoundingClientRect();
  if (!stageRect.width || !stageRect.height || !wrapRect.width || !wrapRect.height) return null;

  let natW = 720;
  let natH = 1280;
  if (dom.ssBody3dVideo && !dom.ssBody3dVideo.hidden && dom.ssBody3dVideo.videoWidth > 0) {
    natW = dom.ssBody3dVideo.videoWidth;
    natH = dom.ssBody3dVideo.videoHeight;
  } else if (dom.ssBody3dImg && !dom.ssBody3dImg.classList.contains("is-video-active") && dom.ssBody3dImg.naturalWidth > 0) {
    natW = dom.ssBody3dImg.naturalWidth;
    natH = dom.ssBody3dImg.naturalHeight;
  }

  const wrapRatio = wrapRect.width / wrapRect.height;
  const natRatio = natW / natH;
  let w, h, left, top;
  if (natRatio < wrapRatio) {
    h = wrapRect.height;
    w = h * natRatio;
    top = wrapRect.top - stageRect.top;
    left = wrapRect.left - stageRect.left + (wrapRect.width - w) / 2;
  } else {
    w = wrapRect.width;
    h = w / natRatio;
    left = wrapRect.left - stageRect.left;
    top = wrapRect.top - stageRect.top + (wrapRect.height - h) / 2;
  }
  return { left, top, width: w, height: h, stageW: stageRect.width, stageH: stageRect.height };
}

function layoutScreensaverChipsAndLines() {
  if (!dom.ssHoloStage || !dom.ssFloatChips || dom.ssFloatChips.length === 0) return;
  if (!state.screensaverActive) return;

  const chipsData = SCREENSAVER_HUD_SETS[state.screensaverHudSetIndex % SCREENSAVER_HUD_SETS.length];
  if (!chipsData) return;

  const box = getRenderedBodyContentBox();
  if (!box) return;

  const isCompact = window.innerWidth <= 768;
  const isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
  const stageRect = dom.ssHoloStage.getBoundingClientRect();

  // Compute exact anchor position in stage coordinates for each chip
  const entries = dom.ssFloatChips.map((chipEl, idx) => {
    const item = chipsData[idx];
    if (!item) return null;
    const anchorPct = item.moduleId ? ORGAN_BEACON_POS[item.moduleId] : null;
    const ax = anchorPct ? box.left + (anchorPct.x / 100) * box.width : null;
    const ay = anchorPct ? box.top + (anchorPct.y / 100) * box.height : null;
    const fallbackTop = item.side === "left" ? box.top + box.height * 0.72 : box.top + box.height * 0.70;
    return { chipEl, item, ax, ay, desiredY: ay !== null ? ay : fallbackTop };
  }).filter(Boolean);

  // Position chips proportionally on left/right sides with collision avoidance
  const sideGap = isCompact ? 0 : isTablet ? 4 : -8;
  const minSep = isCompact ? 8 : 12;

  ["left", "right"].forEach((side) => {
    const sideEntries = entries
      .filter((e) => e.item.side === side)
      .sort((a, b) => a.desiredY - b.desiredY);

    let lastBottom = -Infinity;
    sideEntries.forEach((e) => {
      const h = e.chipEl.offsetHeight || (isCompact ? 34 : 52);
      let top = e.desiredY - h / 2;
      if (top < 4) top = 4;
      if (top < lastBottom + minSep) top = lastBottom + minSep;
      if (top + h > box.stageH - 2) {
        top = Math.max(4, box.stageH - 2 - h);
      }
      e.chipEl.style.top = `${top.toFixed(1)}px`;
      e.chipEl.style.bottom = "auto";
      if (side === "left") {
        e.chipEl.style.left = `${sideGap}px`;
        e.chipEl.style.right = "auto";
      } else {
        e.chipEl.style.right = `${sideGap}px`;
        e.chipEl.style.left = "auto";
      }
      e.chipEl.style.transform = "";
      lastBottom = top + h;
    });
  });

  // Leader lines & organ dots removed to keep the 3D rotating body clean
  if (dom.ssCalloutLines) {
    while (dom.ssCalloutLines.firstChild) {
      dom.ssCalloutLines.removeChild(dom.ssCalloutLines.firstChild);
    }
  }
}

function renderScreensaverHudChips(setIndex, activeModuleId = null, animate = true) {
  if (!dom.ssFloatChips || dom.ssFloatChips.length === 0) return;
  const chips = SCREENSAVER_HUD_SETS[setIndex % SCREENSAVER_HUD_SETS.length];
  if (!chips) return;

  let pending = dom.ssFloatChips.length;
  dom.ssFloatChips.forEach((chipEl, idx) => {
    const item = chips[idx];
    if (!item) {
      pending -= 1;
      return;
    }

    const applyState = () => {
      const isMatch = Boolean(activeModuleId && item.moduleId === activeModuleId);
      chipEl.classList.toggle("is-active", isMatch);
      chipEl.classList.toggle("is-dimmed", Boolean(activeModuleId) && !isMatch);
    };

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
      applyState();
      pending -= 1;
      if (pending <= 0) {
        requestAnimationFrame(layoutScreensaverChipsAndLines);
      }
    };

    if (!animate) {
      applyChip();
      return;
    }

    setTimeout(() => {
      chipEl.classList.add("is-swapping");
      setTimeout(applyChip, 220);
    }, idx * 55);
  });
}

function syncActiveHudChipHighlight(activeModuleId) {
  if (!dom.ssFloatChips || dom.ssFloatChips.length === 0) return;
  const chips = SCREENSAVER_HUD_SETS[state.screensaverHudSetIndex % SCREENSAVER_HUD_SETS.length];
  if (!chips) return;
  dom.ssFloatChips.forEach((chipEl, idx) => {
    const item = chips[idx];
    const isMatch = Boolean(item && activeModuleId && item.moduleId === activeModuleId);
    chipEl.classList.toggle("is-active", isMatch);
    chipEl.classList.toggle("is-dimmed", Boolean(activeModuleId) && !isMatch);
  });
  requestAnimationFrame(layoutScreensaverChipsAndLines);
}

function renderScreensaverSpotlight() {
  const mod = CLINICAL_MODULES[state.screensaverIndex % CLINICAL_MODULES.length];
  if (dom.ssModIndex) dom.ssModIndex.textContent = `${mod.number} / 0${CLINICAL_MODULES.length}`;
  dom.ssModTitle.textContent = mod.title;
  dom.ssModTagline.textContent = mod.tagline;

  const beaconPos = ORGAN_BEACON_POS[mod.id];
  if (dom.ssOrganBeacon && beaconPos) {
    dom.ssOrganBeacon.style.left = `${beaconPos.x}%`;
    dom.ssOrganBeacon.style.top = `${beaconPos.y}%`;
  } else if (dom.ssOrganBeacon && mod.hotspotCoords) {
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

  if (dom.ssSpotlight) {
    dom.ssSpotlight.classList.remove("is-elevated");
    void dom.ssSpotlight.offsetWidth;
    dom.ssSpotlight.classList.add("is-elevated");
  }

  dom.ssModParams.innerHTML = "";
  mod.keyParameters.slice(0, 5).forEach((param) => {
    const chip = document.createElement("span");
    chip.className = "param-chip";
    chip.textContent = param;
    dom.ssModParams.appendChild(chip);
  });

  // Always keep the right-hand 3D body chips synchronized with the left spotlight card
  const targetSetIdx = getHudSetIndexForModule(mod.id);
  if (targetSetIdx !== state.screensaverHudSetIndex) {
    state.screensaverHudSetIndex = targetSetIdx;
    renderScreensaverHudChips(targetSetIdx, mod.id, true);
  } else {
    syncActiveHudChipHighlight(mod.id);
  }
}

const ssGesture = { active: false, x: 0, y: 0, scrollTop: 0, moved: false };

function activateScreensaver() {
  if (state.screensaverActive) return;
  state.screensaverActive = true;
  ssGesture.active = false;
  ssGesture.moved = false;
  state.screensaverIndex = CLINICAL_MODULES.findIndex((m) => m.id === state.activeModuleId);
  if (state.screensaverIndex < 0) state.screensaverIndex = 0;

  const initialMod = CLINICAL_MODULES[state.screensaverIndex];
  state.screensaverHudSetIndex = getHudSetIndexForModule(initialMod.id);
  renderScreensaverHudChips(state.screensaverHudSetIndex, initialMod.id, false);
  renderScreensaverSpotlight();
  dom.screensaver.scrollTop = 0;
  document.documentElement.classList.add("is-screensaver-open");
  document.body.classList.add("is-screensaver-open");
  dom.screensaver.hidden = false;
  dom.screensaver.setAttribute("aria-hidden", "false");
  syncBackgroundSvgAnimations();
  requestAnimationFrame(() => {
    dom.screensaver.classList.add("is-visible");
    layoutScreensaverChipsAndLines();
  });
  setTimeout(layoutScreensaverChipsAndLines, 160);

  clearInterval(screensaverIntervalId);
  screensaverIntervalId = setInterval(() => {
    dom.ssSpotlight.style.opacity = "0";
    dom.ssSpotlight.classList.remove("is-elevated");

    setTimeout(() => {
      state.screensaverIndex = (state.screensaverIndex + 1) % CLINICAL_MODULES.length;
      renderScreensaverSpotlight();
      dom.ssSpotlight.style.opacity = "1";
    }, 280);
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
  syncBackgroundSvgAnimations();
  setTimeout(() => {
    if (!state.screensaverActive) {
      dom.screensaver.hidden = true;
    }
  }, 450);
  resetIdleTimer();
}

function resetIdleTimer() {
  clearTimeout(idleTimerId);
  if (!state.screensaverActive && !state.videoOpen && !state.loopCarouselOpen) {
    idleTimerId = setTimeout(activateScreensaver, EXHIBITION_CONFIG.idleTimeoutMs);
  }
}

/* ============================================================================
 * FULLSCREEN SEAMLESS MULTI-ITEM LOOP CAROUSEL (1 → 2 → 3 → 1 …)
 * ============================================================================ */

const LOOP_STORAGE_KEY = "blt_loop_playlist_v1";
let lcHudHideTimerId = null;

function getAvailableLoopLibrary() {
  const items = [];
  const pushFrom = (source, fallbackThumb, fallbackCategory, idPrefix) => {
    const vids = getDemoVideos(source);
    vids.forEach((v, idx) => {
      if (!v || !v.src) return;
      items.push({
        id: `${idPrefix}-${idx}`,
        src: v.src,
        name: v.title || source.title || "Product Showcase",
        shortName: v.tabLabel ? `${source.shortTitle || source.title} · ${v.tabLabel}` : (source.shortTitle || source.title || v.title),
        category: fallbackCategory,
        thumb: fallbackThumb
      });
    });
  };
  const c100 = getModuleById("diagnostic-gases");
  if (c100) pushFrom({ ...c100, shortTitle: "BioView C100" }, "./assets/wf-icon-c100.png", "Airway Scope", "c100");
  const bf = WORKFLOW_NODES.biofusion;
  if (bf) pushFrom({ ...bf, shortTitle: "BioFusion P/S/M" }, "./assets/wf-icon-biofusion.png?v=4", "Infusion Pumps", "biofusion");
  const cms = WORKFLOW_NODES["central-station"];
  if (cms) pushFrom({ ...cms, shortTitle: "BioVision CMS" }, "./assets/wf-icon-central.png?v=4", "Central Station", "cms");
  return items;
}

function loadSavedLoopSelection(library) {
  try {
    const raw = localStorage.getItem(LOOP_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter((id) => library.some((it) => it.id === id));
        if (valid.length > 0) return new Set(valid);
      }
    }
  } catch (_) {}
  return new Set(library.map((it) => it.id));
}

function saveLoopSelection(selectedSet) {
  try {
    localStorage.setItem(LOOP_STORAGE_KEY, JSON.stringify(Array.from(selectedSet)));
  } catch (_) {}
}

function syncLoopModalCount() {
  if (!dom.ssLoopList || !dom.ssLoopCount || !dom.ssLoopStart) return;
  const checked = dom.ssLoopList.querySelectorAll('input[type="checkbox"]:checked').length;
  dom.ssLoopCount.textContent = `${checked} selected`;
  dom.ssLoopStart.disabled = checked === 0;
}

function openLoopSettingsModal() {
  if (!dom.ssLoopModal || !dom.ssLoopList) return;
  const library = getAvailableLoopLibrary();
  const saved = loadSavedLoopSelection(library);
  dom.ssLoopList.innerHTML = "";
  library.forEach((item) => {
    const row = document.createElement("label");
    row.className = "ss-loop-item";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.value = item.id;
    cb.checked = saved.has(item.id);
    cb.addEventListener("change", () => {
      row.classList.toggle("is-checked", cb.checked);
      syncLoopModalCount();
    });
    row.classList.toggle("is-checked", cb.checked);

    const thumb = document.createElement("span");
    thumb.className = "ss-loop-item-thumb";
    const img = document.createElement("img");
    img.src = item.thumb;
    img.alt = "";
    thumb.appendChild(img);

    const meta = document.createElement("span");
    meta.className = "ss-loop-item-meta";
    const nameEl = document.createElement("strong");
    nameEl.textContent = item.shortName;
    const catEl = document.createElement("span");
    catEl.textContent = item.category;
    meta.appendChild(nameEl);
    meta.appendChild(catEl);

    const check = document.createElement("span");
    check.className = "ss-loop-check";
    check.setAttribute("aria-hidden", "true");

    row.appendChild(cb);
    row.appendChild(thumb);
    row.appendChild(meta);
    row.appendChild(check);
    dom.ssLoopList.appendChild(row);
  });
  syncLoopModalCount();
  dom.ssLoopModal.hidden = false;
}

function closeLoopSettingsModal() {
  if (!dom.ssLoopModal) return;
  dom.ssLoopModal.hidden = true;
}

function showLoopHudTemporarily(ms = 2400) {
  if (!dom.lcOverlay || !state.loopCarouselOpen) return;
  dom.lcOverlay.classList.add("is-hud-visible");
  clearTimeout(lcHudHideTimerId);
  lcHudHideTimerId = setTimeout(() => {
    if (dom.lcOverlay) dom.lcOverlay.classList.remove("is-hud-visible");
  }, ms);
}

function playLoopCarouselIndex(idx) {
  if (!dom.lcVideo || !state.loopCarouselOpen) return;
  const list = state.loopCarouselPlaylist;
  if (!list || list.length === 0) return;
  const wrapped = ((idx % list.length) + list.length) % list.length;
  state.loopCarouselIndex = wrapped;
  const item = list[wrapped];
  if (dom.lcStatus) {
    dom.lcStatus.textContent = `${wrapped + 1} / ${list.length} · ${item.shortName}`;
  }
  dom.lcVideo.loop = list.length === 1;
  dom.lcVideo.muted = false;
  dom.lcVideo.src = item.src;
  dom.lcVideo.load();
  const p = dom.lcVideo.play();
  if (p && typeof p.catch === "function") {
    p.catch(() => {
      if (!state.loopCarouselOpen) return;
      dom.lcVideo.muted = true;
      dom.lcVideo.play().catch(() => {});
    });
  }
}

function startLoopCarouselFromModal() {
  if (!dom.ssLoopList || !dom.lcOverlay || !dom.lcVideo) return;
  const library = getAvailableLoopLibrary();
  const chosenIds = Array.from(dom.ssLoopList.querySelectorAll('input[type="checkbox"]:checked')).map((el) => el.value);
  if (chosenIds.length === 0) return;
  saveLoopSelection(new Set(chosenIds));
  const playlist = library.filter((it) => chosenIds.includes(it.id));
  closeLoopSettingsModal();

  state.loopCarouselOpen = true;
  state.loopCarouselPlaylist = playlist;
  state.loopCarouselIndex = 0;
  clearTimeout(idleTimerId);
  clearTimeout(lcHudHideTimerId);

  dom.lcOverlay.hidden = false;
  dom.lcOverlay.classList.remove("is-hud-visible");
  document.body.classList.add("is-video-open", "is-video-fs");
  syncBackgroundSvgAnimations();

  try {
    if (dom.lcOverlay.requestFullscreen) {
      dom.lcOverlay.requestFullscreen().catch(() => {});
    } else if (dom.lcOverlay.webkitRequestFullscreen) {
      dom.lcOverlay.webkitRequestFullscreen();
    }
  } catch (_) {}

  playLoopCarouselIndex(0);
}

function stopLoopCarousel() {
  if (!state.loopCarouselOpen || !dom.lcOverlay || !dom.lcVideo) return;
  if (getFullscreenElement() === dom.lcOverlay) {
    try {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } catch (_) {}
  }
  clearTimeout(lcHudHideTimerId);
  dom.lcVideo.pause();
  dom.lcVideo.removeAttribute("src");
  dom.lcVideo.load();
  state.loopCarouselOpen = false;
  state.loopCarouselPlaylist = [];
  state.loopCarouselIndex = 0;
  dom.lcOverlay.classList.remove("is-hud-visible");
  dom.lcOverlay.hidden = true;
  document.body.classList.remove("is-video-open", "is-video-fs");
  syncBackgroundSvgAnimations();
  resetIdleTimer();
}

/* ============================================================================
 * OFFLINE PRODUCT DEMO VIDEO PLAYER (LOOP + FULLSCREEN + IDLE LOCK)
 * ============================================================================ */

function formatVideoTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const whole = Math.floor(sec);
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function syncVideoPlayUI() {
  if (!dom.vpVideo || !dom.vpPlayIcon || !dom.vpStage || !dom.vpPlayBtn) return;
  const paused = dom.vpVideo.paused;
  dom.vpStage.classList.toggle("is-paused", paused);
  if (dom.videoModal) dom.videoModal.classList.toggle("is-paused", paused);
  dom.vpPlayBtn.setAttribute("aria-label", paused ? "Play" : "Pause");
  dom.vpPlayIcon.innerHTML = paused
    ? '<path d="M8 5.5L19 12L8 18.5V5.5Z" />'
    : '<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';
}

function syncVideoLoopUI() {
  const on = Boolean(state.videoLoop);
  if (dom.vpVideo) dom.vpVideo.loop = on;
  if (dom.vpLoopBtn) {
    dom.vpLoopBtn.classList.toggle("is-on", on);
    dom.vpLoopBtn.setAttribute("aria-pressed", String(on));
    dom.vpLoopBtn.setAttribute("aria-label", on ? "Loop playback on" : "Loop playback off");
  }
  if (dom.vpLoopLabel) {
    dom.vpLoopLabel.textContent = on ? "LOOP ON" : "LOOP OFF";
  }
}

function syncVideoMuteUI() {
  if (!dom.vpVideo || !dom.vpMuteIcon || !dom.vpMuteBtn) return;
  const muted = dom.vpVideo.muted;
  dom.vpMuteBtn.setAttribute("aria-pressed", String(muted));
  dom.vpMuteBtn.setAttribute("aria-label", muted ? "Unmute" : "Mute");
  dom.vpMuteIcon.innerHTML = muted
    ? '<path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" /><path d="M16 9L21 15M21 9L16 15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />'
    : '<path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" /><path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5M18.5 6C21.2 8.7 21.2 15.3 18.5 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />';
}

function syncVideoProgressUI() {
  if (!dom.vpVideo || !dom.vpSeek || !dom.vpTimeCurrent || !dom.vpTimeDuration) return;
  const dur = dom.vpVideo.duration || 0;
  const cur = dom.vpVideo.currentTime || 0;
  const ratio = dur > 0 ? Math.min(1, Math.max(0, cur / dur)) : 0;
  dom.vpSeek.value = String(Math.round(ratio * 1000));
  dom.vpSeek.style.setProperty("--vp-progress", `${(ratio * 100).toFixed(2)}%`);
  dom.vpTimeCurrent.textContent = formatVideoTime(cur);
  dom.vpTimeDuration.textContent = formatVideoTime(dur);
}

function fitVideoStage() {
  if (!state.videoOpen || !dom.videoModal || !dom.vpShell || !dom.vpStage || !dom.vpVideo) return;
  const vw = dom.vpVideo.videoWidth;
  const vh = dom.vpVideo.videoHeight;
  const ratio = vw > 0 && vh > 0 ? vw / vh : (state.videoAspectRatio || 16 / 9);
  state.videoAspectRatio = ratio;

  const isFs = state.videoFullscreen || getFullscreenElement() === dom.videoModal;
  if (isFs) {
    dom.vpStage.style.width = "100vw";
    dom.vpStage.style.height = "100vh";
    dom.vpShell.style.width = "100vw";
    return;
  }

  const isMobile = window.innerWidth <= 768;
  const topbar = dom.vpShell.querySelector(".vp-topbar");
  const topH = topbar ? topbar.getBoundingClientRect().height : 44;

  const outerPadX = isMobile ? 16 : 28;
  const outerPadY = isMobile ? 16 : 28;
  const stagePadX = isMobile ? 12 : 16;
  const stagePadY = isMobile ? 10 : 14;

  const availW = Math.max(240, window.innerWidth - outerPadX - stagePadX);
  const availH = Math.max(150, window.innerHeight - outerPadY - topH - stagePadY);

  // Maximize video area while keeping exact native aspect ratio (zero black bars)
  const cappedW = Math.min(availW, 1340);
  let fitW = cappedW;
  let fitH = fitW / ratio;
  if (fitH > availH) {
    fitH = availH;
    fitW = fitH * ratio;
  }

  fitW = Math.floor(fitW);
  fitH = Math.floor(fitH);
  dom.vpStage.style.width = `${fitW}px`;
  dom.vpStage.style.height = `${fitH}px`;
  dom.vpShell.style.width = `${Math.max(300, fitW + stagePadX)}px`;
}

function syncVideoFullscreenUI() {
  if (!dom.videoModal || !dom.vpFullscreenBtn || !dom.vpFullscreenLabel || !dom.vpFsIcon) return;
  const isFs = state.videoFullscreen || getFullscreenElement() === dom.videoModal;
  dom.videoModal.classList.toggle("is-fullscreen", isFs);
  document.body.classList.toggle("is-video-fs", isFs && state.videoOpen);
  dom.vpFullscreenBtn.setAttribute("aria-pressed", String(isFs));
  dom.vpFullscreenLabel.textContent = isFs ? "Exit Fullscreen" : "Fullscreen";
  dom.vpFsIcon.innerHTML = isFs
    ? '<path d="M9 4V7.5C9 8.3 8.3 9 7.5 9H4M20 9H16.5C15.7 9 15 8.3 15 7.5V4M15 20V16.5C15 15.7 15.7 15 16.5 15H20M4 15H7.5C8.3 15 9 15.7 9 16.5V20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />'
    : '<path d="M4 9V5.5C4 4.7 4.7 4 5.5 4H9M15 4H18.5C19.3 4 20 4.7 20 5.5V9M20 15V18.5C20 19.3 19.3 20 18.5 20H15M9 20H5.5C4.7 20 4 19.3 4 18.5V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />';
  requestAnimationFrame(fitVideoStage);
}

let videoControlsHideTimerId = null;
let videoEndReturnTimerId = null;
let videoSeeking = false;

function cancelVideoEndAutoReturn() {
  clearTimeout(videoEndReturnTimerId);
  videoEndReturnTimerId = null;
}
const videoSwipe = { active: false, startX: 0, startY: 0, moved: false, justSwiped: false };

function getDemoVideos(item) {
  if (!item) return [];
  if (Array.isArray(item.demoVideos) && item.demoVideos.length > 0) return item.demoVideos;
  if (item.demoVideo) return [item.demoVideo];
  return [];
}

function renderVideoPlaylistTabs() {
  if (!dom.vpPlaylistTabs) return;
  const list = state.videoPlaylist || [];
  const multi = list.length > 1;
  dom.vpPlaylistTabs.hidden = !multi;
  if (dom.vpPrevBtn) dom.vpPrevBtn.hidden = !multi;
  if (dom.vpNextBtn) dom.vpNextBtn.hidden = !multi;

  dom.vpPlaylistTabs.innerHTML = "";
  if (!multi) return;

  list.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vp-pl-tab" + (idx === state.videoIndex ? " is-active" : "");
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(idx === state.videoIndex));
    btn.textContent = item.tabLabel || `${idx + 1}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      loadVideoAtIndex(idx);
    });
    dom.vpPlaylistTabs.appendChild(btn);
  });
}

function loadVideoAtIndex(idx) {
  const list = state.videoPlaylist || [];
  if (list.length === 0) return;
  const wrapped = ((idx % list.length) + list.length) % list.length;
  state.videoIndex = wrapped;
  const videoMeta = list[wrapped];
  state.videoAspectRatio = videoMeta.aspectRatio || 16 / 9;
  state.videoOpenedAt = Date.now();
  videoSeeking = false;
  cancelVideoEndAutoReturn();
  clearTimeout(videoControlsHideTimerId);

  if (dom.vpBadge) dom.vpBadge.textContent = videoMeta.badge || "PRODUCT";
  if (dom.vpTitle) dom.vpTitle.textContent = videoMeta.title || "Product Showcase";
  renderVideoPlaylistTabs();

  const hasSrc = Boolean(videoMeta.src);
  if (!hasSrc) {
    // Show polished placeholder slot cleanly (no broken video tag)
    dom.vpVideo.pause();
    dom.vpVideo.removeAttribute("src");
    dom.vpVideo.load();
    if (dom.vpStage) {
      dom.vpStage.classList.add("is-placeholder");
      dom.vpStage.classList.remove("is-paused");
    }
    if (dom.videoModal) {
      dom.videoModal.classList.add("is-placeholder");
      dom.videoModal.classList.remove("is-paused", "is-controls-visible");
    }
    if (dom.vpPlaceholder) dom.vpPlaceholder.hidden = false;
    if (dom.vpPhTitle) dom.vpPhTitle.textContent = videoMeta.placeholderTitle || videoMeta.title || "Coming Soon";
    if (dom.vpPhSub) dom.vpPhSub.textContent = videoMeta.placeholderSub || "Coming soon.";
    fitVideoStage();
    return;
  }

  if (dom.vpStage) dom.vpStage.classList.remove("is-placeholder");
  if (dom.videoModal) dom.videoModal.classList.remove("is-placeholder");
  if (dom.vpPlaceholder) dom.vpPlaceholder.hidden = true;

  dom.vpVideo.loop = Boolean(state.videoLoop);
  dom.vpVideo.autoplay = true;
  dom.vpVideo.muted = false;
  dom.vpVideo.src = videoMeta.src;

  // Start with progress bar hidden during auto-playback
  dom.videoModal.classList.remove("is-controls-visible", "is-paused");

  // Optimistically show playing state immediately so center pause overlay never flashes on open
  if (dom.vpStage) dom.vpStage.classList.remove("is-paused");
  if (dom.vpPlayBtn) dom.vpPlayBtn.setAttribute("aria-label", "Pause");
  if (dom.vpPlayIcon) {
    dom.vpPlayIcon.innerHTML = '<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';
  }

  syncVideoFullscreenUI();
  syncVideoLoopUI();
  fitVideoStage();
  syncVideoProgressUI();
  syncVideoMuteUI();

  dom.vpVideo.load();
  const p = dom.vpVideo.play();
  if (p && typeof p.then === "function") {
    p.then(() => {
      syncVideoPlayUI();
    }).catch(() => {
      // Fallback to muted autoplay if browser blocks unmuted autoplay
      if (!state.videoOpen) return;
      dom.vpVideo.muted = true;
      syncVideoMuteUI();
      const p2 = dom.vpVideo.play();
      if (p2 && typeof p2.then === "function") {
        p2.then(syncVideoPlayUI).catch(syncVideoPlayUI);
      } else {
        syncVideoPlayUI();
      }
    });
  } else {
    syncVideoPlayUI();
  }
}

function stepVideoPlaylist(delta) {
  if (!state.videoOpen || (state.videoPlaylist || []).length < 2) return;
  loadVideoAtIndex(state.videoIndex + delta);
}

function hideVideoControls() {
  clearTimeout(videoControlsHideTimerId);
  if (!dom.videoModal) return;
  if (dom.vpVideo && dom.vpVideo.paused) return;
  if (videoSeeking) return;
  dom.videoModal.classList.remove("is-controls-visible");
}

function showVideoControlsTemporarily(delayMs = 2400) {
  if (!dom.videoModal || !state.videoOpen) return;
  if (dom.vpStage && dom.vpStage.classList.contains("is-placeholder")) return;
  syncVideoProgressUI();
  dom.videoModal.classList.add("is-controls-visible");
  clearTimeout(videoControlsHideTimerId);
  if (dom.vpVideo && !dom.vpVideo.paused && !videoSeeking) {
    videoControlsHideTimerId = setTimeout(hideVideoControls, delayMs);
  }
}

function openVideoPlayer(videosInput, startIndex = 0) {
  const list = Array.isArray(videosInput) ? videosInput : (videosInput ? [videosInput] : []);
  if (list.length === 0 || !dom.videoModal || !dom.vpVideo) return;
  // Pause the 60s idle screensaver timer while video is active (stays looping indefinitely)
  state.videoOpen = true;
  state.videoFullscreen = false;
  state.videoLoop = true;
  state.videoPlaylist = list;
  clearTimeout(idleTimerId);
  clearTimeout(videoControlsHideTimerId);

  dom.videoModal.hidden = false;
  document.documentElement.classList.add("is-screensaver-open");
  document.body.classList.add("is-screensaver-open", "is-video-open");
  syncBackgroundSvgAnimations();
  loadVideoAtIndex(startIndex);
}

function closeVideoPlayer() {
  if (!dom.videoModal || !dom.vpVideo) return;
  if (getFullscreenElement() === dom.videoModal) {
    try {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } catch (_) {}
  }
  dom.vpVideo.pause();
  dom.vpVideo.removeAttribute("src");
  dom.vpVideo.load();

  clearTimeout(videoControlsHideTimerId);
  cancelVideoEndAutoReturn();
  videoSeeking = false;
  state.videoOpen = false;
  state.videoFullscreen = false;
  state.videoPlaylist = [];
  state.videoIndex = 0;
  if (dom.vpStage) dom.vpStage.classList.remove("is-placeholder", "is-paused");
  if (dom.vpPlaceholder) dom.vpPlaceholder.hidden = true;
  dom.videoModal.classList.remove("is-fullscreen", "is-controls-visible", "is-paused", "is-placeholder");
  dom.videoModal.hidden = true;
  if (!state.screensaverActive) {
    document.documentElement.classList.remove("is-screensaver-open");
    document.body.classList.remove("is-screensaver-open");
  }
  document.body.classList.remove("is-video-open", "is-video-fs");
  syncVideoFullscreenUI();
  syncBackgroundSvgAnimations();
  resetIdleTimer();
}

function toggleVideoPlayPause() {
  if (!dom.vpVideo || !state.videoOpen) return;
  if (dom.vpVideo.paused) {
    dom.vpVideo.play().catch(() => {});
  } else {
    dom.vpVideo.pause();
  }
  syncVideoPlayUI();
}

function toggleVideoFullscreen() {
  if (!dom.videoModal || !state.videoOpen) return;
  const currentlyFs = state.videoFullscreen || getFullscreenElement() === dom.videoModal;
  if (!currentlyFs) {
    state.videoFullscreen = true;
    // Immediately auto-hide floating topbar & progress bar in fullscreen while playing
    if (dom.vpVideo && !dom.vpVideo.paused && !videoSeeking) {
      clearTimeout(videoControlsHideTimerId);
      dom.videoModal.classList.remove("is-controls-visible");
    }
    try {
      if (dom.videoModal.requestFullscreen) {
        dom.videoModal.requestFullscreen().catch(() => {});
      } else if (dom.videoModal.webkitRequestFullscreen) {
        dom.videoModal.webkitRequestFullscreen();
      }
    } catch (_) {}
  } else {
    state.videoFullscreen = false;
    if (getFullscreenElement() === dom.videoModal) {
      try {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      } catch (_) {}
    }
  }
  syncVideoFullscreenUI();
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
      closeVideoPlayer();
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
  document.addEventListener("fullscreenchange", () => {
    syncFullscreenButton();
    if (state.videoOpen) {
      if (getFullscreenElement() === dom.videoModal) {
        state.videoFullscreen = true;
      } else if (state.videoFullscreen && !getFullscreenElement()) {
        state.videoFullscreen = false;
      }
      syncVideoFullscreenUI();
    }
  });
  document.addEventListener("webkitfullscreenchange", () => {
    syncFullscreenButton();
    if (state.videoOpen) syncVideoFullscreenUI();
  });

  // Hero video trigger bindings (Workflow: CMS 2-video playlist & BioFusion; Body View: BioView C100)
  if (dom.wfHeroMedia) {
    dom.wfHeroMedia.addEventListener("click", (e) => {
      const vids = getDemoVideos(WORKFLOW_NODES[state.activeWorkflowId]);
      if (vids.length > 0) {
        e.stopPropagation();
        openVideoPlayer(vids, 0);
      }
    });
  }
  if (dom.wfVideoPill) {
    dom.wfVideoPill.addEventListener("click", (e) => {
      e.stopPropagation();
      const vids = getDemoVideos(WORKFLOW_NODES[state.activeWorkflowId]);
      if (vids.length > 0) openVideoPlayer(vids, 0);
    });
  }
  if (dom.detailHeroMedia) {
    dom.detailHeroMedia.addEventListener("click", (e) => {
      const vids = getDemoVideos(getModuleById(state.activeModuleId));
      if (vids.length > 0) {
        e.stopPropagation();
        openVideoPlayer(vids, 0);
      }
    });
  }
  if (dom.detailVideoPill) {
    dom.detailVideoPill.addEventListener("click", (e) => {
      e.stopPropagation();
      const vids = getDemoVideos(getModuleById(state.activeModuleId));
      if (vids.length > 0) openVideoPlayer(vids, 0);
    });
  }
  if (dom.vpPrevBtn) {
    dom.vpPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stepVideoPlaylist(-1);
    });
  }
  if (dom.vpNextBtn) {
    dom.vpNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stepVideoPlaylist(1);
    });
  }
  if (dom.vpPhBackBtn) {
    dom.vpPhBackBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      loadVideoAtIndex(0);
    });
  }

  // Video player modal controls
  if (dom.vpCloseBtn) {
    dom.vpCloseBtn.addEventListener("click", closeVideoPlayer);
  }
  if (dom.vpFullscreenBtn) {
    dom.vpFullscreenBtn.addEventListener("click", toggleVideoFullscreen);
  }
  if (dom.vpPlayBtn) {
    dom.vpPlayBtn.addEventListener("click", toggleVideoPlayPause);
  }
  if (dom.vpTopbar) {
    dom.vpTopbar.addEventListener("pointerenter", () => {
      cancelVideoEndAutoReturn();
      if (state.videoFullscreen) showVideoControlsTemporarily(3600);
    });
    dom.vpTopbar.addEventListener("pointerdown", () => {
      cancelVideoEndAutoReturn();
      if (state.videoFullscreen) showVideoControlsTemporarily(3600);
    });
  }
  if (dom.videoModal) {
    dom.videoModal.addEventListener("mousemove", (e) => {
      if (!state.videoOpen || !state.videoFullscreen) return;
      if (Math.abs(e.movementX) > 0 || Math.abs(e.movementY) > 0) {
        cancelVideoEndAutoReturn();
        showVideoControlsTemporarily(2400);
      }
    });
  }
  if (dom.vpControls) {
    // Prevent clicks/drags on control bar from toggling play/pause on parent stage
    dom.vpControls.addEventListener("click", (e) => {
      cancelVideoEndAutoReturn();
      e.stopPropagation();
    });
    dom.vpControls.addEventListener("pointerenter", () => {
      cancelVideoEndAutoReturn();
      showVideoControlsTemporarily(3200);
    });
    dom.vpControls.addEventListener("pointerdown", () => {
      cancelVideoEndAutoReturn();
      showVideoControlsTemporarily(3200);
    });
  }
  if (dom.vpStage) {
    dom.vpStage.addEventListener("pointerdown", (e) => {
      if ((state.videoPlaylist || []).length < 2) return;
      if (dom.vpControls && dom.vpControls.contains(e.target)) return;
      if (e.target.closest && e.target.closest(".vp-nav-arrow, .vp-ph-back-btn")) return;
      videoSwipe.active = true;
      videoSwipe.startX = e.clientX;
      videoSwipe.startY = e.clientY;
      videoSwipe.moved = false;
      videoSwipe.justSwiped = false;
    });
    dom.vpStage.addEventListener("pointermove", (e) => {
      if (!videoSwipe.active) return;
      const dx = e.clientX - videoSwipe.startX;
      const dy = e.clientY - videoSwipe.startY;
      if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy)) {
        videoSwipe.moved = true;
      }
    });
    dom.vpStage.addEventListener("pointerup", (e) => {
      if (!videoSwipe.active) return;
      const dx = e.clientX - videoSwipe.startX;
      const dy = e.clientY - videoSwipe.startY;
      videoSwipe.active = false;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        videoSwipe.justSwiped = true;
        stepVideoPlaylist(dx < 0 ? 1 : -1);
        setTimeout(() => { videoSwipe.justSwiped = false; }, 120);
      }
    });
    dom.vpStage.addEventListener("pointercancel", () => {
      videoSwipe.active = false;
    });
    dom.vpStage.addEventListener("click", (e) => {
      if (videoSwipe.justSwiped) return;
      if (dom.vpControls && dom.vpControls.contains(e.target)) return;
      if (dom.vpStage.classList.contains("is-placeholder")) return;
      if (e.target.closest && e.target.closest(".vp-nav-arrow, .vp-ph-back-btn")) return;
      // Guard against accidental immediate tap right as the modal opens
      if (Date.now() - state.videoOpenedAt < 250) return;
      toggleVideoPlayPause();
    });
    // Reveal progress bar transiently when moving mouse over video (ignoring initial open frame)
    dom.vpStage.addEventListener("mousemove", (e) => {
      if (!state.videoOpen || Date.now() - state.videoOpenedAt < 450) return;
      if (Math.abs(e.movementX) > 0 || Math.abs(e.movementY) > 0) {
        showVideoControlsTemporarily(2400);
      }
    });
    dom.vpStage.addEventListener("mouseleave", () => {
      if (dom.vpVideo && !dom.vpVideo.paused && !videoSeeking) {
        clearTimeout(videoControlsHideTimerId);
        videoControlsHideTimerId = setTimeout(hideVideoControls, 700);
      }
    });
  }
  if (dom.vpMuteBtn) {
    dom.vpMuteBtn.addEventListener("click", () => {
      if (!dom.vpVideo) return;
      dom.vpVideo.muted = !dom.vpVideo.muted;
      syncVideoMuteUI();
      showVideoControlsTemporarily(2400);
    });
  }
  if (dom.vpLoopBtn) {
    dom.vpLoopBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.videoLoop = !state.videoLoop;
      if (state.videoLoop) cancelVideoEndAutoReturn();
      syncVideoLoopUI();
      showVideoControlsTemporarily(2400);
    });
  }
  if (dom.vpSeek) {
    dom.vpSeek.addEventListener("pointerdown", () => {
      videoSeeking = true;
      showVideoControlsTemporarily(4000);
    });
    dom.vpSeek.addEventListener("pointerup", () => {
      videoSeeking = false;
      showVideoControlsTemporarily(2400);
    });
    dom.vpSeek.addEventListener("input", () => {
      if (!dom.vpVideo || !Number.isFinite(dom.vpVideo.duration) || dom.vpVideo.duration <= 0) return;
      const ratio = Number(dom.vpSeek.value) / 1000;
      dom.vpVideo.currentTime = ratio * dom.vpVideo.duration;
      syncVideoProgressUI();
      showVideoControlsTemporarily(2600);
    });
    dom.vpSeek.addEventListener("change", () => {
      videoSeeking = false;
      showVideoControlsTemporarily(2200);
    });
  }
  if (dom.vpVideo) {
    dom.vpVideo.addEventListener("timeupdate", () => {
      // Skip progress bar DOM repaints while controls are hidden for smoother playback
      if (!state.videoOpen || !dom.videoModal) return;
      const visible =
        dom.videoModal.classList.contains("is-controls-visible") ||
        dom.vpVideo.paused ||
        videoSeeking;
      if (visible) syncVideoProgressUI();
    });
    dom.vpVideo.addEventListener("loadedmetadata", () => {
      syncVideoProgressUI();
      fitVideoStage();
    });
    dom.vpVideo.addEventListener("play", () => {
      cancelVideoEndAutoReturn();
      syncVideoPlayUI();
      if (Date.now() - state.videoOpenedAt >= 450) {
        clearTimeout(videoControlsHideTimerId);
        videoControlsHideTimerId = setTimeout(hideVideoControls, 1800);
      }
    });
    dom.vpVideo.addEventListener("pause", () => {
      syncVideoPlayUI();
      syncVideoProgressUI();
      if (dom.videoModal) dom.videoModal.classList.add("is-controls-visible");
      clearTimeout(videoControlsHideTimerId);
    });
    dom.vpVideo.addEventListener("ended", () => {
      // When LOOP OFF finishes playing with no further interaction, return cleanly to the previous page
      if (!state.videoOpen || state.videoLoop) return;
      cancelVideoEndAutoReturn();
      videoEndReturnTimerId = setTimeout(() => {
        if (state.videoOpen && !state.videoLoop && dom.vpVideo && dom.vpVideo.ended) {
          closeVideoPlayer();
        }
      }, 600);
    });
    dom.vpVideo.addEventListener("volumechange", syncVideoMuteUI);
  }
  window.addEventListener("resize", () => {
    if (state.videoOpen) fitVideoStage();
  });
  if (dom.videoModal) {
    dom.videoModal.addEventListener("click", (e) => {
      if (e.target === dom.videoModal && !state.videoFullscreen) {
        closeVideoPlayer();
      }
    });
  }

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

  // Direct-play shortcut on animated corner play badges in the connectivity topology
  document.querySelectorAll(".wf-demo-badge[data-wf-play]").forEach((badge) => {
    badge.addEventListener("click", (e) => {
      e.stopPropagation();
      const wfId = badge.getAttribute("data-wf-play");
      if (!wfId) return;
      selectWorkflowNode(wfId, true);
      const vids = getDemoVideos(WORKFLOW_NODES[wfId]);
      if (vids.length > 0) openVideoPlayer(vids, 0);
    });
  });

  // Standalone BioView C100 quick-demo card on connectivity diagram
  document.querySelectorAll("[data-module-play]").forEach((el) => {
    const launch = (e) => {
      e.stopPropagation();
      const modId = el.getAttribute("data-module-play");
      const vids = getDemoVideos(getModuleById(modId));
      if (vids.length > 0) openVideoPlayer(vids, 0);
    };
    el.addEventListener("click", launch);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        launch(e);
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
    if (state.videoOpen && (state.videoPlaylist || []).length > 1) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepVideoPlaylist(1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepVideoPlaylist(-1);
        return;
      }
    }
    if (e.key === "Escape") {
      if (state.loopCarouselOpen) {
        stopLoopCarousel();
        return;
      }
      if (dom.ssLoopModal && !dom.ssLoopModal.hidden) {
        closeLoopSettingsModal();
        return;
      }
      if (state.videoOpen) {
        closeVideoPlayer();
        return;
      }
      if (dom.brochureViewerModal && !dom.brochureViewerModal.hidden) closeBrochureImageViewer();
      if (dom.contactWallModal && !dom.contactWallModal.hidden) closeContactWallModal();
      if (state.modalOpen) closeBrochureModal();
      if (dom.qrQuickModal && !dom.qrQuickModal.hidden) closeQuickQrModal();
    }
  });

  // Home screen compact 3-product quick-demo strip (C100 -> BioFusion -> BioVision CMS)
  document.querySelectorAll("[data-ss-demo-module]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const modId = btn.getAttribute("data-ss-demo-module");
      const vids = getDemoVideos(getModuleById(modId));
      if (vids.length > 0) openVideoPlayer(vids, 0);
    });
  });
  document.querySelectorAll("[data-ss-demo-wf]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const wfId = btn.getAttribute("data-ss-demo-wf");
      const vids = getDemoVideos(WORKFLOW_NODES[wfId]);
      if (vids.length > 0) openVideoPlayer(vids, 0);
    });
  });

  // Home screen bottom-right loop playlist settings gear
  if (dom.btnSsSettings) {
    dom.btnSsSettings.addEventListener("click", (e) => {
      e.stopPropagation();
      openLoopSettingsModal();
    });
  }
  if (dom.ssLoopClose) dom.ssLoopClose.addEventListener("click", closeLoopSettingsModal);
  if (dom.ssLoopCancel) dom.ssLoopCancel.addEventListener("click", closeLoopSettingsModal);
  if (dom.ssLoopModal) {
    dom.ssLoopModal.addEventListener("click", (e) => {
      if (e.target === dom.ssLoopModal) closeLoopSettingsModal();
    });
  }
  if (dom.btnLoopSelectAll) {
    dom.btnLoopSelectAll.addEventListener("click", () => {
      if (!dom.ssLoopList) return;
      dom.ssLoopList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.checked = true;
        const row = cb.closest(".ss-loop-item");
        if (row) row.classList.add("is-checked");
      });
      syncLoopModalCount();
    });
  }
  if (dom.btnLoopClear) {
    dom.btnLoopClear.addEventListener("click", () => {
      if (!dom.ssLoopList) return;
      dom.ssLoopList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.checked = false;
        const row = cb.closest(".ss-loop-item");
        if (row) row.classList.remove("is-checked");
      });
      syncLoopModalCount();
    });
  }
  if (dom.ssLoopStart) dom.ssLoopStart.addEventListener("click", startLoopCarouselFromModal);

  // Fullscreen seamless loop overlay events (zero UI until tap/move)
  if (dom.lcVideo) {
    dom.lcVideo.addEventListener("ended", () => {
      if (!state.loopCarouselOpen) return;
      playLoopCarouselIndex(state.loopCarouselIndex + 1);
    });
  }
  if (dom.lcOverlay) {
    dom.lcOverlay.addEventListener("click", (e) => {
      if (e.target.closest && e.target.closest(".lc-hud")) return;
      if (dom.lcOverlay.classList.contains("is-hud-visible")) {
        clearTimeout(lcHudHideTimerId);
        dom.lcOverlay.classList.remove("is-hud-visible");
      } else {
        showLoopHudTemporarily(2600);
      }
    });
    dom.lcOverlay.addEventListener("mousemove", (e) => {
      if (!state.loopCarouselOpen) return;
      if (Math.abs(e.movementX) > 0 || Math.abs(e.movementY) > 0) {
        showLoopHudTemporarily(2400);
      }
    });
  }
  if (dom.lcNextBtn) {
    dom.lcNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      playLoopCarouselIndex(state.loopCarouselIndex + 1);
      showLoopHudTemporarily(2600);
    });
  }
  if (dom.lcExitBtn) {
    dom.lcExitBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stopLoopCarousel();
    });
  }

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
    if (
      e.target &&
      e.target.closest &&
      e.target.closest(".ss-demo-strip, .ss-demo-card, .ss-corner-dock, #btn-ss-settings")
    ) {
      return;
    }
    const scrollDelta = Math.abs(dom.screensaver.scrollTop - ssGesture.scrollTop);
    const wasMoved = ssGesture.moved || (ssGesture.active && scrollDelta > 6);
    ssGesture.active = false;
    ssGesture.moved = false;
    if (wasMoved) return;
    dismissScreensaver(e);
  });

  // Keep organ-aligned callout leader lines synced on resize/orientation change
  const relayoutCallouts = () => {
    if (state.screensaverActive) {
      requestAnimationFrame(layoutScreensaverChipsAndLines);
    }
  };
  window.addEventListener("resize", relayoutCallouts, { passive: true });
  window.addEventListener("orientationchange", () => setTimeout(relayoutCallouts, 120), { passive: true });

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
  initBody3dWebm();
  bindEvents();
  resetIdleTimer();

  // Open on the screensaver home screen; tap to enter the main app
  activateScreensaver();
}

init();
