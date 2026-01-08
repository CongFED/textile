import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const testimonials = [
  {
    id: 1,
    name: "Nguyễn Văn Hùng",
    role: {
      vi: "Giám đốc, Công ty May Xuất Khẩu ABC",
      en: "Director, ABC Export Garment Company",
    },
    content: {
      vi: "Việt Textile là đối tác tin cậy của chúng tôi trong suốt 10 năm qua. Chất lượng vải luôn ổn định và đáp ứng các tiêu chuẩn xuất khẩu khắt khe nhất.",
      en: "Viet Textile has been our trusted partner for the past 10 years. Fabric quality is always consistent and meets the most stringent export standards.",
    },
    rating: 5,
  },
  {
    id: 2,
    name: "Trần Thị Mai",
    role: {
      vi: "CEO, Thương hiệu thời trang XYZ",
      en: "CEO, XYZ Fashion Brand",
    },
    content: {
      vi: "Tôi rất ấn tượng với sự đa dạng về chất liệu và màu sắc. Đội ngũ tư vấn chuyên nghiệp giúp chúng tôi tìm được đúng loại vải cho từng bộ sưu tập.",
      en: "I am very impressed with the diversity of materials and colors. The professional consulting team helps us find the right fabric for each collection.",
    },
    rating: 5,
  },
  {
    id: 3,
    name: "Lê Minh Tuấn",
    role: {
      vi: "Quản lý Sản xuất, Công ty Dệt May DEF",
      en: "Production Manager, DEF Textile Company",
    },
    content: {
      vi: "Giao hàng đúng hẹn, chất lượng đồng đều. Việt Textile đã giúp chúng tôi tối ưu hóa quy trình sản xuất một cách đáng kể.",
      en: "On-time delivery, consistent quality. Viet Textile has helped us significantly optimize our production process.",
    },
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const { t, language } = useLanguage();

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary rounded-full text-sm font-medium text-secondary-foreground mb-4">
            {t("testimonials.badge")}
          </span>
          <h2 className="section-title mb-4">
            {t("testimonials.title1")} <span className="text-gradient">{t("testimonials.title2")}</span>
          </h2>
          <p className="section-subtitle mx-auto">
            {t("testimonials.description")}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-card p-8 rounded-2xl shadow-soft hover:shadow-medium transition-shadow duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Quote className="w-10 h-10 text-textile-gold/30 mb-4" />
              <p className="text-card-foreground mb-6 leading-relaxed">
                "{testimonial.content[language]}"
              </p>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-textile-gold text-textile-gold" />
                ))}
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <span className="font-display font-bold text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role[language]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
