import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import type { DiagnosticEquipment, VialColorMeta } from '../data/equipment';
import {
  filterVialsByColor,
  type MachineEquipmentGroup,
} from '../utils/catalogLogic';
import { ResilientImage } from './ResilientImage';

interface EquipmentCategoryRowProps {
  group: MachineEquipmentGroup;
  onSelectEquipment: (equipment: DiagnosticEquipment) => void;
}

export function EquipmentCategoryRow({
  group,
  onSelectEquipment,
}: EquipmentCategoryRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const [activeColorId, setActiveColorId] = useState<string>('all');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const colorOptions = useMemo<VialColorMeta[]>(() => {
    const seen = new Set<string>();
    const colors: VialColorMeta[] = [];
    for (const item of group.items) {
      if (item.vialColor && !seen.has(item.vialColor.id)) {
        seen.add(item.vialColor.id);
        colors.push(item.vialColor);
      }
    }
    return colors;
  }, [group.items]);

  const effectiveColorId =
    activeColorId === 'all' || colorOptions.some((c) => c.id === activeColorId)
      ? activeColorId
      : 'all';

  const visibleItems = useMemo(
    () => filterVialsByColor(group.items, effectiveColorId),
    [group.items, effectiveColorId],
  );

  const updateScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      setScrollProgress(0);
      return;
    }
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    setCanScrollLeft(rail.scrollLeft > 4);
    setCanScrollRight(maxScroll - rail.scrollLeft > 4);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, rail.scrollLeft / maxScroll)) : 1);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollTo({ left: 0, behavior: 'auto' });
    const frameId = requestAnimationFrame(updateScrollState);
    return () => cancelAnimationFrame(frameId);
  }, [visibleItems, updateScrollState]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    updateScrollState();
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [updateScrollState, visibleItems.length]);

  const scrollRailBy = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const stride = rail.clientWidth + 24;
    rail.scrollBy({
      left: direction * stride,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const isScrollable = canScrollLeft || canScrollRight;
  const slug = group.category.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <div
      data-testid={`machine-section-${slug}`}
      className="pt-8 first:pt-0 border-t border-slate-200/80 first:border-t-0"
    >
      {/* Section header with independent horizontal navigation controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-accent-600 tabular-nums">
              {group.indexLabel}
            </span>
            <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-brand-900">
              {group.title}
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
              ({visibleItems.length}{' '}
              {visibleItems.length === 1 ? group.unitSingular : group.unitPlural})
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600">{group.subtitle}</p>
        </div>

        {isScrollable && (
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => scrollRailBy(-1)}
              disabled={!canScrollLeft}
              aria-label={`Scroll ${group.title} left`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 bg-white text-brand-900 hover:bg-brand-900 hover:text-white hover:border-brand-900 disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-brand-900 disabled:hover:border-slate-200 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollRailBy(1)}
              disabled={!canScrollRight}
              aria-label={`Scroll ${group.title} right`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 bg-white text-brand-900 hover:bg-brand-900 hover:text-white hover:border-brand-900 disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-brand-900 disabled:hover:border-slate-200 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Color-wise cap selector bar for ISO 6710 blood collection vials */}
      {colorOptions.length > 1 && (
        <div
          role="group"
          aria-label="Filter vials by cap color"
          className="mb-5 flex flex-wrap items-center gap-2"
        >
          <span className="text-xs font-display font-medium text-slate-500 mr-1">
            Cap Color:
          </span>
          <button
            type="button"
            onClick={() => setActiveColorId('all')}
            aria-pressed={effectiveColorId === 'all'}
            className={`px-3 py-1.5 text-xs font-display font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 ${
              effectiveColorId === 'all'
                ? 'bg-brand-900 border-brand-900 text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:border-brand-800/40 hover:text-brand-900'
            }`}
          >
            All Colors ({group.items.length})
          </button>
          {colorOptions.map((color) => {
            const isSelected = effectiveColorId === color.id;
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => setActiveColorId(isSelected ? 'all' : color.id)}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-display font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 ${
                  isSelected
                    ? 'bg-brand-50 border-brand-900 text-brand-900 font-semibold'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-brand-800/40 hover:text-brand-900'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-black/10"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden="true"
                />
                <span>{color.shortLabel}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Horizontal snap-scrolling card rail */}
      <div
        ref={railRef}
        onScroll={updateScrollState}
        data-testid={`machine-rail-${slug}`}
        role="region"
        aria-label={`${group.title} horizontal list`}
        className="catalog-horizontal-rail flex flex-nowrap items-stretch gap-6 overflow-x-auto snap-x snap-mandatory pt-1 pb-4"
      >
        {visibleItems.map((equipment) => (
          <article
            key={equipment.id}
            className="group shrink-0 snap-start w-[85vw] sm:w-[360px] md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-brand-800/35 hover:shadow-[0_14px_32px_rgba(3,49,91,0.08)] transition-all duration-200"
          >
            {equipment.vialColor && (
              <div
                className="h-1.5 w-full shrink-0"
                style={{ backgroundColor: equipment.vialColor.hex }}
                aria-hidden="true"
              />
            )}
            <div
              className={`aspect-4/3 border-b border-slate-200 overflow-hidden ${
                equipment.imageFit === 'contain'
                  ? 'bg-white p-4 flex items-center justify-center'
                  : 'bg-brand-50'
              }`}
            >
              <ResilientImage
                src={equipment.image}
                alt={equipment.imageAlt}
                fallbackTitle={equipment.name}
                className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-105 ${
                  equipment.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                }`}
              />
            </div>

            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-baseline justify-between gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-medium text-brand-800 whitespace-nowrap">
                    {equipment.manufacturerName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-700 truncate">
                    {equipment.model}
                  </span>
                </div>
                <span className="text-slate-500 whitespace-nowrap shrink-0">
                  {equipment.availability === 'In Stock — Kathmandu'
                    ? 'In Stock'
                    : 'Lead: 2–3 Wks'}
                </span>
              </div>

              {equipment.vialColor && (
                <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-700">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-black/10"
                    style={{ backgroundColor: equipment.vialColor.hex }}
                    aria-hidden="true"
                  />
                  <span className="font-display font-semibold text-slate-800">
                    {equipment.vialColor.label}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-600 truncate">
                    {equipment.vialColor.additive}
                  </span>
                </div>
              )}

              <h4 className="mt-2 font-display text-lg font-semibold tracking-[-0.015em] text-brand-900 leading-snug">
                {equipment.name}
              </h4>

              <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                {equipment.summary}
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-baseline justify-between gap-4 text-xs">
                <span className="text-slate-500">{group.capacityLabel}</span>
                <span className="font-mono tabular-nums font-medium text-brand-900 text-right">
                  {equipment.throughputHighlight}
                </span>
              </div>

              <div className="mt-2 flex items-baseline justify-between gap-4 text-xs">
                <span className="text-slate-500">Compliance</span>
                <span className="text-slate-700 text-right">
                  {equipment.certifications.join(' · ')}
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => onSelectEquipment(equipment)}
                  aria-label={`View specifications for ${equipment.name}`}
                  className="w-full px-4 py-2.5 text-sm font-display font-medium text-brand-900 bg-white border border-brand-900/25 rounded-full hover:bg-brand-900 hover:text-white hover:border-brand-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
                >
                  View Specifications
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Subtle horizontal progress track when row overflows */}
      {isScrollable && (
        <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-900 rounded-full transition-all duration-150"
            style={{
              width: `${Math.max(15, Math.round(scrollProgress * 100))}%`,
            }}
          />
        </div>
      )}
    </div>
  );
}
