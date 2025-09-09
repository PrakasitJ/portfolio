import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

export interface RightArrowProps {
  href: string;
  label: string;
}

export function RightArrow({ href, label }: RightArrowProps) {
  return (
    <Link
      href={href}
      className="flex flex-row"
    >
      <span className="text-2xl font-space self-center text-supernova-gold">{label}</span>
      <ArrowRightIcon className="self-center" color="#FFD700"/>
    </Link>
  );
}
