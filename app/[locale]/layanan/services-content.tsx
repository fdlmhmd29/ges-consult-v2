"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useServices } from "@/lib/use-sanity-data";
import { serviceOfferings } from "@/lib/services-data";
import {
  FileText,
  ClipboardCheck,
  TreePine,
  Building2,
  Droplets,
  Factory,
  ArrowRight,
  CheckCircle,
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

type ServiceCardItem = {
  slug: string;
  icon?: string;
  title: string;
  titleEn?: string;
  description: string;
  features?: string[];
  category?: string;
};

const fallbackServices: ServiceCardItem[] = serviceOfferings.map(
  ({ slug, icon, title, titleEn, description, features, category }) => ({
    slug,
    icon,
    title,
    titleEn,
    description,
    features,
    category,
  }),
);

const categories = [
  { key: "all", labelId: "Semua Layanan" },
  { key: "assessment", labelId: "Kajian Lingkungan" },
  { key: "compliance", labelId: "Kepatuhan Regulasi" },
  { key: "monitoring", labelId: "Pemantauan" },
];

export function ServicesContent() {
  const t = useTranslations("services");
  const locale = useLocale();
  const { services: sanityServices, isLoading } = useServices(locale);

  // Use Sanity data if available, otherwise use fallback
  const services: ServiceCardItem[] =
    sanityServices && sanityServices.length > 0
      ? (sanityServices as ServiceCardItem[])
      : fallbackServices;

  if (isLoading) {
    return (
      <div className="py-12 lg:py-20">
        <section className="container mx-auto px-4 mb-12">
          <div className="max-w-3xl mx-auto text-center">
            <Skeleton className="h-12 w-72 mx-auto mb-6" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
        </section>
        <section className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {[...Array(serviceOfferings.length)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6 lg:p-8">
                  <Skeleton className="h-14 w-14 rounded-xl mb-4" />
                  <Skeleton className="h-6 w-48 mb-2" />
                  <Skeleton className="h-4 w-full mb-6" />
                  <div className="space-y-2">
                    {[...Array(4)].map((_, j) => (
                      <Skeleton key={j} className="h-4 w-3/4" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 mb-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t("title")}</h1>
          <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
        </div>
      </section>

      {/* Category Pills */}
      <section className="container mx-auto px-4 mb-12">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <Badge
              key={cat.key}
              variant={cat.key === "all" ? "default" : "secondary"}
              className="px-4 py-2 text-sm cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {cat.labelId}
            </Badge>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = iconMap[service.icon || "leaf"] || Leaf;
            return (
              <Link key={service.slug} href={`/layanan/${service.slug}`}>
                <Card className="h-full hover:shadow-lg hover:border-primary/50 transition-all duration-300 group">
                  <CardContent className="p-6 lg:p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="h-7 w-7 text-primary group-hover:text-primary-foreground" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                          {service.title}
                        </h2>
                        {service.titleEn && (
                          <p className="text-sm text-muted-foreground">
                            {service.titleEn}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6">
                      {service.description}
                    </p>

                    {service.features && service.features.length > 0 && (
                      <div className="space-y-2 mb-6">
                        {service.features.map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-sm"
                          >
                            <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center text-sm font-medium text-primary">
                      <span>Selengkapnya</span>
                      <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
