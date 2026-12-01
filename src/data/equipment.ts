export type PartnerId = 'kofa' | 'hightop' | 'goldsite';

export type EquipmentCategory =
  | 'Biochemistry'
  | 'Specific Protein'
  | 'Immunology & CLIA'
  | 'POCT & Rapid'
  | 'Hematology'
  | 'Urinalysis'
  | 'Reagents'
  | 'Vials';

export type AvailabilityStatus = 'In Stock — Kathmandu' | 'Order Lead: 2–3 Weeks';

export interface PartnerBrand {
  id: PartnerId;
  shortName: string;
  legalName: string;
  logo: string;
  website: string;
  displayDomain: string;
  origin: string;
  established: string;
  specialty: string;
  description: string;
  collaboratedLines: string[];
}

export interface TechnicalSpec {
  label: string;
  value: string;
  unit?: string;
}

export interface VialColorMeta {
  id: string;
  label: string;
  shortLabel: string;
  hex: string;
  additive: string;
}

export interface DiagnosticEquipment {
  id: string;
  model: string;
  name: string;
  manufacturerId: PartnerId;
  manufacturerName: string;
  manufacturerUrl: string;
  category: EquipmentCategory;
  vialColor?: VialColorMeta;
  availability: AvailabilityStatus;
  summary: string;
  clinicalOverview: string;
  throughputHighlight: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  certifications: string[];
  warranty: string;
  applications: string[];
  specs: TechnicalSpec[];
}

export interface ServicePillar {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  kathmanduSla: string;
  outOfValleySla: string;
  standard: string;
}

export interface DeploymentCase {
  id: string;
  institution: string;
  location: string;
  scope: string;
  metricValue: string;
  metricUnit: string;
  metricContext: string;
  quote: string;
  contactPerson: string;
  contactRole: string;
}

export interface ProvinceCoverage {
  province: string;
  hubCities: string;
  dispatchWindow: string;
  coldChainMode: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_diagnostic_lab_1795782161465.jpg',
  alt: 'Automated clinical biochemistry and hematology analyzers installed inside a bright modern hospital diagnostic laboratory',
};

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: 'kofa',
    shortName: 'KOFA Biotech',
    legalName: 'Guangzhou KOFA Biotechnology Co., Ltd.',
    logo: '/assets/partners/kofa-logo.png',
    website: 'https://en.gzkofa.com/',
    displayDomain: 'en.gzkofa.com',
    origin: 'Guangzhou, China',
    established: 'Est. 2004',
    specialty: 'Chemiluminescence Immunoassay (CLIA) & Micro-Analysis POCT',
    description:
      'In vitro diagnostics specialist manufacturing automated chemiluminescence immunoassay platforms, fluorescence micro-analysis POCT analyzers, and matched clinical biochemistry reagents.',
    collaboratedLines: [
      'V919, AI-180 & AI-120S Automated CLIA Systems',
      'MA-V, MA-III, WA-I & MA-I Fluorescence POCT Series',
      'BRS-9000 & ELF 6800/6200/6000/3800/3200 Modular Automation',
    ],
  },
  {
    id: 'hightop',
    shortName: 'Hightop Biotech',
    legalName: 'Qingdao Hightop Biotech Co., Ltd.',
    logo: '/assets/partners/hightop-logo.png',
    website: 'https://www.hightopbio.com/',
    displayDomain: 'hightopbio.com',
    origin: 'Qingdao, China',
    established: 'Est. 2009',
    specialty: 'FIA, CLIA, Hematology, Biochemistry & Urinalysis',
    description:
      'Global IVD manufacturer supplying quantitative fluorescence immunoassay systems, automated CLIA analyzers, 3-diff and 5-diff hematology, biochemistry, and urinalysis instruments across 200+ countries.',
    collaboratedLines: [
      'Aurora-1000i CLIA & HTY-1600 / HTY-100 / RapidFF-1 FIA Series',
      'HT-5000 5-Diff & HT-3Diff Hematology · HTSH-2000 / HTSH-80 Chemistry',
      'HT-115A & HT-111A Automated Urine Chemistry Analyzers',
    ],
  },
  {
    id: 'goldsite',
    shortName: 'Goldsite Diagnostics',
    legalName: 'Goldsite Diagnostics Inc.',
    logo: '/assets/partners/goldsite-logo.png',
    website: 'https://en.goldsite.com.cn/',
    displayDomain: 'en.goldsite.com.cn',
    origin: 'Shenzhen, China',
    established: 'Est. 1999',
    specialty: 'Specific Protein Nephelometry, HPLC HbA1c, Biochemistry & POCT',
    description:
      'Established IVD innovator recognized for specific protein nephelometry analyzers, fully automatic clinical biochemistry systems, compact CBC hematology units, HPLC HbA1c platforms, and POCT analyzers.',
    collaboratedLines: [
      'Aristo, Aristo Ur, Omlipo, GPP-100 & Nephstar Specific Protein Line',
      'GSH-120, GSH-60 & GSH-50 Automated HPLC HbA1c Systems',
      'GBA-1000 Biochemistry, GH-3100 Hematology, A1c Go & FIA GO POCT',
    ],
  },
];

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  'Biochemistry',
  'Specific Protein',
  'Immunology & CLIA',
  'POCT & Rapid',
  'Hematology',
  'Urinalysis',
  'Reagents',
  'Vials',
];

