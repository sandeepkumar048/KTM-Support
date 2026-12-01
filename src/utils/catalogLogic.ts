import type {
  AvailabilityStatus,
  DiagnosticEquipment,
  EquipmentCategory,
  PartnerId,
} from '../data/equipment';

export interface CatalogFilterState {
  category: EquipmentCategory | 'All';
  partner: PartnerId | 'All';
  query: string;
  onlyInStock: boolean;
}

export type InquiryType =
  | 'Product Information'
  | 'Reagent Supply'
  | 'Biomedical Service / AMC';

export interface ContactFormValues {
  inquiryType: InquiryType;
  institution: string;
  contactName: string;
  email: string;
  phone: string;
  province: string;
  notes: string;
}

export interface ContactValidationErrors {
  institution?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  province?: string;
}

export interface SubmittedInquiry {
  referenceCode: string;
  submittedAt: string;
  form: ContactFormValues;
}

export interface HighlightPart {
  text: string;
  match: boolean;
}

const IN_STOCK_STATUS: AvailabilityStatus = 'In Stock — Kathmandu';

export function filterEquipment(
  catalog: DiagnosticEquipment[],
  filters: CatalogFilterState,
): DiagnosticEquipment[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return catalog.filter((item) => {
    if (filters.category !== 'All' && item.category !== filters.category) {
      return false;
    }

    if (filters.partner !== 'All' && item.manufacturerId !== filters.partner) {
      return false;
    }

    if (filters.onlyInStock && item.availability !== IN_STOCK_STATUS) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchableText = [
        item.name,
        item.model,
        item.manufacturerName,
        item.category,
        item.summary,
        item.vialColor?.label ?? '',
        item.vialColor?.shortLabel ?? '',
        item.vialColor?.additive ?? '',
        ...item.applications,
        ...item.certifications,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    }

    return true;
  });
}

export function validateContactForm(
  values: ContactFormValues,
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (values.institution.trim().length < 2) {
    errors.institution = 'Enter your hospital, clinic, or laboratory name.';
  }

  if (values.contactName.trim().length < 2) {
    errors.contactName = 'Enter the name of the primary contact person.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid institutional or work email address.';
  }

  const cleanedPhone = values.phone.replace(/[\s\-()]/g, '');
  const phonePattern = /^\+?[0-9]{7,15}$/;
  if (!phonePattern.test(cleanedPhone)) {
    errors.phone = 'Enter a valid phone number (e.g., +977-9841000000 or 01-4250000).';
  }

  if (!values.province.trim()) {
    errors.province = 'Select your province or region.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function generateReferenceCode(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const suffix = String(
    ((date.getHours() * 3600 + date.getMinutes() * 60 + date.getSeconds()) % 9000) +
      1000,
  );
  return `KTM-INQ-${year}${month}${day}-${suffix}`;
}

export function getEquipmentSuggestions(
  catalog: DiagnosticEquipment[],
  query: string,
  limit = 5,
): DiagnosticEquipment[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized || limit <= 0) {
    return [];
  }

  const scored: Array<{ item: DiagnosticEquipment; score: number }> = [];

  for (const item of catalog) {
    const nameLower = item.name.toLowerCase();
    const modelLower = item.model.toLowerCase();
    const manufacturerLower = item.manufacturerName.toLowerCase();
    const categoryLower = item.category.toLowerCase();
    const vialColorLower = item.vialColor
      ? `${item.vialColor.label} ${item.vialColor.shortLabel} ${item.vialColor.additive}`.toLowerCase()
      : '';
    const applicationsLower = item.applications.join(' ').toLowerCase();
    const words = nameLower.split(/[\s\-/&]+/);

    let score = 0;
    if (nameLower.startsWith(normalized)) {
      score = 100;
    } else if (modelLower.startsWith(normalized)) {
      score = 95;
    } else if (manufacturerLower.startsWith(normalized)) {
      score = 90;
    } else if (words.some((word) => word.startsWith(normalized))) {
      score = 85;
    } else if (vialColorLower.includes(normalized)) {
      score = 80;
    } else if (nameLower.includes(normalized)) {
      score = 75;
    } else if (modelLower.includes(normalized)) {
      score = 65;
    } else if (manufacturerLower.includes(normalized)) {
      score = 60;
    } else if (categoryLower.startsWith(normalized)) {
      score = 55;
    } else if (categoryLower.includes(normalized)) {
      score = 45;
    } else if (applicationsLower.includes(normalized)) {
      score = 35;
    }

    if (score > 0) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.item.name.localeCompare(b.item.name);
  });

  return scored.slice(0, limit).map((entry) => entry.item);
}

