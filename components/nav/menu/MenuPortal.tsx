"use client";

import { PropsWithChildren } from "react";
import { createPortal } from "react-dom";

import { useMounted } from "@/lib/use-mounted";

const MenuPortal = ({ children }: PropsWithChildren) => {
  const mounted = useMounted();

  if (!mounted) return null;

  return createPortal(children, document.body);
};

export default MenuPortal;
