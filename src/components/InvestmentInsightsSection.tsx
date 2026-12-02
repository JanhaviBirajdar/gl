import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Compass,
  Info,
  Layers,
  MapPin,
  TrainFront,
} from 'lucide-react';
import {
  PLOT_SIZE_BENCHMARKS,
  PUNE_INSIGHTS,
  type LocalityInsight,
} from '../data/insights';
import type { PuneLocality } from '../data/properties';
import { Reveal } from './Reveal';

const SQFT_PER_GUNTHA = 1089;
const SQFT_PER_ACRE = 43560;

interface InvestmentInsightsSectionProps {
  onExploreLocality: (locality: PuneLocality) => void;
}

function formatIndianCurrency(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '₹0';
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} Lakhs`;
  }
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export const InvestmentInsightsSection: React.FC<
  InvestmentInsightsSectionProps
> = ({ onExploreLocality }) => {
  const [selectedLocality, setSelectedLocality] = useState<LocalityInsight>(
    PUNE_INSIGHTS[0]
  );

  // Calculator state
  const [areaUnit, setAreaUnit] = useState<'sqft' | 'guntha' | 'acre'>('sqft');
  const [areaInput, setAreaInput] = useState<string>('2400');
  const [rateMode, setRateMode] = useState<'perSqFt' | 'perGuntha'>('perSqFt');
  const [rateInput, setRateInput] = useState<string>('3000');

  const calc = useMemo(() => {
    const rawArea = Math.max(0, parseFloat(areaInput) || 0);
    const rawRate = Math.max(0, parseFloat(rateInput) || 0);

    const areaSqFt =
      areaUnit === 'sqft'
        ? rawArea
        : areaUnit === 'guntha'
          ? rawArea * SQFT_PER_GUNTHA
          : rawArea * SQFT_PER_ACRE;

    const areaGuntha = areaSqFt / SQFT_PER_GUNTHA;
    const areaAcres = areaSqFt / SQFT_PER_ACRE;
    const areaSqMeters = areaSqFt * 0.092903;

    const pricePerSqFt =
      rateMode === 'perSqFt' ? rawRate : rawRate / SQFT_PER_GUNTHA;
    const pricePerGuntha =
      rateMode === 'perGuntha' ? rawRate : rawRate * SQFT_PER_GUNTHA;

    const totalCost = areaSqFt * pricePerSqFt;

    return {
      areaSqFt,
      areaGuntha,
      areaAcres,
      areaSqMeters,
      pricePerSqFt,
      pricePerGuntha,
      totalCost,
    };
  }, [areaUnit, areaInput, rateMode, rateInput]);

  const maxBenchmarkRate = useMemo(
    () => Math.max(...PUNE_INSIGHTS.map((i) => i.demoPricePerSqFtNumeric)),
    []
  );

  const applyLocalityPreset = (insight: LocalityInsight) => {
    setSelectedLocality(insight);
    if (rateMode === 'perSqFt') {
      setRateInput(String(insight.demoPricePerSqFtNumeric));
    } else {
      setRateInput(String(insight.demoPricePerGunthaNumeric));
    }
  };

  return (
    <section
      id="insights"
      className="relative overflow-hidden bg-[#10291F] py-20 text-[#FAF5EA] sm:py-24"
    >
      {/* Subtle Architectural Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E8C982 1px, transparent 1px), linear-gradient(to bottom, #E8C982 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#E8C982]">
                Pune Land Intelligence
              </span>
              <h2 className="font-serif-luxury mt-2 text-3xl font-semibold text-[#FFFDF7] sm:text-5xl">
                Pune Land{' '}
                <span className="text-gold-gradient italic">
                  Investment Insights
                </span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF5EA]/80 sm:text-base">
                Compare Pune corridors, evaluate Guntha and square-foot rates, and
                explore surrounding infrastructure with transparent planning tools.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[#C89B3C]/35 bg-[#10110F]/50 px-4 py-3 text-xs text-[#E8C982]/90 lg:max-w-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
              <span>
                <strong>Illustrative Demo Values:</strong> Reference prices below are
                editable demo benchmarks for planning only — not guaranteed market
                appreciation or formal valuations.
              </span>
            </div>
          </div>
        </Reveal>

        {/* Row 1: Interactive Pune Location Map + Selected Locality Overview & Infrastructure */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Pune Corridor Map */}
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-[#C89B3C]/35 bg-[#10110F]/65 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C89B3C]/20 pb-4">
                <div>
                  <h3 className="font-serif-luxury text-2xl font-semibold text-[#E8C982]">
                    Interactive Pune Corridor Map
                  </h3>
                  <p className="text-xs text-[#FAF5EA]/70">
                    Select any Pune corridor pin to inspect infrastructure &amp; demo
                    reference pricing.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/40 bg-[#10291F] px-3 py-1 text-[11px] font-medium text-[#E8C982]">
                  <Compass className="h-3.5 w-3.5 text-[#C89B3C]" />
                  Pune Metropolitan Region
                </span>
              </div>

              {/* Stylized Interactive SVG Map */}
              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#C89B3C]/25 bg-gradient-to-br from-[#0D2119] via-[#10291F] to-[#0B1913]">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  aria-label="Interactive stylized map of Pune land corridors"
                >
                  {/* Concentric Ring Road conceptual arc */}
                  <ellipse
                    cx="48"
                    cy="50"
                    rx="38"
                    ry="34"
                    fill="none"
                    stroke="#C89B3C"
                    strokeOpacity="0.25"
                    strokeWidth="0.45"
                    strokeDasharray="1.5 1.5"
                  />
                  {/* Urban Core Circle */}
                  <circle
                    cx="48"
                    cy="50"
                    r="11"
                    fill="#C89B3C"
                    fillOpacity="0.08"
                    stroke="#E8C982"
                    strokeOpacity="0.3"
                    strokeWidth="0.35"
                  />
                  {/* East-West & North-South Arterial Lines */}
                  <path
                    d="M 10 46 Q 48 50 92 28"
                    fill="none"
                    stroke="#E8C982"
                    strokeOpacity="0.22"
                    strokeWidth="0.4"
                  />
                  <path
                    d="M 24 20 Q 48 50 80 82"
                    fill="none"
                    stroke="#E8C982"
                    strokeOpacity="0.22"
                    strokeWidth="0.4"
                  />
                  {/* Mula-Mutha Stylized Contour */}
                  <path
                    d="M 8 64 Q 32 54 49 51 T 92 46"
                    fill="none"
                    stroke="#5DA990"
                    strokeOpacity="0.28"
                    strokeWidth="0.7"
                  />
                </svg>

                {/* Central Pune Label */}
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-center"
                  style={{ left: '48%', top: '50%' }}
                >
                  <div className="mx-auto h-2 w-2 rounded-full bg-[#E8C982]/70" />
                  <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF5EA]/65">
                    Pune Core
                  </span>
                </div>

                {/* Clickable Corridor Pins */}
                {PUNE_INSIGHTS.map((item) => {
                  const isActive = selectedLocality.locality === item.locality;
                  return (
                    <button
                      key={item.locality}
                      type="button"
                      onClick={() => applyLocalityPreset(item)}
                      style={{
                        left: `${item.mapCoords.x}%`,
                        top: `${item.mapCoords.y}%`,
                      }}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none ${
                        isActive ? 'z-20' : 'z-10'
                      }`}
                    >
                      <span
                        className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all duration-300 ${
                          isActive
                            ? 'scale-105 border-[#FFFDF7] bg-[#C89B3C] text-[#10110F] shadow-[0_0_24px_rgba(232,201,130,0.65)]'
                            : 'border-[#C89B3C]/60 bg-[#10110F]/88 text-[#E8C982] hover:border-[#E8C982] hover:bg-[#10291F]'
                        }`}
                      >
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="whitespace-nowrap">{item.locality}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#FAF5EA]/65">
                <span>
                  Schematic corridor orientation (not to geographical survey scale).
                </span>
                <span>Click any pin to sync calculator rate &amp; details</span>
              </div>
            </div>
          </Reveal>

          {/* Selected Locality Breakdown + Infrastructure */}
          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#C89B3C]/35 bg-[#FFFDF7] p-6 text-[#10110F] shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#10291F] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C982]">
                    {selectedLocality.zone}
                  </span>
                  <span className="text-[11px] font-semibold text-[#C89B3C]">
                    Demo Reference
                  </span>
                </div>

                <h3 className="font-serif-luxury mt-3 text-3xl font-semibold text-[#10291F]">
                  {selectedLocality.locality}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#10110F]/75">
                  {selectedLocality.summary}
                </p>

                {/* Price Reference Box */}
                <div className="mt-5 rounded-xl border border-[#C89B3C]/30 bg-[#FAF5EA] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#10291F]/75">
                      Indicative Demo Range
                    </span>
                    <span className="font-bold text-[#10291F]">
                      {selectedLocality.demoPriceRangePerSqFt}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-[#C89B3C]/20 pt-2 text-xs">
                    <span className="font-medium text-[#10291F]/75">
                      Typical Plot Focus
                    </span>
                    <span className="font-semibold text-[#10291F]">
                      {selectedLocality.primaryUse}
                    </span>
                  </div>
                </div>

                {/* Nearby Infrastructure */}
                <div className="mt-5">
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#10291F]">
                    <TrainFront className="h-4 w-4 text-[#C89B3C]" />
                    Nearby Infrastructure &amp; Connectivity
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedLocality.infrastructure.map((infra) => (
                      <li
                        key={infra}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#10110F]/80"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C89B3C]" />
                        <span>{infra}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onExploreLocality(selectedLocality.locality)}
                className="btn-gold-shimmer mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
              >
                Explore {selectedLocality.locality} Plots
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Price Comparison Bar Chart + Interactive Sq.Ft / Guntha Calculator */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Property Price Comparison */}
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-[#C89B3C]/35 bg-[#10110F]/65 p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif-luxury text-2xl font-semibold text-[#E8C982]">
                  Corridor Price Comparison
                </h3>
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#FAF5EA]/60">
                  Demo / sq.ft
                </span>
              </div>
              <p className="mt-1 text-xs text-[#FAF5EA]/70">
                Illustrative per-sq.ft benchmarks across our Pune corridors. Click any
                row to load it into the calculator.
              </p>

              <div className="mt-6 space-y-4">
                {PUNE_INSIGHTS.map((item) => {
                  const pct = Math.max(
                    8,
                    Math.round(
                      (item.demoPricePerSqFtNumeric / maxBenchmarkRate) * 100
                    )
                  );
                  const active = selectedLocality.locality === item.locality;
                  return (
                    <button
                      key={item.locality}
                      type="button"
                      onClick={() => applyLocalityPreset(item)}
                      className={`w-full rounded-xl border p-3 text-left transition cursor-pointer ${
                        active
                          ? 'border-[#E8C982] bg-[#10291F]'
                          : 'border-[#C89B3C]/20 bg-[#10110F]/45 hover:border-[#C89B3C]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#FFFDF7]">
                          {item.locality}
                        </span>
                        <span className="font-mono font-semibold text-[#E8C982]">
                          ₹{item.demoPricePerSqFtNumeric.toLocaleString('en-IN')} /
                          sq.ft
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#FAF5EA]/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#C89B3C] to-[#E8C982] transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Interactive Sq.Ft & Guntha Calculator */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-[#C89B3C]/35 bg-[#FFFDF7] p-6 text-[#10110F] shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C89B3C]/20 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10291F] text-[#E8C982]">
                    <Calculator className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-semibold text-[#10291F]">
                      Sq.Ft &amp; Guntha Land Calculator
                    </h3>
                    <p className="text-xs text-[#10110F]/65">
                      Maharashtra standard: 1 Guntha = 1,089 sq.ft · 1 Acre = 40
                      Guntha
                    </p>
                  </div>
                </div>
              </div>

              {/* Inputs */}
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#C89B3C]/25 bg-[#FAF5EA] p-4">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="calc-area"
                      className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#10291F]/80"
                    >
                      Plot Area
                    </label>
                    <div className="flex rounded-lg border border-[#C89B3C]/30 bg-[#FFFDF7] p-0.5 text-[11px] font-semibold">
                      {(['sqft', 'guntha', 'acre'] as const).map((unit) => (
                        <button
                          key={unit}
                          type="button"
                          onClick={() => setAreaUnit(unit)}
                          className={`rounded-md px-2 py-0.5 capitalize transition cursor-pointer ${
                            areaUnit === unit
                              ? 'bg-[#10291F] text-[#E8C982]'
                              : 'text-[#10291F]/70 hover:text-[#10291F]'
                          }`}
                        >
                          {unit === 'sqft' ? 'Sq.Ft' : unit}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    id="calc-area"
                    type="number"
                    min="0"
                    step="any"
                    value={areaInput}
                    onChange={(e) => setAreaInput(e.target.value)}
                    className="mt-3 w-full rounded-lg border border-[#C89B3C]/35 bg-[#FFFDF7] px-3.5 py-2.5 text-base font-bold text-[#10110F] focus:border-[#C89B3C] focus:outline-none"
                  />
                </div>

                <div className="rounded-xl border border-[#C89B3C]/25 bg-[#FAF5EA] p-4">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="calc-rate"
                      className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#10291F]/80"
                    >
                      Land Rate (₹)
                    </label>
                    <div className="flex rounded-lg border border-[#C89B3C]/30 bg-[#FFFDF7] p-0.5 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => {
                          setRateMode('perSqFt');
                          setRateInput(String(Math.round(calc.pricePerSqFt)));
                        }}
                        className={`rounded-md px-2 py-0.5 transition cursor-pointer ${
                          rateMode === 'perSqFt'
                            ? 'bg-[#10291F] text-[#E8C982]'
                            : 'text-[#10291F]/70 hover:text-[#10291F]'
                        }`}
                      >
                        / Sq.Ft
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRateMode('perGuntha');
                          setRateInput(String(Math.round(calc.pricePerGuntha)));
                        }}
                        className={`rounded-md px-2 py-0.5 transition cursor-pointer ${
                          rateMode === 'perGuntha'
                            ? 'bg-[#10291F] text-[#E8C982]'
                            : 'text-[#10291F]/70 hover:text-[#10291F]'
                        }`}
                      >
                        / Guntha
                      </button>
                    </div>
                  </div>
                  <input
                    id="calc-rate"
                    type="number"
                    min="0"
                    step="any"
                    value={rateInput}
                    onChange={(e) => setRateInput(e.target.value)}
                    className="mt-3 w-full rounded-lg border border-[#C89B3C]/35 bg-[#FFFDF7] px-3.5 py-2.5 text-base font-bold text-[#10110F] focus:border-[#C89B3C] focus:outline-none"
                  />
                </div>
              </div>

              {/* Output Summary */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl bg-[#10291F] p-3.5 text-[#FFFDF7]">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E8C982]">
                    Estimated Total
                  </span>
                  <span className="mt-1 block font-serif-luxury text-xl font-bold text-[#FFFDF7]">
                    {formatIndianCurrency(calc.totalCost)}
                  </span>
                </div>

                <div className="rounded-xl border border-[#C89B3C]/25 bg-[#FAF5EA] p-3.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#10291F]/70">
                    Price / Sq.Ft
                  </span>
                  <span className="mt-1 block text-sm font-bold text-[#10110F]">
                    ₹{Math.round(calc.pricePerSqFt).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="rounded-xl border border-[#C89B3C]/25 bg-[#FAF5EA] p-3.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#10291F]/70">
                    Price / Guntha
                  </span>
                  <span className="mt-1 block text-sm font-bold text-[#10110F]">
                    {formatIndianCurrency(calc.pricePerGuntha)}
                  </span>
                </div>

                <div className="rounded-xl border border-[#C89B3C]/25 bg-[#FAF5EA] p-3.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#10291F]/70">
                    Conversions
                  </span>
                  <span className="mt-1 block text-xs font-bold text-[#10110F]">
                    {calc.areaGuntha.toFixed(2)} Guntha
                  </span>
                  <span className="block text-[11px] text-[#10110F]/70">
                    {calc.areaAcres.toFixed(3)} Acre ·{' '}
                    {Math.round(calc.areaSqMeters).toLocaleString('en-IN')} sq.m
                  </span>
                </div>
              </div>

              {/* Plot Size Comparison Strip */}
              <div className="mt-6 border-t border-[#C89B3C]/20 pt-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#10291F]">
                  <Layers className="h-4 w-4 text-[#C89B3C]" />
                  Quick Plot Size Comparison (Click to Apply)
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {PLOT_SIZE_BENCHMARKS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setAreaUnit('sqft');
                        setAreaInput(String(preset.sqFt));
                      }}
                      className="rounded-lg border border-[#C89B3C]/25 bg-[#FAF5EA]/70 px-3 py-2 text-left transition hover:border-[#C89B3C] hover:bg-[#FAF5EA] cursor-pointer"
                    >
                      <div className="text-[11px] font-bold text-[#10291F]">
                        {preset.label}
                      </div>
                      <div className="text-[11px] text-[#10110F]/70">
                        {preset.sqFt.toLocaleString('en-IN')} sq.ft (
                        {preset.guntha} Guntha)
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