export const DIAGNOSTIC_EQUIPMENT: DiagnosticEquipment[] = [
  {
    id: 'goldsite-gba-1000',
    model: 'GBA-1000',
    name: 'Goldsite Fully Automatic Clinical Biochemistry Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Biochemistry',
    availability: 'In Stock — Kathmandu',
    summary:
      'Benchtop random-access clinical chemistry system for routine hepatic, renal, lipid, electrolyte, and diabetes panels.',
    clinicalOverview:
      'Supplied in direct collaboration with Goldsite Diagnostics Inc. for hospital and reference laboratories across Nepal. Features continuous 2–8 °C onboard reagent cooling, automated probe collision protection, and reliable photometric precision for high-volume morning OPD workloads.',
    throughputHighlight: 'Routine + STAT Chemistry',
    image: '/assets/goldsite/gba-1000.jpg',
    imageAlt:
      'Goldsite GBA-1000 fully automatic clinical biochemistry analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'LIS HL7 Ready'],
    warranty: '24-month warranty + KTM Support Kathmandu AMC',
    applications: [
      'Hepatic panel (ALT, AST, ALP, GGT, Bilirubin) & renal profiles',
      'Blood lipids, fasting glucose, and metabolic indicators',
      'Continuous STAT sample loading with barcode indexing',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'System Format', value: 'Benchtop', unit: 'Random-access discrete' },
      { label: 'Reagent Cooling', value: '2–8 °C', unit: '24-hour onboard' },
      { label: 'Optical System', value: 'Multi-wavelength', unit: 'Photometric grating' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / ASTM' },
      { label: 'Power Protection', value: '100–240', unit: 'V AC · 50/60 Hz' },
    ],
  },
  {
    id: 'goldsite-gpp-100',
    model: 'GPP-100',
    name: 'Goldsite Automated Specific Protein Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Specific Protein',
    availability: 'In Stock — Kathmandu',
    summary:
      'Cartridge-based quantitative nephelometry analyzer for rapid CRP, ASO, RF, mALB, CysC, and HbA1c testing.',
    clinicalOverview:
      'Engineered by Goldsite Diagnostics Inc. for clinics, emergency departments, and mid-size hospital labs requiring accurate specific protein quantification without complex reagent preparation. Sealed single-test cartridges with factory RFID calibration minimize waste and operator hands-on time.',
    throughputHighlight: 'Cartridge Nephelometry',
    image: '/assets/goldsite/gpp-100.png',
    imageAlt:
      'Goldsite GPP-100 automated specific protein nephelometry analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'IFCC / NGSP Traceable'],
    warranty: '24-month warranty + calibration verification',
    applications: [
      'Inflammation & infection markers (hs-CRP, CRP, SAA)',
      'Rheumatology & renal screening (ASO, RF, mALB, CysC)',
      'Diabetes monitoring (HbA1c) & D-Dimer quantification',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Methodology', value: 'Nephelometry', unit: 'Rate & endpoint optical' },
      { label: 'Reagent Format', value: 'Single Cartridge', unit: 'RFID pre-calibrated' },
      { label: 'Sample Types', value: 'Whole Blood', unit: 'Serum, Plasma, Urine' },
      { label: 'Calibration', value: 'Factory RFID', unit: 'Zero manual curve prep' },
      { label: 'Connectivity', value: 'LIS / Thermal', unit: 'Built-in printer + LAN' },
    ],
  },
  {
    id: 'kofa-ai-180',
    model: 'AI-180',
    name: 'KOFA Automated Chemiluminescence Immunoassay Analyzer',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Immunology & CLIA',
    availability: 'In Stock — Kathmandu',
    summary:
      'Fully automated chemiluminescence immunoassay platform covering thyroid, fertility, tumor markers, and cardiac profiling.',
    clinicalOverview:
      'Supplied through our collaboration with Guangzhou KOFA Biotechnology Co., Ltd. Built for high-sensitivity clinical immunoassay laboratories requiring consistent batch precision, ready-to-use refrigerated reagent packs, and dependable cold-chain reagent replenishment across Nepal.',
    throughputHighlight: '180 tests / hr',
    image: '/assets/kofa/ai-180.jpg',
    imageAlt:
      'KOFA AI-180 automated chemiluminescence immunoassay analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'LIS Bi-Directional'],
    warranty: '24-month warranty + 2–8 °C cold-chain reagent SLA',
    applications: [
      'Thyroid panels (TSH, FT3, FT4) & reproductive endocrinology',
      'Tumor markers, infectious serology, and vitamin assays',
      'High-sensitivity cardiac & thrombosis biomarker profiling',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Throughput', value: '180', unit: 'tests / hr' },
      { label: 'Technology', value: 'CLIA', unit: 'Magnetic particle separation' },
      { label: 'Reagent Storage', value: '2–8 °C', unit: 'Onboard refrigerated rack' },
      { label: 'Sample Loading', value: 'Continuous', unit: 'STAT priority interrupt' },
      { label: 'LIS Interface', value: 'HL7 / ASTM', unit: 'Bi-directional middleware' },
    ],
  },
  {
    id: 'hightop-hty-1600',
    model: 'HTY-1600',
    name: 'Hightop 16-Channel Fully Automated FIA Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Immunology & CLIA',
    availability: 'In Stock — Kathmandu',
    summary:
      'Benchtop 16-channel fluorescence immunoassay analyzer with 15-inch touchscreen and automated card return up to 200 tests/hr.',
    clinicalOverview:
      'Collaborated directly with Qingdao Hightop Biotech Co., Ltd. Combines walk-away multi-channel incubation with quantitative fluorescence detection so hospital and referral laboratories can process multiple biomarker panels simultaneously without manual timing errors.',
    throughputHighlight: '200 tests / hr · 16-Ch',
    image: '/assets/hightop/hty-1600.png',
    imageAlt:
      'Hightop HTY-1600 16-channel fully automated fluorescence immunoassay analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Automated QC'],
    warranty: '24-month warranty + Kathmandu engineer support',
    applications: [
      'Simultaneous cardiac (cTnI, NT-proBNP) & inflammation (PCT, CRP) panels',
      'Thyroid, hormone, and diabetes quantitative screening',
      'High-throughput emergency & OPD quantitative immunoassays',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Throughput', value: '200', unit: 'tests / hr max' },
      { label: 'Incubation Channels', value: '16', unit: 'independent parallel slots' },
      { label: 'Operator Interface', value: '15"', unit: 'color capacitive touchscreen' },
      { label: 'Card Handling', value: 'Automated', unit: 'Auto card return & waste' },
      { label: 'Connectivity', value: 'LIS / HIS', unit: 'Ethernet & USB export' },
    ],
  },
  {
    id: 'hightop-hty-100',
    model: 'HTY-100',
    name: 'Hightop Portable FIA Quantitative POCT Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'POCT & Rapid',
    availability: 'In Stock — Kathmandu',
    summary:
      'Portable 8-inch touchscreen fluorescence immunoassay analyzer with QR reagent scan, thermal printer, and 8-hour battery.',
    clinicalOverview:
      'Manufactured by Qingdao Hightop Biotech Co., Ltd. for emergency rooms, ICU wards, and regional diagnostic centers across Nepal. Delivers quantitative biomarker results in as little as 3 minutes from whole blood, serum, plasma, or urine, alongside Hightop’s colloidal gold rapid test portfolio.',
    throughputHighlight: '3 min Result · 8 hr Battery',
    image: '/assets/hightop/hty-100.png',
    imageAlt:
      'Hightop HTY-100 portable quantitative fluorescence immunoassay POCT analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Wi-Fi / LIS Ready'],
    warranty: '24-month warranty + rapid test reagent supply',
    applications: [
      'Emergency triage for cardiac (cTnI, D-Dimer) & sepsis (PCT, IL-6)',
      'Infectious disease & respiratory screening (Influenza, Dengue, HBV/HCV)',
      'Decentralized testing in provincial clinics and outreach camps',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Detection Speed', value: '3 min', unit: 'routine (3 sec continuous)' },
      { label: 'Display', value: '8"', unit: 'LCD color touchscreen' },
      { label: 'Battery Autonomy', value: '8 hours', unit: 'rechargeable lithium pack' },
      { label: 'Calibration', value: 'QR Code', unit: 'automatic reagent batch scan' },
      { label: 'Output', value: 'Wi-Fi + Printer', unit: 'Built-in thermal & LIS' },
    ],
  },
  {
    id: 'kofa-ma-iii',
    model: 'MA-III',
    name: 'KOFA Micro-Analysis Fluorescence POCT System',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'POCT & Rapid',
    availability: 'In Stock — Kathmandu',
    summary:
      'Compact point-of-care fluorescence immunoassay system engineered for rapid CRP, PCT, cTnI, and D-Dimer quantification.',
    clinicalOverview:
      'Part of Guangzhou KOFA Biotechnology’s Micro-Analysis POCT line supplied and supported by K.T.M. Support Pvt. Ltd. Ideal for emergency wards, cardiology units, and satellite collection centers needing reliable quantitative point-of-care diagnostics with low maintenance overhead.',
    throughputHighlight: 'Rapid Quantitative POCT',
    image: '/assets/kofa/ma-iii.jpg',
    imageAlt:
      'KOFA MA-III compact micro-analysis fluorescence immunoassay POCT analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Built-in QC'],
    warranty: '24-month warranty + matched KOFA reagent kits',
    applications: [
      'Acute inflammation & bacterial sepsis differentiation (CRP, PCT)',
      'Chest pain & acute coronary syndrome markers (cTnI, CK-MB, Myo)',
      'Coagulation & thromboembolism screening (quantitative D-Dimer)',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Platform Line', value: 'MA-Series', unit: 'Fluorescence immunoassay' },
      { label: 'Assay Menu', value: 'Cardiac / Sepsis', unit: 'CRP, PCT, cTnI, D-Dimer' },
      { label: 'Sample Matrix', value: 'Whole Blood', unit: 'Serum / Plasma micro-volume' },
      { label: 'Data Management', value: 'LIS / Printer', unit: 'Barcode & thermal output' },
      { label: 'Footprint', value: 'Compact', unit: 'Benchtop / ER cart ready' },
    ],
  },
  {
    id: 'goldsite-gh-3100',
    model: 'GH-3100',
    name: 'Goldsite Automated 3-Part Hematology Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Hematology',
    availability: 'In Stock — Kathmandu',
    summary:
      'Compact automated 3-part differential hematology analyzer engineered for dependable CBC workflows with minimal bench space.',
    clinicalOverview:
      'Supplied in partnership with Goldsite Diagnostics Inc. for clinics, polyclinics, and secondary hospitals throughout Nepal. Offers stable impedance counting, cyanide-free HGB measurement, low reagent consumption per CBC, and straightforward daily maintenance.',
    throughputHighlight: 'Compact 3-Part CBC',
    image: '/assets/goldsite/gh-3100.png',
    imageAlt:
      'Goldsite GH-3100 automated 3-part differential hematology analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Cyanide-Free HGB'],
    warranty: '24-month comprehensive warranty + quarterly calibration',
    applications: [
      'Routine Complete Blood Count (CBC) with 3-part WBC differential',
      'Outpatient clinic, emergency, and district hospital hematology',
      'Low-volume pediatric & capillary blood screening',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Differential', value: '3-Part WBC', unit: 'RBC, PLT, HGB histograms' },
      { label: 'Method', value: 'Impedance', unit: 'Cyanide-free colorimetry' },
      { label: 'Reagent System', value: 'Low-Cost', unit: 'Diluent + Lyse two-reagent' },
      { label: 'Maintenance', value: 'Automated', unit: 'High-voltage clog clearing' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / RS-232 / LAN' },
    ],
  },
  {
    id: 'goldsite-aristo',
    model: 'Aristo',
    name: 'Goldsite High-Throughput Specific Protein Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Specific Protein',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Fully automated high-volume immunonephelometry system built for tertiary hospitals and central reference laboratories.',
    clinicalOverview:
      'Goldsite Diagnostics’ flagship automated nephelometry platform for reference laboratories running continuous menus of immunoglobulins, complement factors, rheumatoid panels, and acute-phase proteins with full primary-tube loading and automated antigen-excess checking.',
    throughputHighlight: 'High-Volume Nephelometry',
    image: '/assets/goldsite/aristo.png',
    imageAlt:
      'Goldsite Aristo fully automated high-throughput specific protein nephelometry analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'CRM 470 Traceable'],
    warranty: '24-month warranty + IQ/OQ validation pack',
    applications: [
      'Immunoglobulins (IgG, IgA, IgM, IgE) & Complement (C3, C4)',
      'Autoimmune, nephrology (mALB, β2-MG, CysC), and cardiovascular risk',
      'High-throughput primary-tube batch & STAT specific protein runs',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Methodology', value: 'Nephelometry', unit: 'Fixed-time & rate kinetic' },
      { label: 'Sample Handling', value: 'Primary Tube', unit: 'Continuous barcode loading' },
      { label: 'Antigen Excess', value: 'Automatic', unit: 'Auto-dilution & rerun check' },
      { label: 'Reagent Cooling', value: 'Onboard', unit: 'Temperature-stabilized tray' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / ASTM middleware' },
    ],
  },
  {
    id: 'goldsite-gsh-60',
    model: 'GSH-60',
    name: 'Goldsite Automated HPLC HbA1c Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Biochemistry',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'High-performance liquid chromatography (HPLC) analyzer delivering NGSP/IFCC-certified HbA1c precision and hemoglobin variant detection.',
    clinicalOverview:
      'Supplied via our collaboration with Goldsite Diagnostics Inc. for endocrine centers, tertiary hospitals, and high-volume diabetes clinics. Ion-exchange HPLC separates HbA1c cleanly while flagging common hemoglobin variants automatically.',
    throughputHighlight: 'Gold-Standard HPLC',
    image: '/assets/goldsite/gsh-60.png',
    imageAlt:
      'Goldsite GSH-60 automated ion-exchange HPLC HbA1c glycohemoglobin analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'NGSP & IFCC Certified'],
    warranty: '24-month warranty + column & calibrator cold-chain supply',
    applications: [
      'Long-term glycemic control monitoring (HbA1c % & mmol/mol)',
      'Automatic chromatogram flagging for hemoglobin variants',
      'Batch diabetes clinic testing with whole-blood cap piercing',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Methodology', value: 'Ion-Exchange', unit: 'Gold-standard HPLC' },
      { label: 'Certification', value: 'NGSP / IFCC', unit: 'Dual unit reporting' },
      { label: 'Sample Mode', value: 'Whole Blood', unit: 'Cap-piercing + pre-diluted' },
      { label: 'Precision (CV)', value: '< 1.5%', unit: 'High repeatability' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'Chromatogram + HL7 export' },
    ],
  },
  // --- Additional Goldsite Diagnostics Clinical Instruments ---
  {
    id: 'goldsite-aristo-ur',
    model: 'Aristo Ur',
    name: 'Goldsite Automated Specific & Urine Protein Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Specific Protein',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Fully automated dual-method nephelometry and turbidimetry analyzer engineered for high-throughput serum and urine specific protein assays.',
    clinicalOverview:
      'Manufactured by Goldsite Diagnostics Inc. for hospital nephrology, immunology, and core laboratories requiring walk-away primary-tube rack loading for renal, rheumatoid, and acute-phase protein profiling with automatic dilution and prozone detection.',
    throughputHighlight: 'Auto Rack · Serum & Urine',
    image: '/assets/goldsite/aristo-ur.png',
    imageAlt: 'Goldsite Aristo Ur automated specific and urine protein analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'CRM 470 Traceable'],
    warranty: '24-month warranty + IQ/OQ validation pack',
    applications: [
      'Renal & urine protein panels (mALB, α1-MG, β2-MG, IgG-U, Transferrin)',
      'Inflammation & rheumatology panels (hs-CRP, ASO, RF, SAA)',
      'Continuous rack-based whole blood, serum, and urine testing',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Methodology', value: 'Nephelometry', unit: 'Dual optical + turbidimetry' },
      { label: 'Sample Loading', value: 'Rack Feeder', unit: 'Continuous primary tubes' },
      { label: 'Sample Matrix', value: 'Serum / Urine', unit: 'Whole blood & plasma' },
      { label: 'Antigen Excess', value: 'Automatic', unit: 'Auto-dilution & rerun' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / ASTM middleware' },
    ],
  },
  {
    id: 'goldsite-omlipo',
    model: 'Omlipo',
    name: 'Goldsite Automated Benchtop Specific Protein Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Specific Protein',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Compact random-access nephelometry analyzer offering automated sample dispensing, onboard reagent cooling, and 30+ specific protein tests.',
    clinicalOverview:
      'Built by Goldsite Diagnostics Inc. to bridge mid-size diagnostic centers and hospital laboratories seeking fully automated nephelometry without floor-standing footprint requirements. Features automatic probe washing, barcode scanning, and stable kinetic optics.',
    throughputHighlight: '80 tests / hr · Benchtop',
    image: '/assets/goldsite/omlipo.jpg',
    imageAlt: 'Goldsite Omlipo automated benchtop specific protein analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'IFCC Traceable'],
    warranty: '24-month warranty + Kathmandu AMC support',
    applications: [
      'Immunoglobulins (IgG, IgA, IgM), complement (C3, C4), and haptoglobin',
      'Cardiovascular & lipid risk proteins (ApoA1, ApoB, Lp(a), hs-CRP)',
      'Automated mid-volume specific protein consolidation',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Throughput', value: '80', unit: 'tests / hr' },
      { label: 'Methodology', value: 'Nephelometry', unit: 'Rate & fixed-time' },
      { label: 'Reagent Tray', value: 'Refrigerated', unit: 'Onboard 2–8 °C cooling' },
      { label: 'Sample Capacity', value: '40 Positions', unit: 'STAT interrupt ready' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / Ethernet' },
    ],
  },
  {
    id: 'goldsite-nephstar',
    model: 'Nephstar',
    name: 'Goldsite Semi-Automatic Specific Protein Nephelometer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Specific Protein',
    availability: 'In Stock — Kathmandu',
    summary:
      'Trusted benchtop semi-automatic specific protein analyzer using pre-calibrated magnetic card curves and 30+ routine protein assays.',
    clinicalOverview:
      'One of Goldsite Diagnostics Inc.’s most widely deployed specific protein analyzers for clinics and hospital satellite labs across Nepal. Delivers dependable nephelometric accuracy with low sample volume, electronic pipette trigger, and zero manual calibration curve plotting.',
    throughputHighlight: '30+ Assays · Magnetic Card',
    image: '/assets/goldsite/nephstar.png',
    imageAlt: 'Goldsite Nephstar semi-automatic specific protein nephelometer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'CRM 470 Traceable'],
    warranty: '24-month warranty + OEM reagent buffer stock',
    applications: [
      'Routine CRP, ASO, RF, and HbA1c quantitative diagnostics',
      'Microalbuminuria (mALB) and CysC early renal screening',
      'Cost-effective specific protein testing for regional clinics',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Methodology', value: 'Nephelometry', unit: 'Fixed-time optical scatter' },
      { label: 'Calibration', value: 'Magnetic Card', unit: 'Factory lot-specific curve' },
      { label: 'Assay Menu', value: '30+ Tests', unit: 'Serum, whole blood & urine' },
      { label: 'Printer', value: 'Built-in', unit: 'Integrated thermal printer' },
      { label: 'Connectivity', value: 'RS-232 / LIS', unit: 'External PC & LIS support' },
    ],
  },
  {
    id: 'goldsite-gsh-120',
    model: 'GSH-120',
    name: 'Goldsite High-Throughput Automated HPLC HbA1c Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Biochemistry',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'High-capacity ion-exchange HPLC glycohemoglobin analyzer with 120-tube continuous autoloader for tertiary hospitals and diabetes centers.',
    clinicalOverview:
      'Goldsite Diagnostics’ flagship high-volume HbA1c analyzer engineered for uninterrupted large-batch diabetes clinics and reference laboratories. Combines gold-standard ion-exchange chromatography with cap-piercing whole-blood sampling and clear hemoglobin variant flagging.',
    throughputHighlight: '120-Tube Autoloader · HPLC',
    image: '/assets/goldsite/gsh-120.png',
    imageAlt: 'Goldsite GSH-120 high-throughput automated HPLC HbA1c analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'NGSP & IFCC Certified'],
    warranty: '24-month warranty + column & reagent cold-chain SLA',
    applications: [
      'High-volume hospital & reference lab HbA1c monitoring',
      'Automated screening and flagging of HbS, HbC, HbD, and HbE variants',
      'Walk-away rack-fed cap-piercing whole-blood testing',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Methodology', value: 'Ion-Exchange', unit: 'High-resolution HPLC' },
      { label: 'Sample Capacity', value: '120 Tubes', unit: 'Continuous rack autoloader' },
      { label: 'Certification', value: 'NGSP / IFCC', unit: 'Dual % & mmol/mol output' },
      { label: 'Precision (CV)', value: '< 1.5%', unit: 'Intra- and inter-assay' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 + full chromatogram' },
    ],
  },
  {
    id: 'goldsite-gsh-50',
    model: 'GSH-50',
    name: 'Goldsite Compact Automated HPLC HbA1c Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Biochemistry',
    availability: 'In Stock — Kathmandu',
    summary:
      'Compact benchtop ion-exchange HPLC HbA1c analyzer delivering 60-second results with cap-piercing convenience for mid-size labs.',
    clinicalOverview:
      'Designed by Goldsite Diagnostics Inc. to bring certified ion-exchange HPLC precision into compact clinical laboratories and endocrine clinics. Offers fast 1-minute analysis per sample, automatic barcode recognition, and minimal reagent dead volume.',
    throughputHighlight: '60 sec / Test · Compact HPLC',
    image: '/assets/goldsite/gsh-50.png',
    imageAlt: 'Goldsite GSH-50 compact automated HPLC HbA1c analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'NGSP & IFCC Certified'],
    warranty: '24-month warranty + KTM Support calibration',
    applications: [
      'Routine outpatient diabetes clinic HbA1c diagnostics',
      'Rapid STAT glycohemoglobin reporting with variant alerts',
      'Whole-blood primary tube and capillary micro-sample testing',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Methodology', value: 'Ion-Exchange', unit: 'Benchtop HPLC' },
      { label: 'Test Speed', value: '60 sec', unit: 'per HbA1c result' },
      { label: 'Sample Loader', value: '5-Position', unit: 'Cap-piercing + STAT slot' },
      { label: 'Certification', value: 'NGSP / IFCC', unit: 'Traceable reference' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / Ethernet / Printer' },
    ],
  },
  {
    id: 'goldsite-a1c-go',
    model: 'A1c Go',
    name: 'Goldsite Point-of-Care HbA1c Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'POCT & Rapid',
    availability: 'In Stock — Kathmandu',
    summary:
      'Ultra-compact boronate affinity POCT HbA1c analyzer requiring just 3.5 µL capillary blood with 3-minute results and RFID calibration.',
    clinicalOverview:
      'Engineered by Goldsite Diagnostics Inc. for diabetic OPDs, physician clinics, and outreach screening camps across Nepal. Boronate affinity chromatography eliminates interference from common hemoglobin variants while sealed room-temperature cartridges simplify logistics.',
    throughputHighlight: '3 min Result · 3.5 µL Blood',
    image: '/assets/goldsite/a1c-go.png',
    imageAlt: 'Goldsite A1c Go point-of-care boronate affinity HbA1c analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'NGSP & IFCC Certified'],
    warranty: '24-month warranty + cartridge stock in Kathmandu',
    applications: [
      'Immediate chairside HbA1c consultation in diabetes & endocrine clinics',
      'Fingertip capillary blood screening for community health programs',
      'Variant-free HbA1c measurement in hemoglobinopathy populations',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Methodology', value: 'Boronate Affinity', unit: 'Variant-interference free' },
      { label: 'Sample Volume', value: '3.5 µL', unit: 'Capillary or venous blood' },
      { label: 'Test Time', value: '3 minutes', unit: 'Single-use RFID cartridge' },
      { label: 'Display', value: 'Color Touch', unit: 'Built-in thermal printer' },
      { label: 'Connectivity', value: 'USB / LIS', unit: 'Barcode & HL7 export' },
    ],
  },
  {
    id: 'goldsite-fia-go',
    model: 'FIA GO',
    name: 'Goldsite Quantitative Fluorescence Immunoassay Analyzer',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'POCT & Rapid',
    availability: 'In Stock — Kathmandu',
    summary:
      'Benchtop touchscreen fluorescence immunoassay POCT analyzer supporting dual standard/quick test modes across cardiac, sepsis, and hormone panels.',
    clinicalOverview:
      'Supplied in partnership with Goldsite Diagnostics Inc. for emergency units, polyclinics, and hospital satellite laboratories. Features an intuitive angled color touchscreen, automatic ID-chip curve loading, integrated thermal printing, and fast quantitative biomarker results.',
    throughputHighlight: 'Dual Mode · Quantitative FIA',
    image: '/assets/goldsite/fia-go.png',
    imageAlt: 'Goldsite FIA GO quantitative fluorescence immunoassay POCT analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'ID-Chip Calibrated'],
    warranty: '24-month warranty + matched FIA cassette supply',
    applications: [
      'Acute inflammation & infection (CRP, hs-CRP, SAA, PCT, IL-6)',
      'Cardiac & thrombosis triage (cTnI, NT-proBNP, D-Dimer, Myo)',
      'Thyroid, fertility, vitamin D, and renal biomarker testing',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite', unit: 'Shenzhen' },
      { label: 'Methodology', value: 'FIA', unit: 'Time-resolved fluorescence' },
      { label: 'Test Modes', value: 'Standard / Quick', unit: 'Single or batch workflow' },
      { label: 'Calibration', value: 'ID Chip', unit: 'Automatic lot curve read' },
      { label: 'Sample Types', value: 'Whole Blood', unit: 'Serum, Plasma, Urine' },
      { label: 'Connectivity', value: 'Wi-Fi / LAN', unit: 'LIS/HIS + thermal printer' },
    ],
  },
  // --- Additional Hightop Biotech Clinical Instruments ---
  {
    id: 'hightop-aurora-1000i',
    model: 'Aurora-1000i',
    name: 'Hightop Fully Automatic Chemiluminescence Immunoassay Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Immunology & CLIA',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'High-speed benchtop CLIA system delivering up to 225 tests/hr and a 12-minute first result within a compact 0.6 m² footprint.',
    clinicalOverview:
      'Engineered by Qingdao Hightop Biotech Co., Ltd. for hospital laboratories and reference centers needing high-throughput enzymatic chemiluminescence with continuous sample/reagent loading, 2–8 °C onboard cooling, and low carryover precision.',
    throughputHighlight: '225 tests / hr · 12 min First Result',
    image: '/assets/hightop/aurora-1000i.png',
    imageAlt: 'Hightop Aurora-1000i fully automatic chemiluminescence immunoassay analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'LIS Bi-Directional'],
    warranty: '24-month warranty + 2–8 °C cold-chain reagent SLA',
    applications: [
      'Thyroid, fertility, bone metabolism, and endocrine hormone assays',
      'Tumor markers, infectious disease serology, and anemia panels',
      'Cardiac, sepsis, and autoimmune quantitative CLIA profiling',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Throughput', value: '225', unit: 'tests / hr' },
      { label: 'First Result', value: '12 min', unit: 'STAT priority interrupt' },
      { label: 'Footprint', value: '0.6 m²', unit: 'Compact benchtop design' },
      { label: 'Reagent Cooling', value: '2–8 °C', unit: 'Continuous onboard load' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / ASTM middleware' },
    ],
  },
  {
    id: 'hightop-rapidff-1',
    model: 'RapidFF-1',
    name: 'Hightop Handheld Quantitative FIA POCT Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'POCT & Rapid',
    availability: 'In Stock — Kathmandu',
    summary:
      'Palm-sized portable fluorescence immunoassay analyzer with IC-card calibration, wireless connectivity, and 8-hour battery autonomy.',
    clinicalOverview:
      'Manufactured by Qingdao Hightop Biotech Co., Ltd. for ambulance response, ICU bedside triage, primary health posts, and outreach camps across Nepal’s hilly and remote districts. Delivers rapid lab-comparable fluorescence quantification anywhere power is limited.',
    throughputHighlight: 'Handheld · 8 hr Battery',
    image: '/assets/hightop/rapidff-1.png',
    imageAlt: 'Hightop RapidFF-1 handheld quantitative fluorescence immunoassay analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Wi-Fi / Bluetooth'],
    warranty: '24-month warranty + rapid FIA cassette supply',
    applications: [
      'Bedside cardiac (cTnI, NT-proBNP, D-Dimer) and sepsis (PCT, CRP) screening',
      'Infectious disease & fever panels in rural clinics and mobile camps',
      'Point-of-care thyroid, HbA1c, and reproductive hormone checks',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Form Factor', value: 'Palm-Sized', unit: 'Ultra-lightweight handheld' },
      { label: 'Calibration', value: 'IC Card', unit: 'Automatic batch curve' },
      { label: 'Battery Life', value: '8 hours', unit: 'Built-in rechargeable pack' },
      { label: 'Sample Matrix', value: 'Whole Blood', unit: 'Serum, Plasma, Urine' },
      { label: 'Connectivity', value: 'Wi-Fi / BT', unit: 'External thermal printer & LIS' },
    ],
  },
  {
    id: 'hightop-ht-3diff',
    model: 'HT-3Diff',
    name: 'Hightop Automated 3-Diff Hematology Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Hematology',
    availability: 'In Stock — Kathmandu',
    summary:
      'Reliable 60-samples/hr 3-part differential hematology analyzer using ≤20 µL whole blood and an economical 2-reagent system.',
    clinicalOverview:
      'Supplied in partnership with Qingdao Hightop Biotech Co., Ltd. for polyclinics, district hospitals, and diagnostic centers requiring dependable CBC reporting with 21 parameters, 3 histograms, cyanide-free hemoglobin measurement, and low cost per test.',
    throughputHighlight: '60 samples / hr · 3-Diff CBC',
    image: '/assets/hightop/ht-3diff.png',
    imageAlt: 'Hightop HT-3Diff automated 3-part differential hematology analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'HL7 LIS Protocol'],
    warranty: '24-month warranty + Kathmandu spare-parts depot',
    applications: [
      'Routine Complete Blood Count (21 parameters + 3 WBC/RBC/PLT histograms)',
      'Pediatric and geriatric micro-volume testing (≤20 µL whole blood)',
      'Economical daily hematology for clinics and secondary hospitals',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Throughput', value: '60', unit: 'samples / hr' },
      { label: 'Parameters', value: '21 + 3 Hist.', unit: '3-part WBC differential' },
      { label: 'Sample Volume', value: '≤ 20 µL', unit: 'Whole blood / pre-diluted' },
      { label: 'Reagents', value: '2 Reagents', unit: 'Cyanide-free Lyse + Diluent' },
      { label: 'LIS Interface', value: 'HL7 Protocol', unit: 'Ethernet, USB & thermal printer' },
    ],
  },
  {
    id: 'hightop-ht-5000',
    model: 'HT-5000',
    name: 'Hightop Automated 5-Diff Hematology Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Hematology',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      '5-part differential hematology analyzer utilizing tri-angle laser scatter and flow cytometry for CBC, 5-Diff, and RRBC profiling.',
    clinicalOverview:
      'Manufactured by Qingdao Hightop Biotech Co., Ltd. for multi-specialty hospitals and busy pathology labs needing true 5-part leukocyte differentiation (Neu, Lym, Mon, Eos, Bas) with clear scattergrams, abnormal cell flagging, and bi-directional LIS integration.',
    throughputHighlight: '60 tests / hr · 5-Diff Laser',
    image: '/assets/hightop/ht-5000.png',
    imageAlt: 'Hightop HT-5000 automated 5-part differential hematology analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Cyanide-Free HGB'],
    warranty: '24-month warranty + quarterly calibration AMC',
    applications: [
      'Comprehensive 5-part WBC differential with 2D/3D scattergrams',
      'Resistant RBC (RRBC) mode & automated abnormal leukocyte flagging',
      'Hospital inpatient, oncology, and referral pathology CBC workflows',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Throughput', value: '60', unit: 'samples / hr' },
      { label: 'Technology', value: 'Laser Scatter', unit: 'Flow cytometry + impedance' },
      { label: 'Test Modes', value: 'CBC+5Diff', unit: 'Includes RRBC & pre-diluted' },
      { label: 'Display', value: '10.4" Touch', unit: 'High-contrast scattergrams' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / ASTM / Barcode' },
    ],
  },
  {
    id: 'hightop-htsh-2000',
    model: 'HTSH-2000',
    name: 'Hightop Fully Automatic Biochemistry Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Biochemistry',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Benchtop random-access clinical chemistry analyzer featuring 40 reagent positions, 48 sample positions, and 50 reaction cuvettes.',
    clinicalOverview:
      'Engineered by Qingdao Hightop Biotech Co., Ltd. for hospitals and clinical labs stepping up from semi-auto chemistry to full automation. Combines liquid-level detection, probe collision protection, automated cuvette washing, and continuous refrigerated reagent storage.',
    throughputHighlight: '48 Sample · 40 Reagent Pos.',
    image: '/assets/hightop/htsh-2000.png',
    imageAlt: 'Hightop HTSH-2000 fully automatic biochemistry analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'LIS HL7 Ready'],
    warranty: '24-month warranty + Kathmandu biomedical engineering',
    applications: [
      'Complete liver function (LFT), kidney function (RFT), and lipid profiles',
      'Glucose, electrolytes, enzymes, and cardiac/metabolic chemistry panels',
      'Automated batch and STAT morning OPD chemistry processing',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Reagent Disk', value: '40 Positions', unit: '24-hr onboard cooling' },
      { label: 'Sample Disk', value: '48 Positions', unit: 'Primary tubes & micro-cups' },
      { label: 'Reaction Tray', value: '50 Cuvettes', unit: '37 °C precision incubation' },
      { label: 'Probe Safety', value: 'Liquid Sensor', unit: 'Auto collision & wash' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / Ethernet workstation' },
    ],
  },
  {
    id: 'hightop-htsh-80',
    model: 'HTSH-80',
    name: 'Hightop Compact Semi-Auto Biochemistry Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Biochemistry',
    availability: 'In Stock — Kathmandu',
    summary:
      'Lightweight 4.1 kg touchscreen semi-automatic chemistry analyzer with 200 µL minimum reaction volume and built-in incubator block.',
    clinicalOverview:
      'Manufactured by Qingdao Hightop Biotech Co., Ltd. as a dependable primary chemistry analyzer for smaller clinics or a dedicated backup unit for busy hospital labs. Features an intuitive 7-inch touchscreen, real-time kinetic reaction curves, and integrated thermal printer.',
    throughputHighlight: '4.1 kg · 200 µL Min Volume',
    image: '/assets/hightop/htsh-80.png',
    imageAlt: 'Hightop HTSH-80 compact semi-auto biochemistry analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Open Reagent System'],
    warranty: '24-month warranty + local service & calibration',
    applications: [
      'Routine blood glucose, urea, creatinine, bilirubin, and liver enzymes',
      'Primary chemistry platform for rural clinics and health posts',
      'Reliable STAT and backup photometry for hospital laboratories',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Weight', value: '4.1 kg', unit: 'Ultra-compact benchtop' },
      { label: 'Min Reaction Vol.', value: '200 µL', unit: 'Low reagent consumption' },
      { label: 'Incubator', value: 'Built-in', unit: 'Multi-well 37 °C block' },
      { label: 'Display', value: '7" Touch', unit: 'Real-time reaction graph' },
      { label: 'Output', value: 'Thermal / USB', unit: 'Built-in printer + LIS' },
    ],
  },
  {
    id: 'hightop-ht-115a',
    model: 'HT-115A',
    name: 'Hightop High-Speed Automated Urine Chemistry Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Urinalysis',
    availability: 'In Stock — Kathmandu',
    summary:
      'Automated benchtop urinalysis analyzer running 1 sample every 7 seconds (up to 514 tests/hr) with automatic waste strip collection.',
    clinicalOverview:
      'Supplied in partnership with Qingdao Hightop Biotech Co., Ltd. for high-volume hospital OPD laboratories and health-check centers. Features cold-light high-luminosity reflectance optics, automatic strip transport and disposal, and compatibility with 11- to 14-parameter urinalysis strips.',
    throughputHighlight: '514 tests / hr · 7 sec / Test',
    image: '/assets/hightop/ht-115a.png',
    imageAlt: 'Hightop HT-115A high-speed automated urine chemistry analyzer with reagent strips',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Cold-Light Optics'],
    warranty: '24-month warranty + matched Hightop urine strips',
    applications: [
      'High-volume OPD urine routine screening (11–14 clinical parameters)',
      'Microalbumin, creatinine, calcium, and vitamin C interference checks',
      'Hands-free automated strip feeding and waste bin collection',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Throughput', value: '514', unit: 'tests / hr (7 sec/sample)' },
      { label: 'Strip Support', value: '11A – 14A', unit: 'Hightop urinalysis strips' },
      { label: 'Waste Handling', value: 'Automated', unit: 'Auto scrap strip drawer' },
      { label: 'Optics', value: 'Multi-LED', unit: '4-wavelength cold light' },
      { label: 'Connectivity', value: 'LIS / Printer', unit: 'RS-232, USB & barcode' },
    ],
  },
  {
    id: 'hightop-ht-111a',
    model: 'HT-111A',
    name: 'Hightop Compact Urine Chemistry Analyzer',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Urinalysis',
    availability: 'In Stock — Kathmandu',
    summary:
      'Compact benchtop urine strip analyzer delivering 60–120 tests/hr across 4A to 14A reagent strips with integrated thermal printing.',
    clinicalOverview:
      'Manufactured by Qingdao Hightop Biotech Co., Ltd. for outpatient clinics, maternity centers, and diagnostic laboratories requiring consistent, objective reflectance reading of urinalysis strips without visual color-chart subjectivity.',
    throughputHighlight: '60–120 tests / hr · 4A–14A Strips',
    image: '/assets/hightop/ht-111a.png',
    imageAlt: 'Hightop HT-111A compact benchtop urine chemistry analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Reflectance Photometry'],
    warranty: '24-month warranty + continuous strip supply',
    applications: [
      'Routine outpatient urinalysis (GLU, BIL, KET, SG, BLD, pH, PRO, URO, NIT, LEU)',
      'Antenatal, renal, and metabolic screening in clinics & polyclinics',
      'Standardized printout and LIS reporting replacing manual strip reading',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Throughput', value: '60 / 120', unit: 'tests / hr (normal / fast)' },
      { label: 'Strip Range', value: '4A – 14A', unit: 'Flexible multi-parameter' },
      { label: 'Memory', value: '2,000+', unit: 'stored patient records' },
      { label: 'Printer', value: 'Built-in', unit: 'High-speed thermal printer' },
      { label: 'Connectivity', value: 'RS-232 / LIS', unit: 'Barcode reader ready' },
    ],
  },
  // --- Additional KOFA Biotech Clinical Instruments ---
  {
    id: 'kofa-v919',
    model: 'V919',
    name: 'KOFA Ultra-High-Speed Automated CLIA Analyzer',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Immunology & CLIA',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Floor-standing ultra-high-speed chemiluminescence immunoassay system achieving 800 tests/hr per module and up to 3,200 tests/hr cascaded.',
    clinicalOverview:
      'Guangzhou KOFA Biotechnology’s flagship high-volume CLIA powerhouse engineered for national reference laboratories and large tertiary teaching hospitals. Supports 4,000 reaction cups loaded at once, non-stop reagent & substrate replenishment, and flexible 1-to-4 module cascading.',
    throughputHighlight: '800 T/H · Up to 3,200 T/H',
    image: '/assets/kofa/v919.jpg',
    imageAlt: 'KOFA V919 ultra-high-speed automated chemiluminescence immunoassay analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Cascadable Modular CLIA'],
    warranty: '24-month warranty + dedicated cold-chain & engineer SLA',
    applications: [
      'High-volume tertiary hospital & central reference lab immunoassays',
      'Full thyroid, fertility, tumor, infectious serology, cardiac & bone menus',
      'Long unattended runs with automatic dilution and reflex retesting',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Single Module', value: '800', unit: 'tests / hr' },
      { label: 'Cascaded Max', value: '3,200', unit: 'tests / hr (4 modules)' },
      { label: 'Cup Capacity', value: '4,000 Cups', unit: 'Bulk unattended loading' },
      { label: 'Reagent Cooling', value: '2–8 °C', unit: 'Online non-stop loading' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / Track automation' },
    ],
  },
  {
    id: 'kofa-ai-120s',
    model: 'AI-120S',
    name: 'KOFA Compact Benchtop Automated CLIA Analyzer',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Immunology & CLIA',
    availability: 'In Stock — Kathmandu',
    summary:
      'Space-saving benchtop chemiluminescence immunoassay analyzer delivering 120 tests/hr in a compact 0.45 m² footprint.',
    clinicalOverview:
      'Built by Guangzhou KOFA Biotechnology Co., Ltd. for secondary hospitals, diagnostic centers, and specialty clinics adopting in-house CLIA testing. Shares KOFA’s validated magnetic-particle CLIA reagent portfolio with straightforward daily startup and low consumable waste.',
    throughputHighlight: '120 tests / hr · 0.45 m²',
    image: '/assets/kofa/ai-120s.jpg',
    imageAlt: 'KOFA AI-120S compact benchtop automated chemiluminescence immunoassay analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'LIS Bi-Directional'],
    warranty: '24-month warranty + 2–8 °C Kathmandu reagent depot',
    applications: [
      'In-house thyroid (TSH, FT3, FT4), fertility, and prenatal hormone testing',
      'Cardiac, inflammation, vitamin D, and tumor marker profiling',
      'Compact benchtop CLIA deployment for space-constrained labs',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Throughput', value: '120', unit: 'tests / hr' },
      { label: 'Footprint', value: '0.45 m²', unit: 'Compact benchtop chassis' },
      { label: 'Technology', value: 'CLIA', unit: 'Magnetic particle separation' },
      { label: 'Reagent Storage', value: '2–8 °C', unit: 'Onboard refrigerated carousel' },
      { label: 'LIS Interface', value: 'HL7 / ASTM', unit: 'Integrated touchscreen PC' },
    ],
  },
  {
    id: 'kofa-ma-v',
    model: 'MA-V',
    name: 'KOFA Automated Fluorescence POCT Analyzer',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'POCT & Rapid',
    availability: 'In Stock — Kathmandu',
    summary:
      'High-throughput automated dry fluorescence immunoassay analyzer processing up to 180 tests/hr directly from whole-blood primary tubes.',
    clinicalOverview:
      'Part of Guangzhou KOFA Biotechnology’s Micro-Analysis series for busy emergency departments, chest-pain centers, and hospital STAT labs. Accepts capped or open whole-blood tubes directly, supports 1–6 multi-marker combination cards, and automates incubation and waste ejection.',
    throughputHighlight: '180 tests / hr · Primary Tube',
    image: '/assets/kofa/ma-v.jpg',
    imageAlt: 'KOFA MA-V automated fluorescence immunoassay POCT analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Automated STAT POCT'],
    warranty: '24-month warranty + OEM reagent cartridge supply',
    applications: [
      'Rapid ER cardiac multi-panels (cTnI, CK-MB, Myo, NT-proBNP, D-Dimer)',
      'Automated sepsis & inflammation panels (PCT, CRP, SAA, IL-6)',
      'Direct primary-tube whole-blood loading without centrifugation',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Throughput', value: '180', unit: 'tests / hr max' },
      { label: 'Multi-Marker', value: '1–6 Items', unit: 'per single test card' },
      { label: 'Sample Input', value: 'Primary Tube', unit: 'Direct whole blood / serum' },
      { label: 'Automation', value: 'Walk-Away', unit: 'Auto dispensing & waste drop' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / Barcode / Printer' },
    ],
  },
  {
    id: 'kofa-wa-i',
    model: 'WA-I',
    name: 'KOFA Solid-Phase Fluorescence Immunoassay System',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'POCT & Rapid',
    availability: 'In Stock — Kathmandu',
    summary:
      'Benchtop solid-phase fluorescence immunoassay POCT analyzer combining an angled touchscreen, thermal printer, and automated biohazard card disposal.',
    clinicalOverview:
      'Engineered by Guangzhou KOFA Biotechnology Co., Ltd. for clinical departments, ICU pods, and outpatient diagnostic centers needing clean, enclosed solid-phase fluorescence testing with automated incubation timing and integrated biohazard waste handling.',
    throughputHighlight: 'Solid-Phase FIA · Auto Eject',
    image: '/assets/kofa/wa-i.jpg',
    imageAlt: 'KOFA WA-I solid-phase fluorescence immunoassay POCT analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Built-in QC'],
    warranty: '24-month warranty + matched KOFA FIA cards',
    applications: [
      'Quantitative inflammation, infection, and cardiac emergency assays',
      'Thyroid, renal, and diabetes point-of-care diagnostics',
      'Clean enclosed card handling with external biohazard waste bin',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Technology', value: 'Solid-Phase FIA', unit: 'Quantitative fluorescence' },
      { label: 'Operator UI', value: 'Touchscreen', unit: 'Adjustable tilt display' },
      { label: 'Card Handling', value: 'Auto Eject', unit: 'Dedicated biohazard bin' },
      { label: 'Printer', value: 'Built-in', unit: 'Front-panel thermal printer' },
      { label: 'Connectivity', value: 'LIS / Ethernet', unit: 'HL7 & USB data export' },
    ],
  },
  {
    id: 'kofa-ma-i',
    model: 'MA-I',
    name: 'KOFA Portable Dry Fluorescence Immunoassay Analyzer',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'POCT & Rapid',
    availability: 'In Stock — Kathmandu',
    summary:
      'Compact single-channel dry fluorescence POCT analyzer built for rapid quantitative biomarker testing in clinics, wards, and collection centers.',
    clinicalOverview:
      'Guangzhou KOFA Biotechnology’s entry benchtop Micro-Analysis analyzer offering quick quantitative fluorescence readout with ID-chip calibration, built-in thermal printing, and minimal bench footprint for satellite diagnostic points across Nepal.',
    throughputHighlight: 'Compact Single-Ch · Dry FIA',
    image: '/assets/kofa/ma-i.jpg',
    imageAlt: 'KOFA MA-I portable dry fluorescence immunoassay POCT analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'ID-Chip Calibrated'],
    warranty: '24-month warranty + continuous reagent availability',
    applications: [
      'Point-of-care CRP, PCT, cTnI, D-Dimer, and HbA1c testing',
      'Decentralized testing in polyclinics, nursing homes, and ER bays',
      'Simple plug-and-test workflow with automated calibration chip',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Methodology', value: 'Dry FIA', unit: 'Single-channel quantitative' },
      { label: 'Calibration', value: 'ID Chip', unit: 'Plug-in lot calibration' },
      { label: 'Sample Types', value: 'Whole Blood', unit: 'Serum / Plasma / Urine' },
      { label: 'Printer', value: 'Built-in', unit: 'Integrated thermal paper' },
      { label: 'Connectivity', value: 'LIS / LAN', unit: 'Barcode & middleware ready' },
    ],
  },
  {
    id: 'kofa-brs-9000',
    model: 'BRS-9000',
    name: 'KOFA Modular Biochemistry-Immunoassay Lab Automation Line',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Biochemistry',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Total laboratory automation (TLA) track uniting pre-analytical sample sorting, automated biochemistry, and ultra-high-speed CLIA modules.',
    clinicalOverview:
      'Guangzhou KOFA Biotechnology’s flagship turnkey automation architecture for large national referral centers and university hospitals. Integrates input/output sample management, decapping, centrifugation routing, high-speed clinical chemistry, and V919 CLIA analyzers on a single unified track.',
    throughputHighlight: 'Turnkey TLA · Chem + CLIA Track',
    image: '/assets/kofa/brs-9000.png',
    imageAlt: 'KOFA BRS-9000 modular biochemistry and immunoassay total laboratory automation track',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Turnkey TLA Architecture'],
    warranty: '24-month warranty + custom turnkey site commissioning',
    applications: [
      'Central hospital core laboratory consolidation (Chemistry + Immunoassay)',
      'Automated sample decapping, aliquoting, routing, and post-analytical archiving',
      'Single-tube workflow reducing manual touchpoints and turnaround time',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Architecture', value: 'Modular TLA', unit: 'Biochemistry + CLIA track' },
      { label: 'Pre-Analytics', value: 'Automated', unit: 'Sorting, decapping & routing' },
      { label: 'Scalability', value: 'Configurable', unit: 'Multi-module expansion' },
      { label: 'Middleware', value: 'Unified LIS', unit: 'Auto-validation & reflex rules' },
      { label: 'Support', value: 'Turnkey SLA', unit: 'KTM Support engineering team' },
    ],
  },
  {
    id: 'kofa-elf-6800',
    model: 'ELF 6800',
    name: 'KOFA ELF 6800 Modular Biochemistry-CLIA Automation System',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Biochemistry',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'High-capacity modular serum workcell integrating dual-module V919 CLIA and high-speed clinical biochemistry under unified sample control.',
    clinicalOverview:
      'Part of Guangzhou KOFA Biotechnology’s ELF Modular Automation Series designed for tertiary hospitals needing consolidated serum biochemistry and ultra-high-speed chemiluminescence on a streamlined linear sample track.',
    throughputHighlight: 'Modular Serum Workcell · Dual CLIA',
    image: '/assets/kofa/elf-6800.png',
    imageAlt: 'KOFA ELF 6800 modular biochemistry and CLIA automation system',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Modular Workcell'],
    warranty: '24-month warranty + IQ/OQ & turnkey commissioning',
    applications: [
      'Consolidated core serum chemistry and high-volume CLIA testing',
      'Single-entry tube management for tertiary teaching hospitals',
      'Automated reflex, dilution, and quality-control orchestration',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Series', value: 'ELF Modular', unit: 'Flagship serum workcell' },
      { label: 'Integration', value: 'Chem + CLIA', unit: 'Dual V919 CLIA cascade' },
      { label: 'Sample Flow', value: 'Linear Track', unit: 'Priority STAT routing' },
      { label: 'Reagent Cooling', value: '2–8 °C', unit: 'Continuous online reload' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'Unified workstation & HL7' },
    ],
  },
  {
    id: 'kofa-elf-6200',
    model: 'ELF 6200',
    name: 'KOFA ELF 6200 Modular Biochemistry-Immunoassay System',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Biochemistry',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Flexible modular clinical chemistry and immunoassay automation line engineered for high-throughput hospital core laboratories.',
    clinicalOverview:
      'Engineered by Guangzhou KOFA Biotechnology Co., Ltd. to balance high routine chemistry throughput with integrated immunoassay capability on a compact modular footprint, reducing sample splitting and manual operator handling.',
    throughputHighlight: 'Modular Line · High-Volume Lab',
    image: '/assets/kofa/elf-6200.png',
    imageAlt: 'KOFA ELF 6200 modular biochemistry and immunoassay automation system',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Modular Workcell'],
    warranty: '24-month warranty + preventive maintenance SLA',
    applications: [
      'High-volume multi-specialty hospital chemistry & immunoassay consolidation',
      'Single-tube serum routing across biochemical and CLIA modules',
      'Automated morning OPD peak-load management',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Series', value: 'ELF Modular', unit: 'Chemistry + Immunoassay' },
      { label: 'Sample Track', value: 'Automated', unit: 'Continuous rack input' },
      { label: 'STAT Handling', value: 'Dedicated', unit: 'Priority interrupt lane' },
      { label: 'Reagent System', value: '2–8 °C', unit: 'Barcode-tracked packs' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / ASTM middleware' },
    ],
  },
  {
    id: 'kofa-elf-6000',
    model: 'ELF 6000',
    name: 'KOFA ELF 6000 Automated Modular Biochemistry Platform',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Biochemistry',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Scalable modular clinical biochemistry automation platform delivering continuous high-speed photometric and ISE testing.',
    clinicalOverview:
      'Manufactured by Guangzhou KOFA Biotechnology Co., Ltd. for busy regional hospitals and central diagnostic hubs demanding continuous walk-away clinical chemistry automation with intelligent sample management and future modular expandability.',
    throughputHighlight: 'Scalable Modular Chemistry',
    image: '/assets/kofa/elf-6000.png',
    imageAlt: 'KOFA ELF 6000 automated modular clinical biochemistry platform',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Modular Chemistry'],
    warranty: '24-month warranty + Kathmandu engineer support',
    applications: [
      'High-throughput routine biochemistry, enzymes, lipids, and ISE electrolytes',
      'Centralized sample management with automated rerun and dilution',
      'Expandable foundation for future CLIA module integration',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Series', value: 'ELF Modular', unit: 'High-speed chemistry' },
      { label: 'Optics', value: 'Grating', unit: 'Multi-wavelength photometry' },
      { label: 'Sample Control', value: 'Automated', unit: 'Continuous rack feed' },
      { label: 'Reagent Cooling', value: '2–8 °C', unit: '24-hr onboard storage' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / ASTM ready' },
    ],
  },
  {
    id: 'kofa-elf-3800',
    model: 'ELF 3800',
    name: 'KOFA ELF 3800 Automated Biochemistry-Immunoassay Workcell',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Biochemistry',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Mid-to-high-volume modular clinical chemistry and immunoassay workcell combining streamlined track automation with low space overhead.',
    clinicalOverview:
      'Designed by Guangzhou KOFA Biotechnology Co., Ltd. for provincial hospitals and growing referral diagnostic centers across Nepal seeking integrated chemistry and immunoassay automation in a compact room footprint.',
    throughputHighlight: 'Mid-High Volume · Compact Track',
    image: '/assets/kofa/elf-3800.png',
    imageAlt: 'KOFA ELF 3800 automated biochemistry and immunoassay workcell',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'LIS Bi-Directional'],
    warranty: '24-month warranty + regional engineer dispatch SLA',
    applications: [
      'Provincial hospital & multi-specialty clinic core lab automation',
      'Consolidated hepatic, renal, lipid, diabetic, and immunoassay testing',
      'Streamlined operator workstation with unified QC tracking',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Series', value: 'ELF 3000', unit: 'Compact modular workcell' },
      { label: 'Workflow', value: 'Integrated', unit: 'Chemistry + Immunoassay' },
      { label: 'Sample Input', value: 'Rack Loader', unit: 'Continuous barcode loading' },
      { label: 'Reagent Storage', value: '2–8 °C', unit: 'Refrigerated reagent tray' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / ASTM protocol' },
    ],
  },
  {
    id: 'kofa-elf-3200',
    model: 'ELF 3200',
    name: 'KOFA ELF 3200 Compact Modular Biochemistry System',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Biochemistry',
    availability: 'Order Lead: 2–3 Weeks',
    summary:
      'Compact modular clinical biochemistry analyzer engineered for high photometric stability, low water consumption, and automated rack loading.',
    clinicalOverview:
      'Guangzhou KOFA Biotechnology’s entry modular chemistry platform offering hospital laboratories an accessible transition into modular automation with dependable reagent cooling, low per-test operating cost, and full bi-directional LIS connectivity.',
    throughputHighlight: 'Compact Modular Chemistry',
    image: '/assets/kofa/elf-3200.png',
    imageAlt: 'KOFA ELF 3200 compact modular biochemistry analyzer',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Low-Water Photometry'],
    warranty: '24-month warranty + KTM Support AMC',
    applications: [
      'Mid-to-high-volume hospital OPD clinical chemistry workloads',
      'Routine metabolic, hepatic, renal, cardiac, and specific chemistry assays',
      'Compact modular installation with low utility footprint',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Series', value: 'ELF 3000', unit: 'Compact modular chemistry' },
      { label: 'Sample Input', value: 'Auto Rack', unit: 'Continuous primary tubes' },
      { label: 'Reaction System', value: '37 °C Dry/Bath', unit: 'Precision thermal control' },
      { label: 'Reagent Cooling', value: '2–8 °C', unit: 'Continuous onboard tray' },
      { label: 'LIS Interface', value: 'Bi-directional', unit: 'HL7 / ASTM middleware' },
    ],
  },
  {
    id: 'kofa-biochem-reagents',
    model: 'KOFA-BIO-RGT',
    name: 'KOFA Clinical Biochemistry Liquid Reagent Kits',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Reagents',
    availability: 'In Stock — Kathmandu',
    summary:
      'Ready-to-use barcoded R1/R2 liquid-stable clinical chemistry reagent bottles covering hepatic, renal, lipid, cardiac, and metabolic assays.',
    clinicalOverview:
      'OEM-matched liquid-stable biochemistry reagent wedges engineered for KOFA BRS-9000, ELF modular chemistry systems, and open automated analyzers. Stored in KTM Support’s 2–8 °C calibrated Kathmandu cold chain with full lot traceability and ≥ 12-month shelf life.',
    throughputHighlight: '2–8 °C · 60+ Parameters',
    image: '/src/assets/images/kofa_biochem_reagents_1796144928204.jpg',
    imageAlt: 'KOFA clinical biochemistry R1 and R2 barcoded liquid reagent bottles',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', '2–8 °C Cold-Chain'],
    warranty: '≥ 12-month shelf life · KTM Support 2–8 °C replenishment',
    applications: [
      'Liver function (ALT, AST, ALP, GGT, Bilirubin) & renal panels (Urea, Creatinine, Uric Acid)',
      'Lipid profile (TC, TG, HDL-C, LDL-C), glucose, and serum electrolytes',
      'Barcoded system packs for automated onboard reagent inventory tracking',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Reagent Format', value: 'Liquid R1 / R2', unit: 'Ready-to-use wedges' },
      { label: 'Storage Temp', value: '2–8 °C', unit: 'Continuous cold chain' },
      { label: 'Assay Menu', value: '60+ Assays', unit: 'Chemistry & special panels' },
      { label: 'Onboard Stability', value: 'Up to 30 days', unit: 'Cooled reagent tray' },
      { label: 'Traceability', value: 'Lot-Tracked', unit: 'COA & IFCC / NIST aligned' },
    ],
  },
  {
    id: 'kofa-clia-reagents',
    model: 'KOFA-CLIA-RGT',
    name: 'KOFA Chemiluminescence (CLIA) Reagent Cartridges & Substrate',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Reagents',
    availability: 'In Stock — Kathmandu',
    summary:
      'Sealed magnetic-bead CLIA reagent cartridges paired with pre-trigger and trigger substrate vials for V919, AI-180, and AI-120S analyzers.',
    clinicalOverview:
      'Complete closed-system chemiluminescence immunoassay reagent cartridges and wash/substrate solutions designed for KOFA V919, AI-180, and AI-120S platforms. Each pack includes built-in RFID/2D calibration curves and validated cold-chain shipping across Nepal.',
    throughputHighlight: '100 Tests / Kit · 2–8 °C',
    image: '/src/assets/images/kofa_clia_reagents_1796144928874.jpg',
    imageAlt: 'KOFA chemiluminescence CLIA sealed reagent cartridges and substrate vials',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', '2–8 °C Cold-Chain'],
    warranty: 'Lot-verified shelf life · Same-day Valley cold dispatch',
    applications: [
      'Thyroid (TSH, FT3, FT4), fertility hormones (LH, FSH, AMH, Beta-hCG)',
      'Tumor markers (AFP, CEA, PSA, CA-125) and cardiac markers (hs-cTnI, NT-proBNP)',
      'Infectious disease serology, Vitamin D, Ferritin, and Vitamin B12 panels',
    ],
    specs: [
      { label: 'OEM Partner', value: 'KOFA Biotech', unit: 'Guangzhou' },
      { label: 'Pack Format', value: '50 / 100 Tests', unit: 'Sealed CLIA cartridges' },
      { label: 'Compatible Systems', value: 'V919 · AI-180 · AI-120S', unit: 'Closed OEM fit' },
      { label: 'Storage Temp', value: '2–8 °C', unit: 'Insulated thermal delivery' },
      { label: 'Calibration', value: '2-Point Master', unit: 'QR / RFID master curve' },
      { label: 'Substrate & Wash', value: 'Matched Vials', unit: 'Starter A/B + wash buffer' },
    ],
  },
  {
    id: 'goldsite-protein-reagents',
    model: 'GS-SP-HPLC-RGT',
    name: 'Goldsite Specific Protein & HPLC HbA1c Reagent Vials',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Reagents',
    availability: 'In Stock — Kathmandu',
    summary:
      'OEM-matched nephelometry latex reagent vials (hs-CRP, HbA1c, RF, ASO, IgA/G/M) and ion-exchange HPLC eluent buffer & hemolysis kits.',
    clinicalOverview:
      'Original Goldsite Diagnostics specific protein nephelometry reagent vials and NGSP/IFCC-traceable HPLC eluent packs engineered for Aristo, Aristo Ur, Omlipo, GPP-100, Nephstar, and GSH-50/60/120 analyzers. Supplied with magnetic-card calibration for rapid lot changeovers.',
    throughputHighlight: '2–8 °C · NGSP Traceable',
    image: '/src/assets/images/goldsite_protein_reagents_1796144928471.jpg',
    imageAlt: 'Goldsite specific protein and HPLC HbA1c reagent vials and buffer bottle',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'NGSP & IFCC Aligned'],
    warranty: 'OEM sealed lot guarantee · Scheduled monthly replenishment',
    applications: [
      'Specific proteins: hs-CRP, CRP, HbA1c, RF, ASO, Cys-C, mALB, IgA, IgG, IgM, C3/C4',
      'HPLC glycohemoglobin eluent buffers (A/B/C), hemolysis wash, and analytical columns',
      'Direct card-calibrated workflow across Goldsite Aristo, GPP-100, and GSH series',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite Diagnostics', unit: 'Shenzhen' },
      { label: 'Reagent Types', value: 'Latex Vials + Eluents', unit: 'Nephelometry & HPLC' },
      { label: 'Compatible Systems', value: 'Aristo · GPP-100 · GSH', unit: 'Full OEM suite' },
      { label: 'Storage Temp', value: '2–8 °C', unit: 'Temperature-logged transit' },
      { label: 'Calibration Card', value: 'Included', unit: 'Lot-specific smart card' },
      { label: 'Certification', value: 'NGSP / IFCC', unit: 'Traceable HbA1c & CRP' },
    ],
  },
  {
    id: 'goldsite-calibrator-vials',
    model: 'GS-CAL-QC',
    name: 'Goldsite Multi-Level Calibrator & QC Control Vials',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Reagents',
    availability: 'In Stock — Kathmandu',
    summary:
      'Traceable borosilicate glass serum calibrator vials and bi-level quality control vials for routine clinical chemistry, specific proteins, and HbA1c.',
    clinicalOverview:
      'Essential internal quality control (IQC) and multi-point calibration vials supporting ISO 15189 and Nepal NPHL laboratory audit compliance. Packaged in crimped amber and clear glass vials with lot-specific target value sheets for Westgard Levey-Jennings monitoring.',
    throughputHighlight: 'Level 1 & 2 · 1.5–5 mL Vials',
    image: '/src/assets/images/goldsite_calibrator_vials_1796144930890.jpg',
    imageAlt: 'Goldsite glass serum calibrator and bi-level quality control vials',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'ISO 15189 Audit Ready'],
    warranty: 'Lot COA & target sheets included · 2–8 °C storage',
    applications: [
      'Daily Level 1 (Normal) and Level 2 (Pathological) Westgard quality control runs',
      'Multi-analyte calibration verification for biochemistry, specific protein, and HPLC',
      'Documentation-ready lot inserts for NPHL and hospital accreditation inspections',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Goldsite Diagnostics', unit: 'Shenzhen' },
      { label: 'Vial Material', value: 'Borosilicate Glass', unit: 'Crimped aluminum seal' },
      { label: 'Control Levels', value: 'Bi-Level (Low / High)', unit: 'Normal & Pathological' },
      { label: 'Fill Volume', value: '1.5 mL – 5.0 mL', unit: 'Lyophilized & liquid-stable' },
      { label: 'Storage Temp', value: '2–8 °C', unit: 'Protected from light' },
      { label: 'Documentation', value: 'Assay Sheet + COA', unit: 'Westgard QC ready' },
    ],
  },
  {
    id: 'hightop-hematology-reagents',
    model: 'HT-HEM-RGT',
    name: 'Hightop 3-Diff & 5-Diff Hematology Diluent & Lyse Pack',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Reagents',
    availability: 'In Stock — Kathmandu',
    summary:
      'Cyanide-free hematology reagent system combining 20L isotonic diluent cubitainer, hemolytic lyse bottles, and enzymatic probe cleanser.',
    clinicalOverview:
      'Formulated for low background counts and stable MCV/HGB readings on Hightop HT-5000 (5-Diff), HT-3Diff, and compatible 3-part hematology analyzers. Cyanide-free HGB lysis chemistry protects laboratory personnel and streamlines hospital waste compliance.',
    throughputHighlight: '20L Diluent + Lyse · 15–30 °C',
    image: '/src/assets/images/hightop_hematology_reagents_1796144929961.jpg',
    imageAlt: 'Hightop 20L isotonic hematology diluent cubitainer with cyanide-free lyse and probe cleanser bottles',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'Cyanide-Free Formula'],
    warranty: '18–24 month shelf life · Kathmandu warehouse stock',
    applications: [
      'Daily 3-Diff and 5-Diff CBC cell dilution, hemoglobinometry, and WBC differential lysis',
      'Routine enzymatic probe cleaning and aperture deproteinization maintenance',
      'High-volume hospital hematology departments requiring uninterrupted bulk stock',
    ],
    specs: [
      { label: 'OEM Partner', value: 'Hightop Biotech', unit: 'Qingdao' },
      { label: 'Diluent Pack', value: '20 L Cubitainer', unit: 'Isotonic low-background' },
      { label: 'Lyse Chemistry', value: '500 mL / 1 L', unit: 'Cyanide-free HGB lyse' },
      { label: 'Probe Cleanser', value: '100 mL / 250 mL', unit: 'Enzymatic maintenance' },
      { label: 'Storage Temp', value: '15–30 °C', unit: 'Ambient controlled' },
      { label: 'Compatible Units', value: 'HT-5000 · HT-3Diff', unit: '5-Diff & 3-Diff CBC' },
    ],
  },
  {
    id: 'vial-lavender-edta',
    model: 'VIAL-EDTA-PURPLE',
    name: 'Lavender / Purple Top — K2/K3 EDTA Vacuum Vials',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Vials',
    vialColor: {
      id: 'lavender',
      label: 'Lavender / Purple Top',
      shortLabel: 'Lavender · EDTA',
      hex: '#8B5CF6',
      additive: 'Spray-Dried K2 / K3 EDTA',
    },
    availability: 'In Stock — Kathmandu',
    summary:
      'ISO 6710 lavender-top spray-dried K2/K3 EDTA vacuum blood collection tubes preserving cellular morphology for CBC hematology and HbA1c.',
    clinicalOverview:
      'Micro-sprayed K2/K3 EDTA anticoagulated PET vacuum tubes engineered to prevent platelet clumping and micro-clots in automated 3-Diff and 5-Diff hematology analyzers, HPLC HbA1c platforms, and blood bank cross-matching.',
    throughputHighlight: '2 / 3 / 4 mL · 100 / Rack',
    image: '/src/assets/images/vial_lavender_edta_1796145726386.jpg',
    imageAlt: 'Lavender purple top K2 EDTA vacuum blood collection vials in sterile rack',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'ISO 6710 Lavender'],
    warranty: 'Gamma-sterilized · 24-month vacuum retention guarantee',
    applications: [
      'Automated 3-Part & 5-Part CBC differential hematology (HT-5000, HT-3Diff, GH-3100)',
      'Whole-blood HPLC HbA1c (GSH-50/60/120) & specific protein HbA1c panels',
      'Blood grouping, Rh typing, ESR, and peripheral blood smear preparation',
    ],
    specs: [
      { label: 'Cap Color', value: 'Lavender / Purple', unit: 'ISO 6710 standard' },
      { label: 'Additive', value: 'K2 EDTA / K3 EDTA', unit: 'Spray-dried interior' },
      { label: 'Draw Volumes', value: '2 mL / 3 mL / 4 mL', unit: 'Calibrated vacuum' },
      { label: 'Tube Material', value: 'Medical PET / Glass', unit: '13 × 75 mm primary tube' },
      { label: 'Inversions', value: '8–10 Gentle Turns', unit: 'Immediate post-draw' },
      { label: 'Packaging', value: '100 Vials / Tray', unit: '1,000 / master carton' },
    ],
  },
  {
    id: 'vial-red-clot',
    model: 'VIAL-CLOT-RED',
    name: 'Red Top — Clot Activator Serum Vacuum Vials',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Vials',
    vialColor: {
      id: 'red',
      label: 'Red Top',
      shortLabel: 'Red · Clot Activator',
      hex: '#DC2626',
      additive: 'Micronized Silica Clot Activator',
    },
    availability: 'In Stock — Kathmandu',
    summary:
      'ISO 6710 red-top clot activator vacuum serum tubes accelerating uniform coagulation for routine biochemistry, CLIA immunoassays, and serology.',
    clinicalOverview:
      'Uniformly coated micronized silica clot activator tubes yielding clean, fibrin-free serum within 20–30 minutes without gel interference—ideal for routine clinical chemistry, therapeutic drug monitoring, CLIA hormones, and serology testing.',
    throughputHighlight: '4 / 5 / 6 mL · 100 / Rack',
    image: '/src/assets/images/vial_red_clot_1796145727172.jpg',
    imageAlt: 'Red top clot activator serum vacuum blood collection vials in sterile rack',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'ISO 6710 Red'],
    warranty: 'Gamma-sterilized · 24-month vacuum retention guarantee',
    applications: [
      'Routine clinical biochemistry panels (LFT, RFT, Lipids, Electrolytes)',
      'Chemiluminescence immunoassay (V919, AI-180, AI-120S, Aurora-1000i)',
      'Serology, infectious markers, and therapeutic drug assays requiring plain serum',
    ],
    specs: [
      { label: 'Cap Color', value: 'Red Top', unit: 'ISO 6710 standard' },
      { label: 'Additive', value: 'Silica Clot Activator', unit: 'Coated inner wall' },
      { label: 'Draw Volumes', value: '4 mL / 5 mL / 6 mL', unit: 'Calibrated vacuum' },
      { label: 'Clotting Time', value: '20–30 min', unit: 'At room temperature' },
      { label: 'Centrifugation', value: '1,300 × g · 10 min', unit: 'Clean serum yield' },
      { label: 'Packaging', value: '100 Vials / Tray', unit: '1,000 / master carton' },
    ],
  },
  {
    id: 'vial-yellow-sst',
    model: 'VIAL-SST-YELLOW',
    name: 'Yellow / Gold Top — SST Gel & Clot Activator Vials',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Vials',
    vialColor: {
      id: 'yellow',
      label: 'Yellow / Gold Top',
      shortLabel: 'Yellow · SST Gel',
      hex: '#EAB308',
      additive: 'Inert Separator Gel + Clot Activator',
    },
    availability: 'In Stock — Kathmandu',
    summary:
      'ISO 6710 yellow/gold-top serum separator (SST) vacuum vials forming a stable inert gel barrier between serum and blood cells.',
    clinicalOverview:
      'High-purity thixotropic barrier gel combined with silica clot activator enables direct primary-tube sampling on automated clinical chemistry, specific protein, and CLIA analyzers while protecting analyte stability during transport and refrigeration.',
    throughputHighlight: '3.5 / 5 mL · 100 / Rack',
    image: '/src/assets/images/vial_yellow_sst_1796145727248.jpg',
    imageAlt: 'Yellow gold top SST gel and clot activator serum separator vacuum vials',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'ISO 6710 Yellow SST'],
    warranty: 'Gamma-sterilized · Inert gel stability for 18–24 months',
    applications: [
      'Direct primary-tube loading for Biochemistry (GBA-1000, BRS-9000) & Specific Protein',
      'Thyroid, fertility, vitamin, and cardiac immunoassay panels with zero re-aliquoting',
      'Inter-facility sample transport across satellite collection centers in Nepal',
    ],
    specs: [
      { label: 'Cap Color', value: 'Yellow / Gold Top', unit: 'ISO 6710 SST standard' },
      { label: 'Additive', value: 'Barrier Gel + Silica', unit: 'Thixotropic inert polymer' },
      { label: 'Draw Volumes', value: '3.5 mL / 5.0 mL', unit: '13 × 75 / 13 × 100 mm' },
      { label: 'Clotting Time', value: '15–30 min', unit: 'Rapid serum separation' },
      { label: 'Serum Stability', value: 'Up to 48 hrs', unit: 'At 2–8 °C post-spin' },
      { label: 'Packaging', value: '100 Vials / Tray', unit: '1,000 / master carton' },
    ],
  },
  {
    id: 'vial-gray-fluoride',
    model: 'VIAL-NAF-GRAY',
    name: 'Gray Top — Sodium Fluoride / Potassium Oxalate Vials',
    manufacturerId: 'goldsite',
    manufacturerName: 'Goldsite Diagnostics',
    manufacturerUrl: 'https://en.goldsite.com.cn/',
    category: 'Vials',
    vialColor: {
      id: 'gray',
      label: 'Gray Top',
      shortLabel: 'Gray · Fluoride',
      hex: '#64748B',
      additive: 'Sodium Fluoride + Potassium Oxalate',
    },
    availability: 'In Stock — Kathmandu',
    summary:
      'ISO 6710 gray-top antiglycolytic vacuum vials stabilizing blood glucose and lactate specimens for accurate diabetes screening.',
    clinicalOverview:
      'Dual-action Sodium Fluoride (glycolysis inhibitor) and Potassium Oxalate anticoagulant halts red-cell glucose consumption immediately upon draw, ensuring accurate fasting blood sugar (FBS), post-prandial (PPBS), and OGTT results even during delayed courier transit.',
    throughputHighlight: '2 / 3 mL · 100 / Rack',
    image: '/src/assets/images/vial_gray_fluoride_1796145728384.jpg',
    imageAlt: 'Gray top sodium fluoride potassium oxalate glucose vacuum blood collection vials',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'ISO 6710 Gray'],
    warranty: 'Gamma-sterilized · 24-month vacuum retention guarantee',
    applications: [
      'Fasting blood glucose (FBS), post-prandial glucose (PPBS), and random blood sugar',
      'Oral Glucose Tolerance Test (OGTT) and gestational diabetes screening clinics',
      'Plasma lactate analysis and delayed satellite-to-hub blood sugar testing',
    ],
    specs: [
      { label: 'Cap Color', value: 'Gray Top', unit: 'ISO 6710 standard' },
      { label: 'Additive', value: 'NaF + K-Oxalate', unit: 'Glycolysis inhibitor' },
      { label: 'Draw Volumes', value: '2 mL / 3 mL', unit: 'Calibrated vacuum' },
      { label: 'Glucose Stability', value: 'Up to 24 hrs', unit: 'At room temperature' },
      { label: 'Inversions', value: '8–10 Gentle Turns', unit: 'Avoid vigorous shaking' },
      { label: 'Packaging', value: '100 Vials / Tray', unit: '1,000 / master carton' },
    ],
  },
  {
    id: 'vial-lightblue-citrate',
    model: 'VIAL-CIT-BLUE',
    name: 'Light Blue Top — 3.2% Sodium Citrate Coagulation Vials',
    manufacturerId: 'kofa',
    manufacturerName: 'KOFA Biotech',
    manufacturerUrl: 'https://en.gzkofa.com/',
    category: 'Vials',
    vialColor: {
      id: 'lightblue',
      label: 'Light Blue Top',
      shortLabel: 'Light Blue · Citrate',
      hex: '#38BDF8',
      additive: '3.2% Buffered Trisodium Citrate (9:1)',
    },
    availability: 'In Stock — Kathmandu',
    summary:
      'ISO 6710 light-blue-top 3.2% (0.109M) buffered sodium citrate vacuum tubes maintaining exact 9:1 blood-to-anticoagulant ratio for coagulation.',
    clinicalOverview:
      'Precision double-wall vacuum tubes with pre-filled 3.2% buffered trisodium citrate and visible fill-line indicator guaranteeing exact 9:1 dilution accuracy for PT/INR, aPTT, fibrinogen, and quantitative D-Dimer coagulation testing.',
    throughputHighlight: '1.8 / 2.7 mL · 100 / Rack',
    image: '/src/assets/images/vial_lightblue_citrate_1796145792357.jpg',
    imageAlt: 'Light blue top 3.2 percent sodium citrate coagulation vacuum blood collection vials',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'ISO 6710 Light Blue'],
    warranty: 'Double-wall vapor barrier · Exact 9:1 ratio guarantee',
    applications: [
      'Prothrombin Time (PT / INR) & Activated Partial Thromboplastin Time (aPTT)',
      'Quantitative D-Dimer (FIA / CLIA) & Fibrinogen assays for ICU and emergency wards',
      'Pre-operative surgical coagulation screening and anticoagulant monitoring',
    ],
    specs: [
      { label: 'Cap Color', value: 'Light Blue Top', unit: 'ISO 6710 standard' },
      { label: 'Additive', value: '3.2% Na-Citrate', unit: '0.109 mol/L · 9:1 ratio' },
      { label: 'Draw Volumes', value: '1.8 mL / 2.7 mL', unit: 'Marked nominal fill line' },
      { label: 'Tube Design', value: 'Double-Wall PET/PP', unit: 'Prevents moisture loss' },
      { label: 'Inversions', value: '3–4 Gentle Turns', unit: 'Prevent platelet activation' },
      { label: 'Packaging', value: '100 Vials / Tray', unit: '1,000 / master carton' },
    ],
  },
  {
    id: 'vial-green-heparin',
    model: 'VIAL-HEP-GREEN',
    name: 'Green Top — Lithium / Sodium Heparin Plasma Vials',
    manufacturerId: 'hightop',
    manufacturerName: 'Hightop Biotech',
    manufacturerUrl: 'https://www.hightopbio.com/',
    category: 'Vials',
    vialColor: {
      id: 'green',
      label: 'Green Top',
      shortLabel: 'Green · Heparin',
      hex: '#16A34A',
      additive: 'Spray-Coated Lithium Heparin',
    },
    availability: 'In Stock — Kathmandu',
    summary:
      'ISO 6710 green-top lithium heparin vacuum plasma tubes enabling immediate centrifugation without clotting wait for STAT biochemistry & FIA POCT.',
    clinicalOverview:
      'Spray-coated Lithium Heparin anticoagulant tubes allow immediate spin-down to heparinized plasma, cutting turnaround time by 25+ minutes for emergency room electrolytes, renal/cardiac biomarkers, and rapid quantitative FIA POCT testing.',
    throughputHighlight: '3 / 4 mL · 100 / Rack',
    image: '/src/assets/images/vial_green_heparin_1796145729670.jpg',
    imageAlt: 'Green top lithium heparin plasma vacuum blood collection vials in sterile rack',
    imageFit: 'contain',
    certifications: ['CE-IVD', 'ISO 13485', 'ISO 6710 Green'],
    warranty: 'Gamma-sterilized · 24-month vacuum retention guarantee',
    applications: [
      'STAT emergency biochemistry, potassium/sodium electrolytes, and arterial/venous plasma',
      'Rapid quantitative cardiac & sepsis FIA POCT (HTY-1600, HTY-100, MA-V)',
      'ICU urgent chemistry panels eliminating 30-minute serum clotting wait times',
    ],
    specs: [
      { label: 'Cap Color', value: 'Green Top', unit: 'ISO 6710 standard' },
      { label: 'Additive', value: 'Lithium Heparin', unit: '15–20 IU / mL spray-coated' },
      { label: 'Draw Volumes', value: '3 mL / 4 mL', unit: 'Immediate centrifugation' },
      { label: 'Specimen Type', value: 'Heparinized Plasma', unit: 'Zero clotting wait' },
      { label: 'Inversions', value: '8–10 Gentle Turns', unit: 'Immediate mixing' },
      { label: 'Packaging', value: '100 Vials / Tray', unit: '1,000 / master carton' },
    ],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'installation',
    index: '01',
    title: 'Site Preparation, Installation & IQ/OQ Validation',
    shortTitle: 'Installation & Calibration',
    summary:
      'Every instrument supplied by K.T.M. Support Pvt. Ltd. undergoes pre-installation site inspection (voltage stability, UPS grounding, deionized water quality, and ambient HVAC) followed by documented IQ/OQ commissioning.',
    deliverables: [
      'Electrical grounding, pure sine-wave UPS sizing, and bench layout audit',
      'Bi-directional LIS / HMIS middleware integration via HL7 or ASTM protocols',
      'Traceable calibration certificates and Westgard QC baseline setup prior to handover',
      'Complete regulatory dossier support for Nepal NPHL and hospital accreditation audits',
    ],
    kathmanduSla: 'Within 48 hours of customs clearance',
    outOfValleySla: '3–5 business days nationwide',
    standard: 'ISO 15189 & IQ/OQ Protocol',
  },
  {
    id: 'amc',
    index: '02',
    title: 'Preventive Maintenance & Biomedical AMC/CMC',
    shortTitle: 'Preventive Maintenance (AMC)',
    summary:
      'Our Kathmandu-based biomedical engineers maintain a local buffer stock of critical OEM wear parts from KOFA, Hightop, and Goldsite—lamps, cuvette rotors, pinch valves, and fluidic tubing—to keep hospital analyzers running without multi-week import delays.',
    deliverables: [
      'Scheduled quarterly preventive maintenance with full optical and fluidic diagnostics',
      'Dedicated Kathmandu spare-parts depot covering 90%+ of common failure components',
      'Emergency breakdown response with remote telemetry triage and loaner analyzer support',
      'Signed service logbooks and uptime reporting for hospital biomedical committees',
    ],
    kathmanduSla: '4-hour on-site engineer dispatch',
    outOfValleySla: '24–36 hours via regional engineer or air dispatch',
    standard: '99.4% Contracted Uptime Benchmark',
  },
  {
    id: 'cold-chain',
    index: '03',
    title: 'Temperature-Monitored Reagent Cold-Chain Supply',
    shortTitle: 'Reagent Cold-Chain Supply',
    summary:
      'Reliable diagnostics depend on uninterrupted reagent potency. We operate 2–8 °C calibrated cold storage in Kathmandu with continuous digital data loggers and scheduled standing-order dispatches for KOFA, Hightop, and Goldsite reagents across all seven provinces.',
    deliverables: [
      'Lot-tracked calibrators, controls, and OEM-matched reagents with ≥ 9 months shelf life',
      'Validated 2–8 °C insulated gel-pack transport boxes with thermal strip verification',
      'Automated monthly replenishment schedules aligned to your lab test volume',
      'Emergency same-day courier dispatch within Kathmandu, Lalitpur, and Bhaktapur',
    ],
    kathmanduSla: 'Same-day dispatch (orders before 14:00 NPT)',
    outOfValleySla: 'Next-day air cargo or insulated highway freight',
    standard: '2–8 °C Continuous Thermal Logging',
  },
  {
    id: 'training',
    index: '04',
    title: 'Clinical Application & Technologist Training',
    shortTitle: 'Application Training',
    summary:
      'Certified application specialists train medical laboratory technologists hands-on at your facility—covering daily QC, Levey-Jennings troubleshooting, cartridge calibration, and preventive operator care.',
    deliverables: [
      'On-site multi-shift operator certification at commissioning with competency sign-off',
      'Annual refresher workshops for new lab staff and pathology residents',
      'Standard Operating Procedure (SOP) wall charts tailored to each analyzer model',
      'Direct phone and video application desk support during morning peak lab hours',
    ],
    kathmanduSla: 'On-site sessions within 5 business days',
    outOfValleySla: 'Scheduled regional cluster workshops & remote live clinics',
    standard: 'Competency-Signed Operator Certificates',
  },
];

