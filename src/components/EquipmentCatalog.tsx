import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  DIAGNOSTIC_EQUIPMENT,
  EQUIPMENT_CATEGORIES,
  PARTNER_BRANDS,
  type DiagnosticEquipment,
  type EquipmentCategory,
  type PartnerId,
} from '../data/equipment';
import {
  getEquipmentSuggestions,
  getHighlightParts,
  groupEquipmentByCategory,
  type CatalogFilterState,
} from '../utils/catalogLogic';
import { EquipmentCategoryRow } from './EquipmentCategoryRow';

interface EquipmentCatalogProps {
  items: DiagnosticEquipment[];
  totalCount: number;
  filters: CatalogFilterState;
  onFilterChange: (next: CatalogFilterState) => void;
  onResetFilters: () => void;
  onSelectEquipment: (equipment: DiagnosticEquipment) => void;
}

export function EquipmentCatalog({
  items,
  totalCount,
  filters,
  onFilterChange,
  onResetFilters,
  onSelectEquipment,
}: EquipmentCatalogProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const comboboxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const machineSections = useMemo(
    () => groupEquipmentByCategory(items, EQUIPMENT_CATEGORIES),
    [items],
  );

  const suggestions = useMemo(
    () => getEquipmentSuggestions(DIAGNOSTIC_EQUIPMENT, filters.query, 5),
    [filters.query],
  );

  const showDropdown =
    isSuggestionsOpen && filters.query.trim().length > 0 && suggestions.length > 0;

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        comboboxRef.current &&
        !comboboxRef.current.contains(event.target as Node)
      ) {
        setIsSuggestionsOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const setCategory = (category: EquipmentCategory | 'All') => {
    onFilterChange({ ...filters, category });
  };

  const setPartner = (partner: PartnerId | 'All') => {
    onFilterChange({ ...filters, partner });
  };

  const handleSelectSuggestion = (equipment: DiagnosticEquipment) => {
    const matchesCurrentCategory =
      filters.category === 'All' || filters.category === equipment.category;
    const matchesCurrentPartner =
      filters.partner === 'All' || filters.partner === equipment.manufacturerId;
    const matchesCurrentStock =
      !filters.onlyInStock || equipment.availability === 'In Stock — Kathmandu';

    onFilterChange({
      category: matchesCurrentCategory ? filters.category : 'All',
      partner: matchesCurrentPartner ? filters.partner : 'All',
      onlyInStock: matchesCurrentStock ? filters.onlyInStock : false,
      query: equipment.name,
    });
    setIsSuggestionsOpen(false);
    setActiveIndex(-1);
  };

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown) {
      if (event.key === 'ArrowDown' && suggestions.length > 0) {
        event.preventDefault();
        setIsSuggestionsOpen(true);
        setActiveIndex(0);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (event.key === 'Enter' && activeIndex >= 0 && activeIndex < suggestions.length) {
      event.preventDefault();
      handleSelectSuggestion(suggestions[activeIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setIsSuggestionsOpen(false);
      setActiveIndex(-1);
    }
  };

  const activeDescendantId =
    showDropdown && activeIndex >= 0 && activeIndex < suggestions.length
      ? `catalog-suggestion-${suggestions[activeIndex].id}`
      : undefined;

  return (
    <section id="equipment" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-display font-semibold text-accent-600 mb-2">
              Diagnostic Equipment Portfolio
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-brand-900"
              style={{ textWrap: 'balance' }}
            >
              Collaborated diagnostic analyzers ready for clinical deployment
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Filter by department or manufacturing partner, or search by brand, model,
              or test panel to review technical specifications.
            </p>
          </div>

          <div className="text-sm text-slate-600 font-mono tabular-nums whitespace-nowrap shrink-0">
            Showing {items.length} of {totalCount} products
          </div>
        </motion.div>

        {/* Partner Brand Filter + Search & Stock Row */}
        <div className="mt-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="text-xs font-display font-medium text-slate-500 mr-1">
              Partner Brand:
            </span>
            <div
              role="group"
              aria-label="Filter equipment by partner brand"
              className="flex flex-wrap items-center gap-2"
            >
              {[
                { id: 'All' as const, label: 'All Partners' },
                ...PARTNER_BRANDS.map((partner) => ({
                  id: partner.id,
                  label: partner.shortName,
                })),
              ].map((option) => {
                const isSelected = filters.partner === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPartner(option.id)}
                    aria-pressed={isSelected}
                    className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-display font-medium rounded-full border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 ${
                      isSelected
                        ? 'border-brand-900 text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-brand-800/40 hover:text-brand-900'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="catalog-partner-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-brand-900"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search with real-time autocomplete & Stock filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div ref={comboboxRef} className="relative flex-1 sm:w-64">
              <label htmlFor="catalog-search" className="sr-only">
                Search diagnostic equipment by name, model, or test
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="catalog-search"
                type="text"
                role="combobox"
                autoComplete="off"
                aria-autocomplete="list"
                aria-expanded={showDropdown}
                aria-controls="catalog-search-suggestions"
                aria-activedescendant={activeDescendantId}
                value={filters.query}
                onFocus={() => {
                  if (filters.query.trim().length > 0) {
                    setIsSuggestionsOpen(true);
                  }
                }}
                onChange={(event) => {
                  const nextQuery = event.target.value;
                  onFilterChange({ ...filters, query: nextQuery });
                  setIsSuggestionsOpen(nextQuery.trim().length > 0);
                  setActiveIndex(-1);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search KOFA, Goldsite, reagent, vials..."
                className="w-full pl-10 pr-9 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:border-brand-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/20 transition-colors"
              />

              {filters.query.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange({ ...filters, query: '' });
                    setIsSuggestionsOpen(false);
                    setActiveIndex(-1);
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear equipment search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-6 h-6 rounded text-slate-400 hover:text-brand-900 hover:bg-brand-50 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}

              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    id="catalog-search-suggestions"
                    role="listbox"
                    aria-label="Equipment name suggestions"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -4, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.99 }}
                    transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 sm:min-w-[300px] top-full mt-1.5 z-30 bg-white border border-slate-200 rounded-xl shadow-lg divide-y divide-slate-100 overflow-hidden"
                  >
                    {suggestions.map((suggestion, index) => {
                      const isActive = index === activeIndex;
                      const nameParts = getHighlightParts(suggestion.name, filters.query);

                      return (
                        <button
                          key={suggestion.id}
                          id={`catalog-suggestion-${suggestion.id}`}
                          role="option"
                          type="button"
                          aria-selected={isActive}
                          onMouseDown={(event) => {
                            event.preventDefault();
                            handleSelectSuggestion(suggestion);
                          }}
                          onMouseEnter={() => setActiveIndex(index)}
                          className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer block ${
                            isActive
                              ? 'bg-brand-50 text-brand-900'
                              : 'bg-white text-slate-800 hover:bg-slate-50'
                          }`}
                        >
                          <span className="block text-sm text-slate-800 leading-snug">
                            {nameParts.map((part, partIndex) =>
                              part.match ? (
                                <mark
                                  key={partIndex}
                                  className="bg-transparent font-semibold text-brand-900"
                                >
                                  {part.text}
                                </mark>
                              ) : (
                                <span key={partIndex}>{part.text}</span>
                              ),
                            )}
                          </span>
                          <span className="mt-0.5 block text-xs text-slate-500">
                            <span className="font-medium text-brand-800">
                              {suggestion.manufacturerName}
                            </span>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono text-slate-600">
                              {suggestion.model}
                            </span>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span>{suggestion.category}</span>
                          </span>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() =>
                onFilterChange({ ...filters, onlyInStock: !filters.onlyInStock })
              }
              aria-pressed={filters.onlyInStock}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-display font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 ${
                filters.onlyInStock
                  ? 'bg-brand-50 border-brand-800 text-brand-900'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-brand-50/50'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>In Stock — Kathmandu</span>
            </button>
          </div>
        </div>

        {/* Category Filter Bar + Horizontal Carousel Controls */}
        <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter equipment by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit max-w-full"
          >
            {[
              { id: 'All' as const, label: 'All Products' },
              ...EQUIPMENT_CATEGORIES.map((category) => ({
                id: category,
                label: category,
              })),
            ].map((option) => {
              const isSelected = filters.category === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setCategory(option.id)}
                  aria-pressed={isSelected}
                  className={`relative px-2.5 sm:px-3 py-2 text-[13px] font-display font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 ${
                    isSelected
                      ? 'text-brand-900 font-semibold'
                      : 'text-slate-600 hover:text-brand-900'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="catalog-category-active"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>

          {machineSections.length > 0 && (
            <p className="text-xs font-mono text-slate-500 whitespace-nowrap shrink-0">
              {machineSections.length} catalog{' '}
              {machineSections.length === 1 ? 'section' : 'sections'}
            </p>
          )}
        </div>

        {/* Machine-Wise Horizontal Sections or Empty State */}
        {items.length === 0 ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-10 border border-slate-200 rounded-2xl bg-slate-50 p-12 text-center"
          >
            <h3 className="font-display text-lg font-semibold text-slate-900">
              No diagnostic systems match your current filters
            </h3>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              Try clearing your search term or viewing all equipment categories, including
              special-order instrumentation.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 px-6 py-2.5 text-sm font-display font-medium text-white bg-brand-900 rounded-full hover:bg-brand-800 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <div data-testid="equipment-grid" className="mt-8 space-y-10">
            {machineSections.map((group) => (
              <EquipmentCategoryRow
                key={group.category}
                group={group}
                onSelectEquipment={onSelectEquipment}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
