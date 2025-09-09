import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";

export interface LeftArrowProps {
  href: string;
  label: string;
}

export function LeftArrow({ href, label }: LeftArrowProps) {
  return (
    <Link
      href={href}
      className="flex flex-row"
    >
      <ArrowLeftIcon className="self-center" color="#FFD700"/>
      <span className="text-2xl font-space self-center text-supernova-gold">{label}</span>
    </Link>
  );
}
