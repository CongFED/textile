import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { ArrowRight, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import fabricCotton from "@/assets/fabric-cotton.jpg";
import fabricSilk from "@/assets/fabric-silk.jpg";
import fabricDenim from "@/assets/fabric-denim.jpg";
import fabricLinen from "@/assets/fabric-linen.jpg";

const categories = [
  { id: "all", name: "Tất cả" },
  { id: "cotton", name: "Cotton" },
  { id: "silk", name: "Lụa" },
  { id: "denim", name: "Denim" },
  { id: "linen", name: "Linen" },
];

const products = [
  {
    id: 1,
    name: "Vải Cotton Premium 100%",
    description: "Cotton nguyên chất, mềm mại và thoáng khí, phù hợp cho quần áo hàng ngày",
    image: fabricCotton,
    category: "cotton",
    price: "Liên hệ",
    specs: ["100% Cotton", "Khổ vải: 1.5m", "Định lượng: 120gsm"],
  },
  {
    id: 2,
    name: "Vải Cotton Organic",
    description: "Cotton hữu cơ được chứng nhận GOTS, thân thiện với môi trường",
    image: fabricCotton,
    category: "cotton",
    price: "Liên hệ",
    specs: ["100% Organic Cotton", "Khổ vải: 1.6m", "Định lượng: 140gsm"],
  },
  {
    id: 3,
    name: "Vải Lụa Tơ Tằm Cao Cấp",
    description: "Lụa tơ tằm tự nhiên, mịn màng và sang trọng cho thời trang cao cấp",
    image: fabricSilk,
    category: "silk",
    price: "Liên hệ",
    specs: ["100% Silk", "Khổ vải: 1.4m", "Định lượng: 16 momme"],
  },
  {
    id: 4,
    name: "Vải Lụa Satin",
    description: "Lụa satin bóng mượt, lý tưởng cho váy dạ hội và đồ ngủ cao cấp",
    image: fabricSilk,
    category: "silk",
    price: "Liên hệ",
    specs: ["95% Silk, 5% Spandex", "Khổ vải: 1.5m", "Định lượng: 19 momme"],
  },
  {
    id: 5,
    name: "Vải Denim Classic",
    description: "Denim truyền thống với độ bền cao, màu chàm đậm cổ điển",
    image: fabricDenim,
    category: "denim",
    price: "Liên hệ",
    specs: ["100% Cotton", "Khổ vải: 1.5m", "Định lượng: 12oz"],
  },
  {
    id: 6,
    name: "Vải Denim Stretch",
    description: "Denim có độ co giãn tốt, thoải mái và dễ vận động",
    image: fabricDenim,
    category: "denim",
    price: "Liên hệ",
    specs: ["98% Cotton, 2% Spandex", "Khổ vải: 1.5m", "Định lượng: 10oz"],
  },
  {
    id: 7,
    name: "Vải Linen Natural",
    description: "Linen tự nhiên từ cây lanh, thoáng mát và thân thiện môi trường",
    image: fabricLinen,
    category: "linen",
    price: "Liên hệ",
    specs: ["100% Linen", "Khổ vải: 1.4m", "Định lượng: 150gsm"],
  },
  {
    id: 8,
    name: "Vải Linen Blend",
    description: "Linen pha cotton, mềm mại hơn và ít nhăn hơn linen nguyên chất",
    image: fabricLinen,
    category: "linen",
    price: "Liên hệ",
    specs: ["55% Linen, 45% Cotton", "Khổ vải: 1.5m", "Định lượng: 180gsm"],
  },
];

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>Sản Phẩm Vải - Việt Textile | Cotton, Silk, Denim, Linen</title>
        <meta 
          name="description" 
          content="Khám phá bộ sưu tập vải cao cấp từ Việt Textile: Cotton, Lụa, Denim, Linen với đa dạng màu sắc và chất liệu. Báo giá nhanh, giao hàng toàn quốc." 
        />
        <link rel="canonical" href="https://viettextile.vn/products" />
      </Helmet>
      <Layout>
        {/* Hero Section */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-2 bg-textile-gold/20 rounded-full text-sm font-medium text-textile-gold mb-4">
                Bộ sưu tập
              </span>
              <h1 className="section-title mb-6">
                Sản Phẩm <span className="text-gradient">Vải Cao Cấp</span>
              </h1>
              <p className="section-subtitle mx-auto">
                Khám phá đa dạng chất liệu vải từ Cotton, Lụa, Denim đến Linen 
                với chất lượng cao và giá cả cạnh tranh.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-background border-b border-border sticky top-20 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Categories */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                <Filter className="w-5 h-5 text-muted-foreground shrink-0" />
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      selectedCategory === category.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-muted"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            {filteredProducts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredProducts.map((product, index) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    className="card-textile group animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full uppercase">
                          {product.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display font-semibold text-lg text-card-foreground mb-2">
                        {product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-textile-gold font-semibold">{product.price}</span>
                        <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                          Chi tiết <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">
                  Không tìm thấy sản phẩm phù hợp.
                </p>
              </div>
            )}
          </div>
        </section>
      </Layout>
    </>
  );
};

export default ProductsPage;
