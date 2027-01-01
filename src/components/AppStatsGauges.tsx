import React from 'react';
import { Download, Eye } from 'lucide-react';
import { DisplayAppTotals, toOdometerDigits } from '../utils/appStatsMath';

interface CompactOdometerRectProps {
  id: string;
  label: string;
  value: number;
  accent: 'amber' | 'emerald';
  icon: 'downloads' | 'visits';
}

function CompactOdometerRect({ id, label, value, accent, icon }: CompactOdometerRectProps) {
  const digits = toOdometerDigits(value, 6);
  const isAmber = accent === 'amber';
  const IconComp = icon === 'downloads' ? Download : Eye;

  return (
    <div
      data-testid={`odometer-gauge-${id}`}
      role="group"
      aria-label={`${label}: ${value.toLocaleString('en-US')}`}
      title={`${label}: ${value.toLocaleString('en-US')}`}
      className={`h-[34px] px-2 rounded-lg border inline-flex items-center gap-1.5 shrink-0 select-none bg-[#04120e] shadow-[inset_0_1px_4px_rgba(0,0,0,0.85)] ${
        isAmber ? 'border-amber-500/45' : 'border-emerald-400/45'
      }`}
    >
      <span
        className={`inline-flex items-center gap-1 text-[11px] font-bold leading-none whitespace-nowrap ${
          isAmber ? 'text-amber-300' : 'text-emerald-300'
        }`}
      >
        <IconComp className="w-3.5 h-3.5 shrink-0" />
        <span>{label}</span>
      </span>

      {/* Compact rectangular car-odometer drum digits (always LTR numeric order) */}
      <span
        dir="ltr"
        data-testid={`odometer-value-${id}`}
        className="inline-flex items-center gap-[1px] p-[2px] rounded bg-zinc-950 border border-white/15"
      >
        {digits.map((digit, index) => {
          const isUnitsDrum = index === digits.length - 1;
          return (
            <span
              key={index}
              className={`font-odometer w-[12px] h-[19px] rounded-[2px] flex items-center justify-center text-[11px] font-bold leading-none relative overflow-hidden ${
                isUnitsDrum
                  ? isAmber
                    ? 'bg-gradient-to-b from-amber-950 via-amber-900 to-amber-950 text-amber-200 border border-amber-400/35'
                    : 'bg-gradient-to-b from-emerald-950 via-emerald-800 to-emerald-950 text-emerald-100 border border-emerald-300/35'
                  : 'bg-gradient-to-b from-black via-zinc-900 to-black text-amber-50 border border-white/10'
              }`}
            >
              <span className="absolute inset-x-0 top-1/2 h-px bg-white/10 pointer-events-none" />
              <span className="relative z-10">{digit}</span>
            </span>
          );
        })}
      </span>
    </div>
  );
}

interface AppStatsGaugesProps {
  totals: DisplayAppTotals;
  isArabic: boolean;
}

export default function AppStatsGauges({ totals, isArabic }: AppStatsGaugesProps) {
  return (
    <div
      data-testid="app-stats-gauges"
      className="flex items-center justify-center gap-1.5 shrink-0"
      aria-label={isArabic ? 'عدادات التحميلات والزيارات' : 'Downloads and Visits Counters'}
    >
      <CompactOdometerRect
        id="downloads"
        label={isArabic ? 'التحميلات' : 'Downloads'}
        value={totals.downloads}
        accent="amber"
        icon="downloads"
      />
      <CompactOdometerRect
        id="visits"
        label={isArabic ? 'الزيارات' : 'Visits'}
        value={totals.visits}
        accent="emerald"
        icon="visits"
      />
    </div>
  );
}
