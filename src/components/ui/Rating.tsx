import { cn } from "@/lib/utils";

export default function Rating({
  value,
  reviewCount,
  size = "sm",
}: {
  value: number;
  reviewCount?: number;
  size?: "sm" | "md";
}) {
  const filled = Math.round(value);
  const dim = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            aria-hidden
            viewBox="0 0 20 20"
            className={cn(dim, i < filled ? "fill-amber-400" : "fill-slate-200")}
          >
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.3 2.6 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
        ))}
      </div>
      <span className="font-medium text-slate-700">{value.toFixed(1)}</span>
      {typeof reviewCount === "number" && (
        <span className="text-slate-500">({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
}
