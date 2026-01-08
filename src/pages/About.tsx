import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { CheckCircle, Target, Eye, Award, Users, Factory, Leaf } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";
import aboutOffice from "@/assets/about-office.jpg";

const milestones = [
  { year: "2004", title: "Thành lập công ty", description: "Bắt đầu với xưởng sản xuất nhỏ 500m²" },
  { year: "2008", title: "Mở rộng nhà máy", description: "Nâng cấp lên 10,000m² với máy móc hiện đại" },
  { year: "2012", title: "Xuất khẩu quốc tế", description: "Bắt đầu xuất khẩu sang châu Âu và Mỹ" },
  { year: "2016", title: "Chứng nhận ISO", description: "Đạt ISO 9001 và ISO 14001" },
  { year: "2020", title: "50,000m² diện tích", description: "Hoàn thành nhà máy mới quy mô lớn" },
  { year: "2024", title: "Top 10 Việt Nam", description: "Được vinh danh Top 10 công ty dệt may" },
];

const values = [
  {
    icon: Award,
    title: "Chất lượng",
    description: "Cam kết cung cấp sản phẩm đạt tiêu chuẩn quốc tế cao nhất",
  },
  {
    icon: Users,
    title: "Tận tâm",
    description: "Đặt sự hài lòng của khách hàng làm trọng tâm trong mọi hoạt động",
  },
  {
    icon: Factory,
    title: "Đổi mới",
    description: "Không ngừng cải tiến công nghệ và quy trình sản xuất",
  },
  {
    icon: Leaf,
    title: "Bền vững",
    description: "Phát triển hài hòa với môi trường và cộng đồng",
  },
];

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>Giới Thiệu - Việt Textile | Công Ty Dệt May Uy Tín</title>
        <meta 
          name="description" 
          content="Tìm hiểu về Việt Textile - 20 năm kinh nghiệm, 50,000m² nhà máy, 1,200+ nhân viên. Đối tác tin cậy trong ngành dệt may Việt Nam." 
        />
        <link rel="canonical" href="https://viettextile.vn/about" />
      </Helmet>
      <Layout>
        {/* Hero Section */}
        <section className="relative py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-2 bg-textile-gold/20 rounded-full text-sm font-medium text-textile-gold mb-4">
                Về chúng tôi
              </span>
              <h1 className="section-title mb-6">
                Câu Chuyện <span className="text-gradient">Việt Textile</span>
              </h1>
              <p className="section-subtitle mx-auto">
                Hành trình 20 năm xây dựng thương hiệu vải chất lượng cao, 
                từ xưởng nhỏ đến một trong những công ty dệt may hàng đầu Việt Nam.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-display font-semibold text-foreground mb-6">
                  Từ Đam Mê Đến Thành Công
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Việt Textile được thành lập vào năm 2004 bởi ông Nguyễn Văn Minh, một kỹ sư 
                  dệt may với hơn 15 năm kinh nghiệm trong ngành. Khởi đầu với một xưởng nhỏ 
                  chỉ 500m² và 20 nhân viên, công ty đã không ngừng phát triển và mở rộng.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Với tầm nhìn trở thành nhà cung cấp vải hàng đầu Đông Nam Á, chúng tôi đã 
                  đầu tư mạnh mẽ vào công nghệ, đào tạo nhân lực và xây dựng mối quan hệ 
                  đối tác bền vững với khách hàng trong và ngoài nước.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Ngày nay, Việt Textile tự hào sở hữu nhà máy rộng 50,000m², đội ngũ hơn 
                  1,200 nhân viên và mạng lưới khách hàng tại hơn 30 quốc gia trên thế giới.
                </p>
              </div>
              <div className="relative">
                <img
                  src={aboutOffice}
                  alt="Văn phòng và showroom Việt Textile"
                  className="rounded-2xl shadow-elegant w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="p-8 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10">
                <div className="w-14 h-14 rounded-xl bg-textile-gold/20 flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-textile-gold" />
                </div>
                <h3 className="text-2xl font-display font-semibold mb-4">Tầm Nhìn</h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  Trở thành nhà cung cấp vải hàng đầu Đông Nam Á, được biết đến với 
                  chất lượng vượt trội, dịch vụ tận tâm và cam kết phát triển bền vững.
                </p>
              </div>
              <div className="p-8 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10">
                <div className="w-14 h-14 rounded-xl bg-textile-gold/20 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-textile-gold" />
                </div>
                <h3 className="text-2xl font-display font-semibold mb-4">Sứ Mệnh</h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  Cung cấp các giải pháp vải chất lượng cao, đáp ứng đa dạng nhu cầu 
                  của khách hàng, đồng thời đóng góp vào sự phát triển của ngành dệt may Việt Nam.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="section-title mb-4">
                Giá Trị <span className="text-gradient">Cốt Lõi</span>
              </h2>
              <p className="section-subtitle mx-auto">
                Những nguyên tắc định hướng mọi hoạt động của chúng tôi
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-8 rounded-2xl bg-card shadow-soft hover:shadow-medium transition-shadow"
                  >
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-textile-gold/20 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-textile-gold" />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-card-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="section-title mb-4">
                Hành Trình <span className="text-gradient">Phát Triển</span>
              </h2>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border hidden md:block" />
                
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`relative flex items-center mb-12 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                      <div className="bg-card p-6 rounded-xl shadow-soft">
                        <span className="text-textile-gold font-bold text-lg">{milestone.year}</span>
                        <h3 className="text-xl font-display font-semibold text-card-foreground mt-2 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="hidden md:flex w-12 h-12 rounded-full bg-textile-gold items-center justify-center z-10 shrink-0">
                      <CheckCircle className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <img
                  src={aboutTeam}
                  alt="Đội ngũ nhân viên Việt Textile"
                  className="rounded-2xl shadow-elegant w-full h-[400px] object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl font-display font-semibold text-foreground mb-6">
                  Đội Ngũ Chuyên Nghiệp
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Với đội ngũ hơn 1,200 nhân viên bao gồm các kỹ sư, chuyên gia và công nhân 
                  lành nghề, chúng tôi tự hào mang đến những sản phẩm vải chất lượng cao nhất.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-textile-gold" />
                    <span className="text-foreground">50+ kỹ sư và chuyên gia kỹ thuật</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-textile-gold" />
                    <span className="text-foreground">Đào tạo liên tục theo tiêu chuẩn quốc tế</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-textile-gold" />
                    <span className="text-foreground">Môi trường làm việc an toàn và chuyên nghiệp</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default AboutPage;
