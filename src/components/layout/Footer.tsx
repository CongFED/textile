import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Facebook, Linkedin, Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-textile-gold flex items-center justify-center">
                <span className="text-accent-foreground font-display font-bold text-xl">VT</span>
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg">Việt Textile</h3>
                <p className="text-sm text-primary-foreground/70">{t("footer.tagline")}</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              {t("footer.description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">{t("footer.quickLinks")}</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  {t("nav.products")}
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  {t("nav.news")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">{t("footer.products")}</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/products?category=cotton" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  Cotton
                </Link>
              </li>
              <li>
                <Link to="/products?category=silk" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  Silk
                </Link>
              </li>
              <li>
                <Link to="/products?category=denim" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  Denim
                </Link>
              </li>
              <li>
                <Link to="/products?category=linen" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  Linen
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">{t("footer.contact")}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-textile-gold shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80 text-sm">
                  123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh, Việt Nam
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-textile-gold" />
                <a href="tel:1900123456" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  1900 123 456
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-textile-gold" />
                <a href="mailto:info@viettextile.vn" className="text-primary-foreground/80 hover:text-textile-gold transition-colors">
                  info@viettextile.vn
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-primary-foreground/80 hover:text-textile-gold transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-textile-gold transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-textile-gold transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/60 text-sm">
              {t("footer.copyright")}
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-primary-foreground/60 hover:text-textile-gold transition-colors">
                {t("footer.privacy")}
              </Link>
              <Link to="/terms" className="text-primary-foreground/60 hover:text-textile-gold transition-colors">
                {t("footer.terms")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
