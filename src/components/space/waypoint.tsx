import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const TOWARDS = {
  left: { Icon: ArrowLeftIcon, nudge: "hover:-translate-x-2" },
  right: { Icon: ArrowRightIcon, nudge: "flex-row-reverse hover:translate-x-2" },
  up: { Icon: ArrowUpIcon, nudge: "hover:-translate-y-2" },
  down: { Icon: ArrowDownIcon, nudge: "flex-row-reverse hover:translate-y-2" },
};

type WaypointProps = {
  towards: keyof typeof TOWARDS;
  href: string;
  label: string;
  className?: string;
};

/** A link to a neighbouring place, pointing the way the camera will fly. */
export function Waypoint({ towards, href, label, className }: WaypointProps) {
  const { Icon, nudge } = TOWARDS[towards];
  return (
    <Link
      href={href}
      className={cn(
        "flex w-fit items-center font-space text-xl text-supernova-gold transition-transform duration-200 sm:text-2xl",
        nudge,
        className,
      )}
    >
      <Icon aria-hidden="true" />
      {label}
    </Link>
  );
}
