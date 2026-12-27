'use client';

import { ScrambleText } from "@/components/custom/text/scramble-text";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavOptions() {
    const pathname = usePathname();
    
    const createNavLink = (href: string, text: string, path: string) => (
      <Link key={path} href={href} className="text-supernova-gold relative group">
        <ScrambleText scrambleOnLoad={false} scrambleOnPointerEnter={true}>
          {text}
        </ScrambleText>
        <span className={cn(
          "absolute bottom-0 left-0 h-0.5 bg-supernova-gold transition-all duration-300 ease-out",
          pathname === path? "w-full" : "w-0 group-hover:w-full"
        )}></span>
      </Link>
    );

    const navItems = [
      { href: "/", text: "Home", path: "/" },
      { href: "/about", text: "About", path: "/about" },
      { href: "/showcase", text: "Showcase", path: "/showcase" },
      { href: "/contact", text: "Contact", path: "/contact" },
    ];

    return (
      <div className="w-fit h-fit self-end flex gap-4 font-space">
        {navItems.map(({ href, text, path }) => createNavLink(href, text, path))}
      </div>
    );
  }