"use client";

import * as React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { SiteLogo } from "@/components/shared/site-logo";
import { serviceOfferings } from "@/lib/services-data";
import {
  FileText,
  ClipboardCheck,
  TreePine,
  Building2,
  Droplets,
  Factory,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import type { Locale } from "@/i18n/config";

// ─── Data ────────────────────────────────────────────────────────────────────

const iconMap = {
  "file-text": FileText,
  "clipboard-check": ClipboardCheck,
  "tree-pine": TreePine,
  building: Building2,
  droplets: Droplets,
  factory: Factory,
  leaf: FileText,
};

const serviceItems = serviceOfferings.map((service) => ({
  slug: service.slug,
  icon: iconMap[service.icon],
  label: service.label,
  desc: service.navDescription,
}));

const aboutSubItems = [
  {
    href: "/tentang-kami",
    key: "profile",
    label: {
      id: "Profil Perusahaan",
      en: "Company Profile",
      zh: "公司简介",
      ko: "회사 프로필",
      ja: "会社プロフィール",
    },
  },
  {
    href: "/tentang-kami#visi-misi",
    key: "vision",
    label: {
      id: "Visi & Misi",
      en: "Vision & Mission",
      zh: "愿景与使命",
      ko: "비전 및 미션",
      ja: "ビジョン・ミッション",
    },
  },
  {
    href: "/tentang-kami#struktur",
    key: "structure",
    label: {
      id: "Struktur Organisasi",
      en: "Org. Structure",
      zh: "组织结构",
      ko: "조직 구조",
      ja: "組織構造",
    },
  },
  {
    href: "/tenaga-ahli",
    key: "team",
    label: {
      id: "Tenaga Ahli",
      en: "Expert Team",
      zh: "专家团队",
      ko: "전문가 팀",
      ja: "専門家チーム",
    },
  },
  {
    href: "/legalitas",
    key: "legality",
    label: {
      id: "Legalitas",
      en: "Legality",
      zh: "合法性",
      ko: "합법성",
      ja: "合法性",
    },
  },
];

// ─── Desktop Dropdown Context ─────────────────────────────────────────────────

type DropdownContextType = {
  activeDropdown: string | null;
  setActiveDropdown: (id: string | null) => void;
  closeTimeout: React.MutableRefObject<NodeJS.Timeout | null>;
};

const DropdownContext = React.createContext<DropdownContextType | null>(null);

function useDropdownContext() {
  const context = React.useContext(DropdownContext);
  if (!context) {
    throw new Error("NavDropdown must be used within DropdownProvider");
  }
  return context;
}

function NavDropdown({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  const { activeDropdown, setActiveDropdown, closeTimeout } =
    useDropdownContext();
  const isOpen = activeDropdown === id;

  const handleMouseEnter = () => {
    // Clear any pending close timeout
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    // Add small delay before closing to allow moving to dropdown content
    closeTimeout.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleContentMouseEnter = () => {
    // Clear close timeout when entering dropdown content
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
  };

  const handleContentMouseLeave = () => {
    // Close dropdown when leaving content
    closeTimeout.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 100);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={() => setActiveDropdown(isOpen ? null : id)}
        className={cn(
          "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-accent hover:text-accent-foreground",
          isOpen && "bg-accent text-accent-foreground",
        )}
      >
        {label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 opacity-60 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen && (
        <div
          onMouseEnter={handleContentMouseEnter}
          onMouseLeave={handleContentMouseLeave}
          className="absolute top-full left-1/2 -translate-x-1/2 pt-1 z-50 animate-in fade-in-0 slide-in-from-top-2 duration-150"
        >
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Header ─────────────────────────────────────────────────────────────────

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);

  // Centralized dropdown state - only one dropdown open at a time
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(
    null,
  );
  const closeTimeout = React.useRef<NodeJS.Timeout | null>(null);

  // Close dropdown on route change
  React.useEffect(() => {
    setActiveDropdown(null);
  }, [pathname]);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cleanup timeout on unmount
  React.useEffect(() => {
    return () => {
      if (closeTimeout.current) {
        clearTimeout(closeTimeout.current);
      }
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-background border-b shadow-sm lg:bg-background/95 lg:backdrop-blur-md"
          : "bg-background border-b",
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* ── Logo ── */}
          <Link href="/" className="flex items-center shrink-0">
            <SiteLogo
              priority
              mobileClassName="h-9 w-9"
              desktopClassName="h-8 w-auto xl:h-9"
            />
          </Link>

          {/* ── Desktop Navigation ── */}
          <DropdownContext.Provider
            value={{ activeDropdown, setActiveDropdown, closeTimeout }}
          >
            <nav className="hidden lg:flex items-center gap-0.5">
              {/* Beranda */}
              <Link
                href="/"
                className="px-3 py-2 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                Beranda
              </Link>

              {/* Layanan — mega menu */}
              <NavDropdown id="services" label={t("services")}>
                <div className="bg-background border rounded-xl shadow-xl p-5 w-[580px]">
                  {/* Header row */}
                  <div className="flex items-center justify-between mb-4 pb-3 border-b">
                    <h3 className="text-sm font-semibold text-foreground">
                      {t("services")}
                    </h3>
                    <Link
                      href="/layanan"
                      className="flex items-center gap-1 text-xs text-primary font-medium hover:underline"
                      onClick={() => setActiveDropdown(null)}
                    >
                      Lihat Semua <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                  {/* 2-column grid of service cards */}
                  <div className="grid grid-cols-2 gap-2">
                    {serviceItems.map((s) => {
                      const Icon = s.icon;
                      return (
                        <Link
                          key={s.slug}
                          href={`/layanan/${s.slug}`}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent group transition-colors"
                          onClick={() => setActiveDropdown(null)}
                        >
                          <div className="w-9 h-9 shrink-0 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            <Icon className="h-4 w-4 text-primary group-hover:text-primary-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold leading-tight mb-0.5">
                              {s.label[locale] || s.label.id}
                            </p>
                            <p className="text-xs text-muted-foreground leading-snug line-clamp-2">
                              {s.desc[locale] || s.desc.id}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </NavDropdown>

              {/* Tentang Kami — dropdown list */}
              <NavDropdown id="about" label={t("about")}>
                <div className="bg-background border rounded-xl shadow-xl py-2 w-60">
                  {aboutSubItems.map((item, i) => (
                    <Link
                      key={item.key}
                      href={item.href}
                      className={cn(
                        "flex items-center px-4 py-2.5 text-sm hover:bg-accent hover:text-primary transition-colors",
                        i < aboutSubItems.length - 1 &&
                          "border-b border-border/40",
                      )}
                      onClick={() => setActiveDropdown(null)}
                    >
                      {item.label[locale] || item.label.id}
                    </Link>
                  ))}
                </div>
              </NavDropdown>

              {/* Portofolio */}
              <Link
                href="/portofolio"
                className="px-3 py-2 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {t("portfolio")}
              </Link>

              {/* Legalitas */}
              <Link
                href="/legalitas"
                className="px-3 py-2 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {t("legality")}
              </Link>
            </nav>
          </DropdownContext.Provider>

          {/* ── Right side ── */}
          <div className="flex items-center gap-1">
            {/* Desktop controls */}
            <div className="hidden lg:flex items-center gap-1">
              <LanguageSwitcher />
              <ThemeToggle />
              <Link
                href="/kontak-kami"
                className="ml-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                {t("contact")}
              </Link>
            </div>

            {/* Mobile hamburger - only visible on mobile/tablet */}
            <div className="lg:hidden flex items-center gap-1">
              <LanguageSwitcher />
              <ThemeToggle />
              <MobileNav />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
