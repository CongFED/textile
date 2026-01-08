import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import fabricCotton from "@/assets/fabric-cotton.jpg";
import fabricSilk from "@/assets/fabric-silk.jpg";
import fabricDenim from "@/assets/fabric-denim.jpg";
import fabricLinen from "@/assets/fabric-linen.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const ProductsSection = () => {
  const { t } = useLanguage();

  const products = [
    {
      id: 1,
      name: t("products.cotton.name"),
      description: t("products.cotton.desc"),
      image: fabricCotton,
      category: "cotton",
    },
    {
      id: 2,
      name: t("products.silk.name"),
      description: t("products.silk.desc"),
      image: fabricSilk,
      category: "silk",
    },
    {
      id: 3,
      name: t("products.denim.name"),
      description: t("products.denim.desc"),
      image: fabricDenim,
      category: "denim",
    },
    {
      id: 4,
      name: t("products.linen.name"),
      description: t("products.linen.desc"),
      image: fabricLinen,
      category: "linen",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary rounded-full text-sm font-medium text-secondary-foreground mb-4">
            {t("products.badge")}
          </span>
          <h2 className="section-title mb-4">
            {t("products.title1")} <span className="text-gradient">{t("products.title2")}</span>
          </h2>
          <p className="section-subtitle mx-auto">
            {t("products.description")}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="card-textile group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground text-primary rounded-lg text-sm font-medium">
                    {t("products.viewDetail")}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-medium text-textile-gold uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="font-display font-semibold text-lg text-card-foreground mt-2 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {product.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/products" className="btn-hero inline-flex">
            {t("products.viewAll")}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
