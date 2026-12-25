"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Landing pages under /course show no site header or footer.
export function ChromeGate({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/seo-aeo-geo-course-delhi")) {
    return <>{children}</>;
  }
  return (
    <>
      {header}
      {children}
      {footer}
    </>
  );
}
