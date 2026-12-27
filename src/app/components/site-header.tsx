import Link from "next/link";
import { NavOptions } from "@/app/components/nav-options";

export function SiteHeader() {
  return (
    <nav className="relative flex flex-row flex-wrap justify-between w-full h-fit gap-4 p-6 sm:p-10">
      <Link href="/" className="w-fit h-fit self-end">
        <h1 className="text-2xl font-space text-supernova-gold">PrakasitJ</h1>
      </Link>
      <NavOptions />
    </nav>
  );
}
