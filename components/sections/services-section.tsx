"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useServices } from "@/lib/use-sanity-data";
import { serviceOfferings } from "@/lib/services-data";
import { Carousel } from "@/components/shared/carousel";
import {
  FileText,
  ClipboardCheck,
  TreePine,
  Building2,
  Droplets,
  Factory,
  ArrowRight,
  Leaf,
} from "lucide-react";

// Icon mapping for services from Sanity
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "file-text": FileText,
  "clipboard-check": ClipboardCheck,
  "tree-pine": TreePine,
  building: Building2,
  droplets: Droplets,
  factory: Factory,
  leaf: Leaf,
};

type ServicePreviewItem = {
  slug: string;
  icon?: string;
  title: string;
  description: string;
};

const fallbackServices: ServicePreviewItem[] = serviceOfferings.map(
  ({ slug, icon, title, shortDescription }) => ({
    slug,
    icon,
    title,
    description: shortDescription,
  }),
);

export function ServicesSection() {
  const t = useTranslations("home.services");
  const locale = useLocale();
  const { services: sanityServices, isLoading } = useServices(locale);

  // Use Sanity data if available, otherwise use fallback
  const services: ServicePreviewItem[] =
    sanityServices && sanityServices.length > 0
      ? (sanityServices as ServicePreviewItem[])
      : fallbackServices;

  if (isLoading) {
    return (
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Skeleton className="h-10 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(serviceOfferings.length)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-12 w-12 rounded-xl mb-4" />
                  <Skeleton className="h-6 w-32 mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-4">
            {t("title")}
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg">
            {t("subtitle")}
          </p>
        </div>

        {/* Services — Carousel on mobile/tablet, Grid on desktop (lg+) */}
        <div className="mb-6 lg:mb-12">
          {/* Mobile/Tablet Carousel (hidden on lg+) */}
          <div className="lg:hidden">
            <Carousel showArrows={true} showDots={true}>
              {services.map((service) => {
                const Icon = iconMap[service.icon || "leaf"] || Leaf;
                return (
                  <Link
                    key={service.slug}
                    href={`/layanan/${service.slug}`}
                    className="flex-shrink-0 w-full max-w-xs sm:max-w-sm"
                  >
                    <Card className="h-full hover:shadow-lg hover:border-primary/50 transition-all duration-300 group">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            <Icon className="h-5 w-5 text-primary group-hover:text-primary-foreground" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base font-semibold mb-1">
                              {service.title}
                            </h3>
                            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                              {service.description}
                            </p>
                            <div className="flex items-center text-xs font-medium text-primary">
                              <span>{t("learnMore")}</span>
                              <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </Carousel>
          </div>

          {/* Desktop Grid (visible only on lg+) */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon || "leaf"] || Leaf;
              return (
                <Link key={service.slug} href={`/layanan/${service.slug}`}>
                  <Card className="h-full hover:shadow-lg hover:border-primary/50 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {service.description}
                      </p>
                      <div className="flex items-center text-sm font-medium text-primary">
                        <span>{t("learnMore")}</span>
                        <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* View all button */}
        <div className="text-center">
          <Button variant="outline" size="default" asChild>
            <Link href="/layanan">
              {t("viewAll")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
