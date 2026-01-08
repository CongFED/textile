import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { ArrowLeft, Check, Phone, ShoppingBag, Ruler, Weight, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import fabricCotton from "@/assets/fabric-cotton.jpg";
import fabricSilk from "@/assets/fabric-silk.jpg";
import fabricDenim from "@/assets/fabric-denim.jpg";
import fabricLinen from "@/assets/fabric-linen.jpg";

const products = [
  {
    id: 1,
    name: "Vải Cotton Premium 100%",
    description: "Cotton nguyên chất, mềm mại và thoáng khí, phù hợp cho quần áo hàng ngày",
    longDescription: `Vải Cotton Premium 100% là lựa chọn hoàn hảo cho những ai tìm kiếm chất liệu tự nhiên, 
    mềm mại và thân thiện với làn da. Được sản xuất từ sợi cotton cao cấp, vải có độ thoáng khí tuyệt vời, 
    giúp người mặc luôn cảm thấy thoải mái trong mọi điều kiện thời tiết.
    
    Chúng tôi cam kết cung cấp vải cotton đạt các tiêu chuẩn chất lượng quốc tế, 
    đã qua kiểm định độ bền màu, độ co rút và an toàn cho sức khỏe người tiêu dùng.`,
    image: fabricCotton,
    category: "cotton",
    price: "Liên hệ",
    specs: {
      composition: "100% Cotton",
      width: "1.5m",
      weight: "120gsm",
      colors: ["Trắng", "Đen", "Be", "Xanh Navy", "Xám"],
    },
    features: [
      "Thấm hút mồ hôi tốt",
      "Không gây kích ứng da",
      "Dễ giặt và bảo quản",
      "Độ bền cao",
      "Màu sắc đa dạng",
    ],
    applications: ["Áo thun", "Quần tây", "Đồ trẻ em", "Đồ lót", "Khăn"],
  },
  {
    id: 2,
    name: "Vải Cotton Organic",
    description: "Cotton hữu cơ được chứng nhận GOTS, thân thiện với môi trường",
    longDescription: `Vải Cotton Organic được sản xuất từ cây bông hữu cơ, không sử dụng thuốc trừ sâu 
    hay phân bón hóa học. Sản phẩm đã được chứng nhận GOTS (Global Organic Textile Standard), 
    đảm bảo tiêu chuẩn cao nhất về môi trường và xã hội.`,
    image: fabricCotton,
    category: "cotton",
    price: "Liên hệ",
    specs: {
      composition: "100% Organic Cotton",
      width: "1.6m",
      weight: "140gsm",
      colors: ["Trắng tự nhiên", "Kem", "Xám nhạt"],
    },
    features: [
      "Chứng nhận GOTS",
      "Thân thiện môi trường",
      "An toàn cho da nhạy cảm",
      "Không chất tẩy độc hại",
    ],
    applications: ["Thời trang bền vững", "Đồ em bé", "Sản phẩm organic"],
  },
  {
    id: 3,
    name: "Vải Lụa Tơ Tằm Cao Cấp",
    description: "Lụa tơ tằm tự nhiên, mịn màng và sang trọng cho thời trang cao cấp",
    longDescription: `Vải Lụa Tơ Tằm Cao Cấp được dệt từ 100% tơ tằm tự nhiên, mang đến vẻ đẹp sang trọng 
    và cảm giác mềm mại tuyệt vời khi chạm vào. Lụa có độ bóng tự nhiên, màu sắc rực rỡ và có khả năng 
    điều hòa nhiệt độ cơ thể rất tốt.`,
    image: fabricSilk,
    category: "silk",
    price: "Liên hệ",
    specs: {
      composition: "100% Silk",
      width: "1.4m",
      weight: "16 momme",
      colors: ["Trắng ngà", "Đỏ", "Xanh sapphire", "Vàng gold", "Đen"],
    },
    features: [
      "Bóng mượt tự nhiên",
      "Điều hòa nhiệt độ",
      "Kháng khuẩn tự nhiên",
      "Màu sắc rực rỡ",
    ],
    applications: ["Váy dạ hội", "Áo dài", "Đồ ngủ cao cấp", "Khăn quàng"],
  },
  {
    id: 4,
    name: "Vải Lụa Satin",
    description: "Lụa satin bóng mượt, lý tưởng cho váy dạ hội và đồ ngủ cao cấp",
    longDescription: `Vải Lụa Satin kết hợp vẻ đẹp của lụa với độ co giãn nhẹ từ spandex, 
    tạo nên chất liệu vừa sang trọng vừa thoải mái khi mặc. Bề mặt satin bóng mượt 
    tạo hiệu ứng visual ấn tượng cho mọi thiết kế.`,
    image: fabricSilk,
    category: "silk",
    price: "Liên hệ",
    specs: {
      composition: "95% Silk, 5% Spandex",
      width: "1.5m",
      weight: "19 momme",
      colors: ["Champagne", "Hồng pastel", "Đen", "Trắng"],
    },
    features: [
      "Độ bóng cao",
      "Co giãn nhẹ",
      "Ôm sát cơ thể",
      "Dễ may",
    ],
    applications: ["Váy cưới", "Đầm dạ hội", "Nội y cao cấp"],
  },
  {
    id: 5,
    name: "Vải Denim Classic",
    description: "Denim truyền thống với độ bền cao, màu chàm đậm cổ điển",
    longDescription: `Vải Denim Classic là sự lựa chọn kinh điển cho các sản phẩm jeans truyền thống. 
    Với màu chàm đậm đặc trưng và độ bền vượt trội, vải phù hợp cho quần jeans, áo jacket 
    và nhiều sản phẩm denim khác.`,
    image: fabricDenim,
    category: "denim",
    price: "Liên hệ",
    specs: {
      composition: "100% Cotton",
      width: "1.5m",
      weight: "12oz",
      colors: ["Chàm đậm", "Chàm nhạt", "Đen"],
    },
    features: [
      "Độ bền cao",
      "Màu chàm tự nhiên",
      "Phù hợp washed",
      "Chất lượng Nhật Bản",
    ],
    applications: ["Quần jeans", "Áo jacket", "Túi xách", "Phụ kiện denim"],
  },
  {
    id: 6,
    name: "Vải Denim Stretch",
    description: "Denim có độ co giãn tốt, thoải mái và dễ vận động",
    longDescription: `Vải Denim Stretch kết hợp độ bền của denim truyền thống với độ co giãn 
    từ spandex, mang lại sự thoải mái tối đa khi mặc. Lý tưởng cho skinny jeans 
    và các thiết kế ôm sát cơ thể.`,
    image: fabricDenim,
    category: "denim",
    price: "Liên hệ",
    specs: {
      composition: "98% Cotton, 2% Spandex",
      width: "1.5m",
      weight: "10oz",
      colors: ["Xanh đậm", "Xanh trung", "Đen", "Xám"],
    },
    features: [
      "Co giãn 4 chiều",
      "Phục hồi form tốt",
      "Thoải mái khi vận động",
      "Giữ form lâu",
    ],
    applications: ["Skinny jeans", "Jeggings", "Váy denim"],
  },
  {
    id: 7,
    name: "Vải Linen Natural",
    description: "Linen tự nhiên từ cây lanh, thoáng mát và thân thiện môi trường",
    longDescription: `Vải Linen Natural được dệt từ 100% sợi lanh tự nhiên, mang lại cảm giác 
    thoáng mát tuyệt vời trong mùa hè. Linen có texture đặc trưng, càng giặt càng mềm 
    và là lựa chọn bền vững cho thời trang xanh.`,
    image: fabricLinen,
    category: "linen",
    price: "Liên hệ",
    specs: {
      composition: "100% Linen",
      width: "1.4m",
      weight: "150gsm",
      colors: ["Tự nhiên", "Trắng", "Be", "Xanh olive", "Nâu"],
    },
    features: [
      "Thoáng mát tuyệt vời",
      "Texture tự nhiên",
      "Bền vững",
      "Kháng khuẩn",
    ],
    applications: ["Áo sơ mi", "Quần", "Đầm hè", "Rèm cửa", "Khăn trải bàn"],
  },
  {
    id: 8,
    name: "Vải Linen Blend",
    description: "Linen pha cotton, mềm mại hơn và ít nhăn hơn linen nguyên chất",
    longDescription: `Vải Linen Blend kết hợp ưu điểm của linen và cotton, mang lại chất liệu 
    vừa thoáng mát vừa mềm mại. Vải ít nhăn hơn linen nguyên chất, dễ bảo quản 
    và phù hợp cho nhiều ứng dụng.`,
    image: fabricLinen,
    category: "linen",
    price: "Liên hệ",
    specs: {
      composition: "55% Linen, 45% Cotton",
      width: "1.5m",
      weight: "180gsm",
      colors: ["Tự nhiên", "Trắng", "Xám", "Be"],
    },
    features: [
      "Ít nhăn hơn linen",
      "Mềm mại",
      "Dễ bảo quản",
      "Thoáng mát",
    ],
    applications: ["Thời trang casual", "Đồ gia dụng", "Phụ kiện"],
  },
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <Layout>
        <div className="py-20 text-center">
          <h1 className="text-2xl font-semibold text-foreground mb-4">Không tìm thấy sản phẩm</h1>
          <Link to="/products" className="text-primary hover:underline">
            Quay lại danh sách sản phẩm
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>{product.name} - Việt Textile | Vải Cao Cấp</title>
        <meta name="description" content={product.description} />
        <link rel="canonical" href={`https://viettextile.vn/products/${product.id}`} />
      </Helmet>
      <Layout>
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Trang chủ</Link>
              <span>/</span>
              <Link to="/products" className="hover:text-primary transition-colors">Sản phẩm</Link>
              <span>/</span>
              <span className="text-foreground">{product.name}</span>
            </nav>

            {/* Back button */}
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </Link>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Product Image */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-elegant">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-full uppercase">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                  {product.name}
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  {product.description}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-3 gap-4 p-6 bg-secondary rounded-xl mb-8">
                  <div className="text-center">
                    <Layers className="w-6 h-6 text-textile-gold mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground mb-1">Thành phần</p>
                    <p className="font-semibold text-sm text-foreground">{product.specs.composition}</p>
                  </div>
                  <div className="text-center">
                    <Ruler className="w-6 h-6 text-textile-gold mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground mb-1">Khổ vải</p>
                    <p className="font-semibold text-sm text-foreground">{product.specs.width}</p>
                  </div>
                  <div className="text-center">
                    <Weight className="w-6 h-6 text-textile-gold mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground mb-1">Định lượng</p>
                    <p className="font-semibold text-sm text-foreground">{product.specs.weight}</p>
                  </div>
                </div>

                {/* Colors */}
                <div className="mb-8">
                  <h3 className="font-semibold text-foreground mb-3">Màu sắc có sẵn:</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.specs.colors.map((color, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h3 className="font-semibold text-foreground mb-3">Đặc điểm nổi bật:</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-muted-foreground">
                        <Check className="w-4 h-4 text-textile-gold" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price & CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact" className="flex-1">
                    <Button className="btn-hero w-full">
                      <ShoppingBag className="w-5 h-5" />
                      Yêu cầu báo giá
                    </Button>
                  </Link>
                  <a href="tel:1900123456" className="flex-1">
                    <Button variant="outline" className="w-full h-full border-2">
                      <Phone className="w-5 h-5" />
                      1900 123 456
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            {/* Long Description */}
            <div className="mt-16">
              <h2 className="text-2xl font-display font-semibold text-foreground mb-6">
                Mô tả chi tiết
              </h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {product.longDescription}
                </p>
              </div>

              {/* Applications */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Ứng dụng:</h3>
                <div className="flex flex-wrap gap-3">
                  {product.applications.map((app, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-textile-gold/20 text-textile-gold font-medium rounded-lg"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default ProductDetail;
