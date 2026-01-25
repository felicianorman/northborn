"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  mobile?: boolean;
  onClick?: () => void;
}

export default function NavLink({ href, children, mobile = false, onClick }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  const baseClasses = "transition-colors font-medium font-display";
  const desktopClasses = "hover:text-zinc-900 dark:hover:text-zinc-100 text-base";
  const mobileClasses = "block py-3 text-xl hover:bg-zinc-800 px-4 rounded-lg text-center";

  // Mobile always has white text on black background
  const activeClasses = mobile
    ? (isActive ? "text-white" : "text-zinc-400")
    : (isActive ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-600 dark:text-zinc-400");

  const classes = `${baseClasses} ${mobile ? mobileClasses : desktopClasses} ${activeClasses}`;

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
