import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutSection = () => {
  const { t } = useLanguage();

  const features = [
    t("about.feature1"),
    t("about.feature2"),
    t("about.feature3"),
    t("about.feature4"),
  ];

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative animate-fade-in-left">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={aboutTeam}
                alt="Đội ngũ nhân viên Việt Textile tại nhà máy"
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-8 -right-8 bg-card p-6 rounded-xl shadow-medium max-w-xs hidden lg:block">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 rounded-full bg-textile-gold/20 flex items-center justify-center">
                  <span className="text-2xl font-bold text-textile-gold">20+</span>
                </div>
                <div>
                  <p className="font-display font-semibold text-card-foreground">{t("hero.yearsExp")}</p>
                  <p className="text-sm text-muted-foreground">{t("about.yearsIndustry")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="animate-fade-in-right">
            <span className="inline-block px-4 py-2 bg-textile-gold/20 rounded-full text-sm font-medium text-textile-gold mb-4">
              {t("about.badge")}
            </span>
            <h2 className="section-title mb-6">
              {t("about.title1")}
              <span className="block text-gradient">{t("about.title2")}</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {t("about.desc1")}
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {t("about.desc2")}
            </p>

            {/* Features */}
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-textile-gold shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Link to="/about" className="btn-hero inline-flex">
              {t("about.learnMore")}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
