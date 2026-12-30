"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";

type NavLinkProps = {
  label: string;
  link: string;
  onNavClick: () => void;
  className?: string;
};

const scrollToView = (link: string) => {
  const element = document.querySelector(link);
  if (element === null) return;
  element.scrollIntoView();
};

const NavLink = ({ label, link, onNavClick, className }: NavLinkProps) => (
  <Link
    href={"/" + link}
    className={cn("hover:text-primary transition-colors", className)}
    onClick={() => {
      onNavClick();
      scrollToView(link);
    }}
  >
    {label}
  </Link>
);

export default NavLink;
