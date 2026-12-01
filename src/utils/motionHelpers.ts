export interface ParsedMetric {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
}

/**
 * Parses a display KPI value string such as "140+", "4 hr", "99.4%", or "7"
 * into numeric interpolation components so counters animate cleanly without
 * losing units or decimal precision.
 */
export function parseMetricValue(raw: string): ParsedMetric {
  const match = raw.trim().match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { prefix: '', target: 0, decimals: 0, suffix: raw };
  }

  const [, prefix, numStr, suffix] = match;
  const dotIndex = numStr.indexOf('.');
  const decimals = dotIndex >= 0 ? numStr.length - dotIndex - 1 : 0;

  return {
    prefix,
    target: Number(numStr),
    decimals,
    suffix,
  };
}

/**
 * Eases progress t in [0, 1] with a smooth cubic ease-out curve and formats
 * the interpolated KPI string.
 */
export function formatAnimatedMetric(raw: string, progress: number): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const parsed = parseMetricValue(raw);
  if (parsed.target === 0 && parsed.suffix === raw) {
    return raw;
  }

  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = parsed.target * eased;
  const formattedNumber =
    parsed.decimals > 0
      ? current.toFixed(parsed.decimals)
      : String(Math.round(current));

  return `${parsed.prefix}${formattedNumber}${parsed.suffix}`;
}

export interface SectionPosition {
  id: string;
  top: number;
}

/**
 * Resolves the currently active navigation section ID given the viewport
 * scroll offset plus a header/reading threshold offset.
 */
export function resolveActiveSection(
  sections: readonly SectionPosition[],
  scrollY: number,
  offset = 160,
): string {
  if (sections.length === 0) {
    return 'top';
  }

  const cursor = scrollY + offset;
  let activeId = sections[0].id;

  for (const section of sections) {
    if (section.top <= cursor) {
      activeId = section.id;
    }
  }

  return activeId;
}

/**
 * Computes the next cyclic showcase index safely for any positive item count.
 */
export function getNextShowcaseIndex(
  currentIndex: number,
  totalItems: number,
  step = 1,
): number {
  if (totalItems <= 0) {
    return 0;
  }
  return ((currentIndex + step) % totalItems + totalItems) % totalItems;
}
