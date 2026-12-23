import { ALL_CALCULATORS, CATEGORIES_DATA, type CalculatorMeta } from './data/categories-meta';

const POPULAR_IDS = ['zakat-calculator', 'pta-mobile-tax-calculator', 'mdcat-aggregate-calculator', 'property-area-converter', 'income-tax-calculator', 'electricity-bill-calculator', 'bps-salary-calculator', 'pension-calculator', 'gpa-calculator', 'gold-price-calculator'];

export const POPULAR_TOOLS = POPULAR_IDS
  .map((id) => ALL_CALCULATORS.find((tool) => tool.id === id))
  .filter((tool): tool is CalculatorMeta => Boolean(tool));

const INDEX = ALL_CALCULATORS.map((tool) => ({
  tool,
  title: tool.title.toLowerCase(),
  tags: tool.tags.join(' ').toLowerCase(),
  rest: `${tool.description} ${CATEGORIES_DATA.find((c) => c.id === tool.category)?.name ?? ''}`.toLowerCase(),
}));

/** Every word must match somewhere. Title matches rank above keywords, then descriptions. */
export function searchTools(query: string, limit = 8): CalculatorMeta[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return POPULAR_TOOLS.slice(0, limit);
  return INDEX.map((entry) => {
    let score = 0;
    for (const word of words) {
      if (entry.title.includes(word)) score += 10;
      else if (entry.tags.includes(word)) score += 4;
      else if (entry.rest.includes(word)) score += 1;
      else return { tool: entry.tool, score: 0 };
    }
    return { tool: entry.tool, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.tool);
}
