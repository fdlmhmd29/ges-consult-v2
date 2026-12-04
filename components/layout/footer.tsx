"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Separator } from "@/components/ui/separator";
import { SiteLogo } from "@/components/shared/site-logo";
import { serviceOfferings } from "@/lib/services-data";
import { MapPin, Phone, Mail, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/tentang-kami", label: tNav("about") },
    { href: "/layanan", label: tNav("services") },
    { href: "/portofolio", label: tNav("portfolio") },
    { href: "/tenaga-ahli", label: tNav("team") },
    { href: "/legalitas", label: tNav("legality") },
    { href: "/kontak-kami", label: tNav("contact") },
  ];

  const services = serviceOfferings.map((service) => ({
    href: `/layanan/${service.slug}`,
    label: service.title,
  }));

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8 lg:py-16">
        {/* Top row: brand + socials on mobile/tablet */}
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <Link href="/" className="flex items-center shrink-0">
            <SiteLogo mobileClassName="h-10 w-10" />
          </Link>
          <div className="flex gap-2">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Mobile/Tablet: 2-col grid for links */}
        <div className="grid grid-cols-2 gap-6 lg:hidden mb-6">
          <div>
            <h3 className="font-semibold text-sm mb-3">{t("quickLinks")}</h3>
            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-3">{t("contact")}</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" />
                <span>Jl. Lingkungan Hijau No. 123, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-2 text-xs text-muted-foreground">
                <Phone className="h-3.5 w-3.5 shrink-0 text-primary" />
                <a
                  href="tel:+6221123456"
                  className="hover:text-primary transition-colors"
                >
                  +62 21 123 456
                </a>
              </li>
              <li className="flex items-center gap-2 text-xs text-muted-foreground">
                <Mail className="h-3.5 w-3.5 shrink-0 text-primary" />
                <a
                  href="mailto:pt.greenfield@gmail.com"
                  className="hover:text-primary transition-colors break-all"
                >
                  pt.greenfield@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Desktop layout: 4 columns (visible only on lg+) */}
        <div className="hidden lg:grid grid-cols-4 gap-8">
          <div>
            <Link href="/" className="inline-flex items-center mb-4 shrink-0">
              <SiteLogo desktopClassName="h-10 w-auto" />
            </Link>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              {t("description")}
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">{t("services")}</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">{t("contact")}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>
                  Jl. Raya Tanjung Barat, No. 07
                  <br />
                  Jakarta Selatan, 12510
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href="tel:+6287780223976"
                  className="hover:text-primary transition-colors"
                >
                  +62 877 8022 3976
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href="mailto:pt.greenfield@gmail.com"
                  className="hover:text-primary transition-colors"
                >
                  pt.greenfield@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-5 lg:my-8" />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-2 lg:gap-4 text-xs lg:text-sm text-muted-foreground">
          <p>
            {t("copyright")} {currentYear} PT Greenfield Environment Solution.{" "}
            {t("allRights")}.
          </p>
        </div>
      </div>
    </footer>
  );
}
