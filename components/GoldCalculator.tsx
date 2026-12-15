"use client";

import type { GoldItem } from "@/types/zakat";
import { calculateGoldTotal } from "@/lib/zakatCalculator";
import { formatPKR } from "@/lib/validation";
import GoldItemRow from "./GoldItemRow";

interface GoldCalculatorProps {
  goldItems: GoldItem[];
  gold24kPerGram: number;
  onChange: (items: GoldItem[]) => void;
}

export default function GoldCalculator({
  goldItems,
  gold24kPerGram,
  onChange,
}: GoldCalculatorProps) {
  const totalGoldPKR = calculateGoldTotal(goldItems, gold24kPerGram);

  const handleUpdateItem = (id: string, patch: Partial<GoldItem>) => {
    onChange(
      goldItems.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleAddItem = () => {
    const newItem: GoldItem = {
      id: `gold-${Date.now()}`,
      label: `Gold Item ${goldItems.length + 1}`,
      karat: 22,
      weight: 0,
      unit: "tola",
      weightType: "approximate",
    };
    onChange([...goldItems, newItem]);
  };

  const handleRemoveItem = (id: string) => {
    if (goldItems.length <= 1) return;
    onChange(goldItems.filter((item) => item.id !== id));
  };

  return (
    <section
      aria-label="Gold You Own"
      className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4 sm:p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
            Step 3
          </span>
          <h2 className="text-xl font-bold text-[#1C1917] mt-0.5">
            Gold You Own
          </h2>
          <p className="text-sm text-[#78716C] mt-1">
            Do you know the exact weight of your gold? If not, don&apos;t worry.
            You can enter an approximate weight. Enter the weight of the gold
            only—do not include stones, beads, or pearls.
          </p>
        </div>

        <div className="sm:text-right shrink-0 bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3.5 py-2">
          <span className="block text-xs text-[#78716C]">Combined Gold Value</span>
          <span className="text-lg font-bold text-[#0F5132]">
            {formatPKR(totalGoldPKR)}
          </span>
        </div>
      </div>

      {/* Gold Items List */}
      <div className="space-y-4">
        {goldItems.map((item, idx) => (
          <GoldItemRow
            key={item.id}
            item={item}
            index={idx}
            canRemove={goldItems.length > 1}
            gold24kPerGram={gold24kPerGram}
            onUpdate={handleUpdateItem}
            onRemove={handleRemoveItem}
          />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={handleAddItem}
          className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#0F5132] text-[#0F5132] text-sm font-semibold hover:bg-[#0F5132]/5 transition-colors cursor-pointer"
        >
          + Add Another Gold Item (Different Purity or Jewelry Piece)
        </button>
      </div>

      {/* Hanafi Gold Ownership Explanation */}
      <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E6E1D6] text-xs text-[#78716C] leading-relaxed space-y-1">
        <p>
          <strong className="text-[#1C1917]">Hanafi Default Rule:</strong>{" "}
          Personal gold jewelry (including bangles, necklaces, and rings worn
          regularly) is zakatable under the Hanafi school. Other recognized
          schools (such as Shafi&apos;i, Maliki, and Hanbali) have differing
          opinions regarding personal-use jewelry worn regularly.
        </p>
        <p>
          Gold is valued using its actual purity:{" "}
          <code className="text-[#1C1917]">
            Weight (g) × 24K Rate/g × (Karat / 24)
          </code>
          . If you entered approximate weights, we recommend verifying the net
          gold weight with a trusted jeweler when convenient.
        </p>
      </div>
    </section>
  );
}
