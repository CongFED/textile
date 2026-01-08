import { Link } from "react-router-dom";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const CTASection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-secondary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-textile-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title mb-6">
            {t("cta.title1")}
            <span className="block text-gradient">{t("cta.title2")}</span>
          </h2>
          <p className="section-subtitle mx-auto mb-10">
            {t("cta.description")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/contact" className="btn-hero">
              {t("cta.freeQuote")}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:1900123456" className="btn-hero-outline">
              <Phone className="w-5 h-5" />
              {t("cta.callNow")} 1900 123 456
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-textile-gold" />
              <a href="mailto:info@viettextile.vn" className="hover:text-primary transition-colors">
                info@viettextile.vn
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-textile-gold" />
              <a href="tel:1900123456" className="hover:text-primary transition-colors">
                1900 123 456
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
