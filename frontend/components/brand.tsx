import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

const SIZES = {
  sm: { icon: 24, text: "text-sm" },
  md: { icon: 28, text: "text-lg" },
  lg: { icon: 32, text: "text-xl" },
} as const;

export function Brand({
  href = "/",
  size = "md",
  className,
}: {
  href?: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const { icon, text } = SIZES[size];
  return (
    <Link href={href} className={cn("flex items-center gap-2", className)}>
      <Image src="/logo.png" alt="" width={icon} height={icon} priority />
      <span className={cn(text, "font-bold tracking-tight")}>ListingReel</span>
    </Link>
  );
}
