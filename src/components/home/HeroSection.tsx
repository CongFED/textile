import { Link } from "react-router-dom";
import { ArrowRight, Award, Users, Globe } from "lucide-react";
import heroImage from "@/assets/hero-textile.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Nhà máy dệt may hiện đại với máy móc tiên tiến"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-2 bg-textile-gold/20 border border-textile-gold/40 rounded-full text-textile-gold text-sm font-medium mb-6 animate-fade-in">
            {t("hero.badge")}
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6 leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
            {t("hero.title1")}
            <span className="block text-textile-gold">{t("hero.title2")}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
            {t("hero.description")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link to="/products" className="btn-hero">
              {t("hero.exploreProducts")}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="btn-hero-outline border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              {t("hero.getQuote")}
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-textile-gold/20 flex items-center justify-center">
                <Award className="w-6 h-6 text-textile-gold" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary-foreground">20+</p>
                <p className="text-sm text-primary-foreground/70">{t("hero.yearsExp")}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-textile-gold/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-textile-gold" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary-foreground">500+</p>
                <p className="text-sm text-primary-foreground/70">{t("hero.customers")}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-textile-gold/20 flex items-center justify-center">
                <Globe className="w-6 h-6 text-textile-gold" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary-foreground">30+</p>
                <p className="text-sm text-primary-foreground/70">{t("hero.countries")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
