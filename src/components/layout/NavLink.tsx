"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  activeClassName?: string;
}

export default function NavLink({ href, className, activeClassName, ...props }: NavLinkProps) {
  const pathname = usePathname();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const checkActive = () => {
      if (href.startsWith("/#") || href.startsWith("#")) {
        const hash = window.location.hash;
        const targetHash = href.replace(/^\//, ""); // Remove leading / if present
        setIsActive(hash === targetHash);
      } else {
        setIsActive(pathname === href);
      }
    };

    checkActive();
    window.addEventListener("hashchange", checkActive);
    return () => window.removeEventListener("hashchange", checkActive);
  }, [href, pathname]);

  return (
    <Link
      href={href}
      className={cn(
        "text-gray-600 hover:text-brand-orange font-medium transition-colors",
        className,
        isActive && "text-brand-orange font-semibold",
        isActive && activeClassName
      )}
      {...props}
    />
  );
}