export const DEPLOYMENT_CASES: DeploymentCase[] = [
  {
    id: 'case-valley-hospital',
    institution: 'Lalitpur Multi-Specialty Hospital Lab',
    location: 'Lalitpur, Bagmati Province',
    scope: 'Goldsite GBA-1000 + GPP-100 Specific Protein + GH-3100 LIS Integration',
    metricValue: '42%',
    metricUnit: 'faster STAT turnaround',
    metricContext:
      'Reduced average morning OPD chemistry and specific protein reporting from 135 min to 78 min within 60 days of commissioning.',
    quote:
      'Before migrating our biochemistry and specific protein line with K.T.M. Support, reagent stockouts and delayed part replacements stalled our morning OPD batch twice a quarter. Their Kathmandu engineering team completed LIS integration in three days and has kept uptime above 99% over 14 months.',
    contactPerson: 'Dr. Anjana Tuladhar',
    contactRole: 'Chief Pathologist, Lalitpur Multi-Specialty Hospital',
  },
  {
    id: 'case-pokhara-diagnostics',
    institution: 'Gandaki Reference Diagnostic Center',
    location: 'Pokhara, Gandaki Province',
    scope: 'KOFA AI-180 CLIA + Hightop HTY-1600 FIA Quantitative Suite',
    metricValue: '99.6%',
    metricUnit: 'recorded annual uptime',
    metricContext:
      'Zero unscheduled cold-chain reagent interruptions across 18,400 chemiluminescence and FIA tests in 12 months.',
    quote:
      'Expanding into in-house thyroid, cardiac, and inflammatory biomarker testing required both dependable hardware and reliable 2–8 °C reagent logistics outside Kathmandu. KTM Support delivered consistent quarterly calibration and same-week technical support.',
    contactPerson: 'Bikash Gurung',
    contactRole: 'Laboratory Director, Gandaki Reference Diagnostic Center',
  },
];

