import Image from "next/image";
import { ICONS } from "@/lib/icons";

const GRADIENTS = [
  "from-navy-950 via-navy-800 to-brand-700",
  "from-brand-800 via-navy-900 to-navy-950",
  "from-navy-900 via-brand-900 to-navy-950",
  "from-navy-950 via-navy-700 to-brand-800",
  "from-brand-900 via-navy-950 to-navy-900",
  "from-navy-800 via-brand-800 to-navy-950",
];

export default function ServiceImage({
  icon,
  title,
  image,
  index = 0,
  className = "",
  iconClassName = "h-16 w-16",
}: {
  icon: string;
  title: string;
  image?: string;
  index?: number;
  className?: string;
  iconClassName?: string;
}) {
  if (image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 400px, 100vw"
        />
      </div>
    );
  }

  const Icon = ICONS[icon];
  const gradient = GRADIENTS[index % GRADIENTS.length];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />
      <div
        aria-hidden
        className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-white/5 blur-2xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-brand-400/10 blur-2xl"
      />
      {Icon && (
        <Icon className={`relative text-white/90 ${iconClassName}`} strokeWidth={1.5} />
      )}
    </div>
  );
}
