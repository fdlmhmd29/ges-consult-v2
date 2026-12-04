"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Leaf,
  Shield,
  Award,
  ShieldCheck,
  FileCheck,
} from "lucide-react";

export function HeroSection() {
  const t = useTranslations("home.hero");

  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-primary/5 via-background to-background">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/hero-environment-illustration.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_bottom] opacity-25 sm:opacity-30 md:opacity-35 lg:object-fill lg:object-center lg:opacity-55"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/30 lg:via-background/65 lg:to-transparent" />
        <div className="absolute inset-0 bg-linear-to-b from-primary/5 via-background/10 to-background/35" />
      </div>

      <div className="container relative mx-auto flex min-h-[calc(100svh-4rem)] items-center px-4 py-10 lg:min-h-[calc(100vh-4rem)] lg:py-32">
        <div className="grid w-full lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs lg:text-sm font-medium mb-4 lg:mb-6">
              <Leaf className="h-3 w-3 lg:h-4 lg:w-4" />
              <span>Konsultan Lingkungan</span>
            </div>

            <h1 className="text-3xl lg:text-5xl xl:text-6xl font-bold leading-tight text-balance mb-3 lg:mb-6">
              {t("title")}
            </h1>

            <p className="text-base lg:text-lg text-muted-foreground mb-6 lg:mb-8 text-pretty max-w-xl">
              {t("subtitle")}
            </p>

            <div className="flex flex-wrap gap-3">
              <Button size="default" asChild>
                <Link href="/kontak-kami">
                  {t("cta")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="default" variant="outline" asChild>
                <Link href="/tentang-kami">{t("learnMore")}</Link>
              </Button>
            </div>

            {/* Trust badges — compact on mobile */}
            <div className="flex flex-wrap items-center gap-4 mt-6 lg:mt-12 pt-5 lg:pt-8 border-t">
              <div className="flex items-center gap-2 text-xs lg:text-sm text-muted-foreground">
                <FileCheck className="h-4 w-4 text-primary" />
                <span>LPJP AMDAL Certified</span>
              </div>
              <div className="flex items-center gap-2 text-xs lg:text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span>Terdaftar di PERKONINDO</span>
              </div>
            </div>
          </div>

          {/* Right content — hidden on mobile, show on lg+ */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-card rounded-2xl p-6 shadow-lg border">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Leaf className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">AMDAL</h3>
                  <p className="text-sm text-muted-foreground">
                    Pendampingan dokumen dan proses persetujuan
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-lg border">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">UKL-UPL</h3>
                  <p className="text-sm text-muted-foreground">
                    Penyusunan formulir dan pengajuan OSS-RBA
                  </p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-card rounded-2xl p-6 shadow-lg border">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">DELH/DPLH</h3>
                  <p className="text-sm text-muted-foreground">
                    Penataan legalitas usaha yang sudah berjalan
                  </p>
                </div>
                <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
                  <div className="text-3xl font-bold mb-1">300+</div>
                  <p className="text-sm opacity-90">Proyek Selesai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
