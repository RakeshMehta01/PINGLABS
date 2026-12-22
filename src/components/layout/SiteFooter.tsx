import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerColumns } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-white border-t border-white/10">
      <Container className="py-10 sm:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-12 lg:gap-10">
          <div className="col-span-2 lg:col-span-5 space-y-4">
            <Logo size="sm" onDark />
            <p className="text-sm text-zinc-400 max-w-xs leading-relaxed">
              Live online Cisco CCNA training focused on real networking skills.
            </p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-block font-mono text-xs text-white hover:text-[#FF7A00] transition"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Training
            </h2>
            <ul className="mt-3.5 sm:mt-4 space-y-2.5 text-sm text-zinc-300">
              {footerColumns.training.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              PINGLABS
            </h2>
            <ul className="mt-3.5 sm:mt-4 space-y-2.5 text-sm text-zinc-300">
              {footerColumns.institute.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
              {siteConfig.socialLinks.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    {social.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Legal
            </h2>
            <ul className="mt-3.5 sm:mt-4 space-y-2.5 text-sm text-zinc-300">
              {footerColumns.legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 border-t border-white/10 pt-6 text-xs text-zinc-500">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