export const PROVINCE_COVERAGE: ProvinceCoverage[] = [
  {
    province: 'Bagmati Province',
    hubCities: 'Kathmandu, Lalitpur, Bhaktapur, Chitwan, Hetauda',
    dispatchWindow: '4 hr Valley · 12 hr Corridor',
    coldChainMode: 'Dedicated Refrigerated Van',
  },
  {
    province: 'Gandaki & Lumbini',
    hubCities: 'Pokhara, Butwal, Bhairahawa, Nepalgunj',
    dispatchWindow: '24 hr Air / Highway Dispatch',
    coldChainMode: 'Validated 48h Thermal Box',
  },
  {
    province: 'Koshi & Madhesh',
    hubCities: 'Biratnagar, Dharan, Janakpur, Birgunj',
    dispatchWindow: '24 hr Air Cargo Dispatch',
    coldChainMode: 'Validated 48h Thermal Box',
  },
  {
    province: 'Karnali & Sudurpashchim',
    hubCities: 'Surkhet, Dhangadhi, Mahendranagar',
    dispatchWindow: '36–48 hr Regional Dispatch',
    coldChainMode: 'Extended 72h Phase-Change Pack',
  },
];

export const NEPAL_PROVINCES = [
  'Bagmati Province (Kathmandu Valley & Surroundings)',
  'Koshi Province',
  'Madhesh Province',
  'Gandaki Province',
  'Lumbini Province',
  'Karnali Province',
  'Sudurpashchim Province',
];
