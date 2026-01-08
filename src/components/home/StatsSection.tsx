import { Factory, Users, Globe, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const StatsSection = () => {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Factory,
      value: "50,000",
      unit: "m²",
      label: t("stats.factoryArea"),
    },
    {
      icon: Users,
      value: "1,200",
      unit: "+",
      label: t("stats.employees"),
    },
    {
      icon: Globe,
      value: "30",
      unit: "+",
      label: t("stats.exportCountries"),
    },
    {
      icon: Award,
      value: "50",
      unit: "+",
      label: t("stats.awards"),
    },
  ];

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-textile-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-textile-gold rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-primary-foreground mb-4">
            {t("stats.title")}
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            {t("stats.description")}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-textile-gold/20 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-textile-gold" />
                </div>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-4xl md:text-5xl font-bold text-primary-foreground">
                    {stat.value}
                  </span>
                  <span className="text-xl text-textile-gold font-semibold">
                    {stat.unit}
                  </span>
                </div>
                <p className="text-primary-foreground/70 font-medium">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
