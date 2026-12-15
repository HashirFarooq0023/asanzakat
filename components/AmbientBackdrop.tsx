"use client";

export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F7F3EB]"
    >
      {/* Warm ambient emerald & antique-gold radial washes */}
      <div className="ambient-orb-emerald absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#0F5132]/12 blur-3xl" />
      <div className="ambient-orb-gold absolute top-1/3 -right-28 h-[380px] w-[380px] rounded-full bg-[#B08D57]/16 blur-3xl" />
      <div className="ambient-orb-emerald absolute -bottom-36 left-1/4 h-[360px] w-[360px] rounded-full bg-[#0F5132]/10 blur-3xl" />

      {/* Full-viewport Islamic geometric lattice watermark */}
      <div className="islamic-lattice-bg absolute inset-0 opacity-90" />

      {/* Subtle top warm vignette */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#FAF8F5]/80 to-transparent" />
    </div>
  );
}
