import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M4 16.5 9 10.5l3.2 3.2L20 5.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="5.5" r="2" fill="currentColor" />
      <path
        d="M4 20h16"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

export default function Logo({
  href = "/",
  className,
  compact = false,
}: {
  href?: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link href={href} className={cn("brand", className)} aria-label="Stocker home">
      <span className="brand-mark">
        <LogoMark />
      </span>
      {!compact && (
        <span className="brand-word">
          stocker<span>.</span>
        </span>
      )}
    </Link>
  );
}
