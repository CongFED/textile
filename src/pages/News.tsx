import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";
import aboutOffice from "@/assets/about-office.jpg";
import heroTextile from "@/assets/hero-textile.jpg";

const newsArticles = [
  {
    id: 1,
    title: "Việt Textile vinh dự nhận giải Top 10 Công ty Dệt May uy tín 2024",
    excerpt: "Với những nỗ lực không ngừng trong việc nâng cao chất lượng sản phẩm và dịch vụ, Việt Textile được vinh danh trong Top 10 công ty dệt may uy tín nhất Việt Nam năm 2024.",
    image: aboutTeam,
    date: "2024-01-15",
    author: "Ban Truyền Thông",
    readTime: "5 phút đọc",
    category: "Tin công ty",
  },
  {
    id: 2,
    title: "Ra mắt bộ sưu tập vải Organic mới - Hướng tới thời trang bền vững",
    excerpt: "Việt Textile chính thức giới thiệu bộ sưu tập vải Organic với chứng nhận GOTS, đáp ứng xu hướng thời trang bền vững đang ngày càng phát triển trên toàn cầu.",
    image: aboutOffice,
    date: "2024-01-10",
    author: "Phòng Marketing",
    readTime: "4 phút đọc",
    category: "Sản phẩm mới",
  },
  {
    id: 3,
    title: "Xu hướng vải dệt may năm 2024: Bền vững và Công nghệ cao",
    excerpt: "Năm 2024 chứng kiến sự bùng nổ của các loại vải thân thiện môi trường và vải công nghệ cao. Tìm hiểu những xu hướng đang định hình ngành dệt may toàn cầu.",
    image: heroTextile,
    date: "2024-01-05",
    author: "Chuyên gia Kỹ thuật",
    readTime: "7 phút đọc",
    category: "Xu hướng",
  },
  {
    id: 4,
    title: "Việt Textile đầu tư thêm dây chuyền sản xuất hiện đại",
    excerpt: "Nhằm đáp ứng nhu cầu ngày càng tăng của thị trường, Việt Textile vừa đầu tư thêm dây chuyền sản xuất mới với công nghệ tiên tiến từ châu Âu.",
    image: aboutTeam,
    date: "2024-01-01",
    author: "Ban Điều Hành",
    readTime: "3 phút đọc",
    category: "Tin công ty",
  },
  {
    id: 5,
    title: "Hướng dẫn chọn vải phù hợp cho từng loại sản phẩm may mặc",
    excerpt: "Bài viết tổng hợp kiến thức về các loại vải phổ biến và hướng dẫn cách lựa chọn vải phù hợp với từng loại sản phẩm thời trang khác nhau.",
    image: aboutOffice,
    date: "2023-12-28",
    author: "Chuyên gia Tư vấn",
    readTime: "10 phút đọc",
    category: "Kiến thức",
  },
  {
    id: 6,
    title: "Triển lãm Dệt May Quốc tế 2024 - Việt Textile tham gia với nhiều sản phẩm mới",
    excerpt: "Việt Textile sẽ tham gia Triển lãm Dệt May Quốc tế 2024 tại TP.HCM, giới thiệu các dòng sản phẩm mới và công nghệ sản xuất tiên tiến.",
    image: heroTextile,
    date: "2023-12-20",
    author: "Ban Truyền Thông",
    readTime: "4 phút đọc",
    category: "Sự kiện",
  },
];

const NewsPage = () => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <>
      <Helmet>
        <title>Tin Tức & Xu Hướng - Việt Textile | Cập Nhật Ngành Dệt May</title>
        <meta 
          name="description" 
          content="Cập nhật tin tức mới nhất về Việt Textile, xu hướng ngành dệt may, kiến thức chọn vải và các sự kiện nổi bật." 
        />
        <link rel="canonical" href="https://viettextile.vn/news" />
      </Helmet>
      <Layout>
        {/* Hero Section */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-2 bg-textile-gold/20 rounded-full text-sm font-medium text-textile-gold mb-4">
                Tin tức & Xu hướng
              </span>
              <h1 className="section-title mb-6">
                Cập Nhật <span className="text-gradient">Mới Nhất</span>
              </h1>
              <p className="section-subtitle mx-auto">
                Tin tức công ty, xu hướng ngành dệt may và kiến thức hữu ích về các loại vải cao cấp.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <Link
              to={`/news/${newsArticles[0].id}`}
              className="block group"
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center card-textile p-0 overflow-hidden">
                <div className="relative h-80 lg:h-[400px] overflow-hidden">
                  <img
                    src={newsArticles[0].image}
                    alt={newsArticles[0].title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-textile-gold text-accent-foreground text-xs font-medium rounded-full">
                      {newsArticles[0].category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(newsArticles[0].date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {newsArticles[0].readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-display font-semibold text-card-foreground mb-4 group-hover:text-primary transition-colors">
                    {newsArticles[0].title}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {newsArticles[0].excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                    Đọc tiếp <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-display font-semibold text-foreground mb-8">
              Bài viết khác
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsArticles.slice(1).map((article, index) => (
                <Link
                  key={article.id}
                  to={`/news/${article.id}`}
                  className="card-textile group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(article.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {article.author}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-lg text-card-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {article.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                      Đọc tiếp <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default NewsPage;
