export function YunoLogo({ size = "md" }: { size?: "sm" | "md" }) {
  const boxSize =
    size === "sm"
      ? "h-[18px] w-[18px] rounded-[5px]"
      : "h-[34px] w-[34px] rounded-[10px]";

  const innerRadius = size === "sm" ? "rounded-[3.5px]" : "rounded-[8px]";
  const markSize = size === "sm" ? "h-3 w-3" : "h-[22px] w-[22px]";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-white/40 bg-gradient-to-b from-[#ffa964] to-[#e85d1a] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)] ${boxSize}`}
    >
      <span
        className={`pointer-events-none absolute inset-[2px] border border-white/25 ${innerRadius}`}
      />
      <img
        src="/yuno-mark.png"
        alt="Yuno icons"
        className={`relative z-10 object-contain ${markSize}`}
      />
    </span>
  );
}
