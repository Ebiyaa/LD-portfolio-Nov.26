"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LINKS } from "@/lib/links";
import { NO_FOOTER } from "./FooterGate";

/**
 * A "Connect" button. Desktop: glides to the Connect section at the bottom of the page (or Home's,
 * on pages without one). Phones (≤ 640px): opens an email to Ebi-Yaa instead.
 * Both links are rendered and CSS shows one, so there's no flash while the page loads.
 */
export default function ConnectLink({ className, onClick }: { className: string; onClick?: () => void }) {
  const pathname = usePathname();
  const href = NO_FOOTER.has(pathname) ? "/#connect" : "#connect";
  return (
    <>
      {href.startsWith("#") ? (
        <a href={href} className={`${className} only-web`} onClick={onClick}>
          Connect
        </a>
      ) : (
        <Link href={href} className={`${className} only-web`} onClick={onClick}>
          Connect
        </Link>
      )}
      <a href={LINKS.email.href} className={`${className} only-mobile`} onClick={onClick}>
        Connect
      </a>
    </>
  );
}
