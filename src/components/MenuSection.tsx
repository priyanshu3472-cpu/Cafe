import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Pencil, RotateCcw, Search, UtensilsCrossed } from 'lucide-react';
import {
  BUSINESS_INFO,
  INITIAL_MENU_ITEMS,
  MENU_CATEGORIES,
  MenuCategory,
  MenuItem,
} from '../data/cafeData';
import {
  DietaryFilter,
  applyPriceOverrides,
  filterMenuItems,
  formatRupeePrice,
} from '../utils/menu';

const STORAGE_KEY = 'cafe_hideout_price_overrides_v1';

function DietaryMark({ type }: { type: MenuItem['dietary'] }) {
  const isVeg = type === 'veg';
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A4B40]">
      <span
        aria-hidden="true"
        className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border ${
          isVeg ? 'border-[#2E7D32]' : 'border-[#A62828]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${isVeg ? 'bg-[#2E7D32]' : 'bg-[#A62828]'}`}
        />
      </span>
      <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>
    </span>
  );
}

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Popular Picks');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');
  const [editMode, setEditMode] = useState(false);
  const [priceOverrides, setPriceOverrides] = useState<Record<string, number | null>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, number | null>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(priceOverrides));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [priceOverrides]);

  const menuWithPrices = useMemo(
    () => applyPriceOverrides(INITIAL_MENU_ITEMS, priceOverrides),
    [priceOverrides]
  );

  const visibleItems = useMemo(
    () => filterMenuItems(menuWithPrices, selectedCategory, searchQuery, dietaryFilter),
    [menuWithPrices, selectedCategory, searchQuery, dietaryFilter]
  );

  const hasCustomPrices = Object.keys(priceOverrides).length > 0;

  function handlePriceChange(id: string, rawValue: string) {
    const trimmed = rawValue.trim();
    if (trimmed === '') {
      setPriceOverrides((prev) => ({ ...prev, [id]: null }));
      return;
    }
    const parsed = Number(trimmed);
    if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 99999) {
      setPriceOverrides((prev) => ({ ...prev, [id]: Math.round(parsed) }));
    }
  }

  function handleResetPrices() {
    setPriceOverrides({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  return (
    <section id="menu" className="bg-[#F4EFE6] py-20 lg:py-28 border-b border-[#E0D5C5]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A37737]">
              Curated Kitchen &amp; Coffee Bar
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#1D1612]"
              style={{ textWrap: 'balance' }}
            >
              Explore Our Menu
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5A4B40]">
              Listed prices are indicative from an online menu listing for Cafe Hideout, Boring
              Road. For the full live menu and delivery, visit our online ordering portal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setEditMode((prev) => !prev)}
              aria-pressed={editMode}
              className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                editMode
                  ? 'border-[#1D1612] bg-[#1D1612] text-[#FBF8F3]'
                  : 'border-[#CBBBA4] bg-[#FBF8F3] text-[#3D2F27] hover:border-[#1D1612]'
              }`}
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{editMode ? 'Done Editing Prices' : 'Edit Indicative Prices'}</span>
            </button>

            {hasCustomPrices && (
              <button
                type="button"
                onClick={handleResetPrices}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#CBBBA4] bg-[#FBF8F3] px-3.5 py-2.5 text-sm font-medium text-[#5A4B40] whitespace-nowrap shrink-0 hover:text-[#1D1612]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}

            <a
              href={BUSINESS_INFO.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#1D1612] px-5 py-2.5 text-sm font-semibold text-[#FBF8F3] whitespace-nowrap shrink-0 transition-colors hover:bg-[#3D2F27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1612]"
            >
              <span>Order Online</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#D6B074]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Search & Dietary Controls */}
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#756559]"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search paneer, coffee, brownie..."
              className="w-full rounded-sm border border-[#D4C7B4] bg-[#FBF8F3] py-2.5 pl-10 pr-4 text-sm text-[#1D1612] placeholder:text-[#8B7A6B] focus:border-[#A37737] focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by dietary preference"
            className="inline-flex items-center gap-1 rounded-sm border border-[#D4C7B4] bg-[#FBF8F3] p-1 self-start"
          >
            {(['all', 'veg', 'non-veg'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setDietaryFilter(option)}
                className={`rounded-[2px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  dietaryFilter === option
                    ? 'bg-[#1D1612] text-[#FBF8F3]'
                    : 'text-[#5A4B40] hover:text-[#1D1612]'
                }`}
              >
                {option === 'all' ? 'All Items' : option === 'veg' ? 'Veg Only' : 'Non-Veg'}
              </button>
            ))}
          </div>
        </div>

        {/* 9 Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category && searchQuery.trim() === '';
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setSearchQuery('');
                }}
                className={`rounded-sm border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-[#1D1612] bg-[#1D1612] text-[#FBF8F3]'
                    : 'border-[#D4C7B4] bg-[#FBF8F3] text-[#4A3D34] hover:border-[#A37737] hover:text-[#1D1612]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {searchQuery.trim().length > 0 && (
          <p className="mt-4 text-xs font-medium text-[#756559]">
            Showing matches across all categories for &ldquo;{searchQuery.trim()}&rdquo;
          </p>
        )}

        {/* Menu Grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-sm border border-[#D4C7B4] bg-[#FBF8F3] px-6 py-12 text-center">
            <p className="font-display text-xl font-medium text-[#1D1612]">
              No dishes match your current filter.
            </p>
            <p className="mt-2 text-sm text-[#5A4B40]">
              Try clearing your search or switching back to all dietary options.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
                setSelectedCategory('Popular Picks');
              }}
              className="mt-5 rounded-sm bg-[#1D1612] px-5 py-2.5 text-sm font-semibold text-[#FBF8F3] hover:bg-[#3D2F27]"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-sm border border-[#DDD1BF] bg-[#FBF8F3] transition-transform duration-200 hover:-translate-y-0.5"
              >
                {item.image ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2B211B]">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col justify-between bg-gradient-to-br from-[#2B211B] to-[#14100E] p-6 text-[#E8DFD1]">
                    <div className="flex items-center justify-between text-xs text-[#D6B074]">
                      <span>{item.category}</span>
                      <UtensilsCrossed className="h-4 w-4 opacity-75" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-2xl font-medium text-[#FBF8F3]">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-[#E8DFD1]/70">Cafe Hideout · Boring Road</p>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#756559]">
                      <span>{item.category}</span>
                      <DietaryMark type={item.dietary} />
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl font-semibold text-[#1D1612]">
                        {item.name}
                      </h3>

                      {editMode ? (
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="text-sm font-semibold text-[#5A4B40]">₹</span>
                          <input
                            type="number"
                            min={0}
                            max={99999}
                            aria-label={`Edit price for ${item.name}`}
                            value={item.price ?? ''}
                            placeholder="—"
                            onChange={(e) => handlePriceChange(item.id, e.target.value)}
                            className="w-20 rounded-sm border border-[#A37737] bg-white px-2 py-1 text-right text-sm font-semibold text-[#1D1612] tabular-nums focus:outline-none"
                          />
                        </div>
                      ) : item.price !== null ? (
                        <span className="font-semibold text-base text-[#1D1612] tabular-nums shrink-0">
                          {formatRupeePrice(item.price)}
                        </span>
                      ) : (
                        <a
                          href={BUSINESS_INFO.orderOnlineUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#A37737] underline underline-offset-4 hover:text-[#1D1612] whitespace-nowrap shrink-0"
                        >
                          See live menu
                        </a>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A4B40]">
                      {item.description}
                    </p>
                  </div>

                  {item.price !== null && (
                    <div className="mt-4 border-t border-[#EAE0D2] pt-3 flex items-center justify-between gap-2 text-xs text-[#756559]">
                      <span>
                        {item.isIndicativePrice ? 'Indicative menu price' : 'Custom demo price'}
                      </span>
                      {item.image && (
                        <span>
                          {item.imageIsReal ? 'Venue photo' : 'Serving suggestion'}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