export function getHighlightParts(text: string, query: string): HighlightPart[] {
  const trimmed = query.trim();
  if (!trimmed) {
    return [{ text, match: false }];
  }

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex).filter((segment) => segment.length > 0);

  return parts.map((segment) => ({
    text: segment,
    match: segment.toLowerCase() === trimmed.toLowerCase(),
  }));
}

export interface MachineCategoryMeta {
  title: string;
  subtitle: string;
  unitSingular: string;
  unitPlural: string;
  capacityLabel: string;
}

export interface MachineEquipmentGroup {
  category: EquipmentCategory;
  indexLabel: string;
  title: string;
  subtitle: string;
  unitSingular: string;
  unitPlural: string;
  capacityLabel: string;
  items: DiagnosticEquipment[];
}

export const MACHINE_CATEGORY_META: Record<EquipmentCategory, MachineCategoryMeta> = {
  Biochemistry: {
    title: 'Biochemistry & HPLC Analyzers',
    subtitle: 'Automated clinical chemistry, modular lab automation & HPLC HbA1c platforms',
    unitSingular: 'system',
    unitPlural: 'systems',
    capacityLabel: 'Rated Capacity',
  },
  'Specific Protein': {
    title: 'Specific Protein Analyzers',
    subtitle: 'Quantitative nephelometry & turbidimetry for inflammation, renal & immune panels',
    unitSingular: 'system',
    unitPlural: 'systems',
    capacityLabel: 'Rated Capacity',
  },
  'Immunology & CLIA': {
    title: 'Immunology & CLIA Analyzers',
    subtitle: 'Automated chemiluminescence immunoassay & multi-channel fluorescence systems',
    unitSingular: 'system',
    unitPlural: 'systems',
    capacityLabel: 'Rated Capacity',
  },
  'POCT & Rapid': {
    title: 'POCT & Rapid Analyzers',
    subtitle: 'Point-of-care fluorescence immunoassay & boronate affinity HbA1c units',
    unitSingular: 'system',
    unitPlural: 'systems',
    capacityLabel: 'Rated Capacity',
  },
  Hematology: {
    title: 'Hematology Analyzers',
    subtitle: 'Automated 3-part and 5-part CBC differential hematology analyzers',
    unitSingular: 'system',
    unitPlural: 'systems',
    capacityLabel: 'Rated Capacity',
  },
  Urinalysis: {
    title: 'Urinalysis Analyzers',
    subtitle: 'Automated high-speed and compact benchtop urine chemistry strip readers',
    unitSingular: 'system',
    unitPlural: 'systems',
    capacityLabel: 'Rated Capacity',
  },
  Reagents: {
    title: 'Clinical Reagents & Calibrators',
    subtitle:
      'OEM-matched 2–8 °C liquid chemistry, CLIA cartridges, specific protein, hematology & QC kits',
    unitSingular: 'kit',
    unitPlural: 'kits',
    capacityLabel: 'Pack / Storage',
  },
  Vials: {
    title: 'Color-Wise Blood Collection Vials',
    subtitle:
      'ISO 6710 color-coded vacuum tubes sorted by cap color & additive — EDTA, Clot Activator, SST Gel, Fluoride, Citrate & Heparin',
    unitSingular: 'vial type',
    unitPlural: 'vial types',
    capacityLabel: 'Draw / Pack',
  },
};

export function filterVialsByColor(
  items: DiagnosticEquipment[],
  colorId: string,
): DiagnosticEquipment[] {
  if (!colorId || colorId === 'all') {
    return items;
  }
  return items.filter((item) => item.vialColor?.id === colorId);
}

export function groupEquipmentByCategory(
  items: DiagnosticEquipment[],
  categories: readonly EquipmentCategory[],
): MachineEquipmentGroup[] {
  const groups: MachineEquipmentGroup[] = [];

  for (const category of categories) {
    const matching = items.filter((item) => item.category === category);
    if (matching.length === 0) continue;

    const meta = MACHINE_CATEGORY_META[category];
    groups.push({
      category,
      indexLabel: String(groups.length + 1).padStart(2, '0'),
      title: meta.title,
      subtitle: meta.subtitle,
      unitSingular: meta.unitSingular,
      unitPlural: meta.unitPlural,
      capacityLabel: meta.capacityLabel,
      items: matching,
    });
  }

  return groups;
}

