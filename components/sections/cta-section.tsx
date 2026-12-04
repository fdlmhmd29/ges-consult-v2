"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { WhatsAppModal } from "@/components/ui/whatsapp-modal";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  const t = useTranslations("home.cta");

  return (
    <section className="py-8 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-primary p-6 lg:p-16 text-primary-foreground">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary-foreground/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-primary-foreground/5 blur-3xl" />
          </div>

          <div className="relative text-center max-w-2xl mx-auto">
            <h2 className="text-2xl lg:text-4xl font-bold mb-2 lg:mb-4">
              {t("title")}
            </h2>
            <p className="text-sm lg:text-lg opacity-90 mb-5 lg:mb-8">
              {t("subtitle")}
            </p>
            <div className="flex flex-col lg:flex-row justify-center gap-3 lg:gap-4">
              <Button
                size="default"
                variant="secondary"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                asChild
              >
                <Link href="/kontak-kami">
                  {t("button")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <WhatsAppModal
                triggerLabel="WhatsApp"
                triggerVariant="outline"
                triggerClassName="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
