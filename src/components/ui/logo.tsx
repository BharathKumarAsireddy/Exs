export function Logo({
  theme = "onLight",
  className,
}: {
  theme?: "onLight" | "onDark";
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-2 ${className ?? ""}`}>
      <span className="font-display text-[28px] font-extrabold leading-none tracking-tight text-brand-500">
        EX<span className="text-brand-400">$</span>
      </span>
      <span
        className={`font-display leading-[1.2] ${
          theme === "onDark" ? "text-white" : "text-navy-950"
        }`}
      >
        <span className="block text-[13px] font-bold">Finance</span>
        <span className="block text-[13px] font-bold">Solutions</span>
      </span>
    </span>
  );
}
