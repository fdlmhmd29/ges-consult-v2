"use client";

import { useTranslations } from "next-intl";
import { Briefcase, Users, MapPin, Calendar } from "lucide-react";

const stats = [
  { key: "projects", value: 300, icon: Briefcase },
  { key: "clients", value: 350, icon: Users },
  { key: "provinces", value: 34, icon: MapPin },
  { key: "years", value: 18, icon: Calendar },
];

export function StatsSection() {
  const t = useTranslations("home.stats");

  return (
    <section className="py-8 lg:py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-12">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.key} className="text-center">
                <div className="flex justify-center mb-2 lg:mb-4">
                  <div className="w-10 h-10 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-primary-foreground/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 lg:h-7 lg:w-7" />
                  </div>
                </div>
                <div className="text-2xl lg:text-5xl font-bold mb-1">
                  {stat.value}+
                </div>
                <div className="text-xs lg:text-base opacity-90 leading-tight">
                  {t(stat.key)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
