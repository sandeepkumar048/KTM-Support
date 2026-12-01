import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  DIAGNOSTIC_EQUIPMENT,
  type DiagnosticEquipment,
  type PartnerId,
} from './data/equipment';
import {
  filterEquipment,
  type CatalogFilterState,
  type InquiryType,
  type SubmittedInquiry,
} from './utils/catalogLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PartnersSection } from './components/PartnersSection';
import { EquipmentCatalog } from './components/EquipmentCatalog';
import { EquipmentModal } from './components/EquipmentModal';
import { ServicesSection } from './components/ServicesSection';
import { AboutCoverageSection } from './components/AboutCoverageSection';
import { QuoteContactSection } from './components/QuoteContactSection';
import { Footer } from './components/Footer';

const HISTORY_STORAGE_KEY = 'ktm_support_inquiry_history_v1';

const INITIAL_FILTERS: CatalogFilterState = {
  category: 'All',
  partner: 'All',
  query: '',
  onlyInStock: false,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [filters, setFilters] = useState<CatalogFilterState>(INITIAL_FILTERS);
  const [selectedEquipment, setSelectedEquipment] =
    useState<DiagnosticEquipment | null>(null);
  const [submittedHistory, setSubmittedHistory] = useState<SubmittedInquiry[]>(() =>
    readStorage<SubmittedInquiry[]>(HISTORY_STORAGE_KEY, []),
  );
  const [inquiryType, setInquiryType] = useState<InquiryType>('Product Information');
  const [prefilledNote, setPrefilledNote] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(
        HISTORY_STORAGE_KEY,
        JSON.stringify(submittedHistory),
      );
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [submittedHistory]);

  const filteredEquipment = useMemo(
    () => filterEquipment(DIAGNOSTIC_EQUIPMENT, filters),
    [filters],
  );

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireEquipment = (equipment: DiagnosticEquipment) => {
    const isReagent = equipment.category === 'Reagents';
    const isVial = equipment.category === 'Vials';
    setInquiryType(isReagent || isVial ? 'Reagent Supply' : 'Product Information');
    setPrefilledNote(
      isVial
        ? `Requesting pack specifications, vacuum draw volumes, and bulk supply schedule for ${equipment.name} (${equipment.model}${equipment.vialColor ? ` · ${equipment.vialColor.label}` : ''}).`
        : isReagent
          ? `Requesting technical datasheet, lot availability, and 2–8 °C supply schedule for ${equipment.manufacturerName} ${equipment.name} (${equipment.model}).`
          : `Requesting technical specifications and clinical details for ${equipment.manufacturerName} ${equipment.name} (${equipment.model}).`,
    );
    setSelectedEquipment(null);
    scrollToSection('contact');
  };

  const handleSelectPartner = (partnerId: PartnerId) => {
    setFilters({
      category: 'All',
      partner: partnerId,
      query: '',
      onlyInStock: false,
    });
    scrollToSection('equipment');
  };

  const handleRequestService = (serviceTitle: string) => {
    setInquiryType('Biomedical Service / AMC');
    setPrefilledNote(`Requesting consultation regarding: ${serviceTitle}.`);
    scrollToSection('contact');
  };

  const handleSubmitSuccess = (record: SubmittedInquiry) => {
    setSubmittedHistory((prev) => [record, ...prev].slice(0, 10));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Header onContactClick={() => scrollToSection('contact')} />

        <main className="flex-1">
          <HeroSection
            onExploreCatalog={() => scrollToSection('equipment')}
            onContactClick={() => scrollToSection('contact')}
            onSelectEquipment={setSelectedEquipment}
          />

          <PartnersSection
            activePartner={filters.partner}
            onSelectPartner={handleSelectPartner}
          />

          <EquipmentCatalog
            items={filteredEquipment}
            totalCount={DIAGNOSTIC_EQUIPMENT.length}
            filters={filters}
            onFilterChange={setFilters}
            onResetFilters={() => setFilters(INITIAL_FILTERS)}
            onSelectEquipment={setSelectedEquipment}
          />

          <ServicesSection onRequestService={handleRequestService} />

          <AboutCoverageSection />

          <QuoteContactSection
            inquiryType={inquiryType}
            prefilledNote={prefilledNote}
            submittedHistory={submittedHistory}
            onInquiryTypeChange={setInquiryType}
            onSubmitSuccess={handleSubmitSuccess}
          />
        </main>

        <Footer />

        <EquipmentModal
          equipment={selectedEquipment}
          onClose={() => setSelectedEquipment(null)}
          onInquireEquipment={handleInquireEquipment}
        />
      </div>
    </MotionConfig>
  );
}
