import { createContext, useContext, useState, ReactNode, useCallback } from "react";

export type Language = "vi" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Vietnamese translations
const vi: Record<string, string> = {
  // Navigation
  "nav.home": "Trang chủ",
  "nav.about": "Giới thiệu",
  "nav.products": "Sản phẩm",
  "nav.news": "Tin tức",
  "nav.contact": "Liên hệ",
  "nav.getQuote": "Báo giá ngay",

  // Hero Section
  "hero.badge": "🏆 Top 10 Công ty dệt may hàng đầu Việt Nam",
  "hero.title1": "Vải Chất Lượng Cao",
  "hero.title2": "Cho Mọi Nhu Cầu",
  "hero.description": "Với hơn 20 năm kinh nghiệm, Việt Textile tự hào cung cấp các loại vải cao cấp từ Cotton, Silk đến Denim và Linen với tiêu chuẩn quốc tế.",
  "hero.exploreProducts": "Khám phá sản phẩm",
  "hero.getQuote": "Nhận báo giá",
  "hero.yearsExp": "Năm kinh nghiệm",
  "hero.customers": "Khách hàng",
  "hero.countries": "Quốc gia",

  // Products Section
  "products.badge": "Sản phẩm nổi bật",
  "products.title1": "Đa Dạng",
  "products.title2": "Chất Liệu",
  "products.description": "Khám phá bộ sưu tập vải cao cấp với đa dạng chất liệu, màu sắc và họa tiết phù hợp cho mọi nhu cầu sản xuất.",
  "products.viewAll": "Xem tất cả sản phẩm",
  "products.viewDetail": "Xem chi tiết",
  "products.cotton.name": "Vải Cotton Cao Cấp",
  "products.cotton.desc": "Mềm mại, thoáng khí, phù hợp cho quần áo hàng ngày",
  "products.silk.name": "Vải Lụa Tơ Tằm",
  "products.silk.desc": "Sang trọng, mịn màng, lý tưởng cho thời trang cao cấp",
  "products.denim.name": "Vải Denim Premium",
  "products.denim.desc": "Bền bỉ, đa dạng màu sắc, cho các sản phẩm jeans",
  "products.linen.name": "Vải Linen Tự Nhiên",
  "products.linen.desc": "Thân thiện môi trường, thoáng mát, cho thời trang bền vững",

  // About Section
  "about.badge": "Về chúng tôi",
  "about.title1": "Đối Tác Tin Cậy",
  "about.title2": "Trong Ngành Dệt May",
  "about.desc1": "Việt Textile được thành lập từ năm 2004 với sứ mệnh mang đến những sản phẩm vải chất lượng cao nhất cho thị trường trong nước và quốc tế. Chúng tôi không ngừng đầu tư vào công nghệ và con người để nâng cao chất lượng sản phẩm.",
  "about.desc2": "Với nhà máy rộng hơn 50,000m² và hệ thống máy móc hiện đại, chúng tôi có năng lực sản xuất lên đến 10 triệu mét vải mỗi năm, đáp ứng mọi đơn hàng từ nhỏ đến lớn.",
  "about.feature1": "Công nghệ sản xuất hiện đại từ châu Âu",
  "about.feature2": "Đội ngũ kỹ sư và công nhân lành nghề",
  "about.feature3": "Quy trình kiểm soát chất lượng nghiêm ngặt",
  "about.feature4": "Cam kết giao hàng đúng tiến độ",
  "about.learnMore": "Tìm hiểu thêm",
  "about.yearsIndustry": "Trong ngành dệt may",

  // Stats Section
  "stats.title": "Con Số Ấn Tượng",
  "stats.description": "Những thành tựu minh chứng cho chất lượng và uy tín của Việt Textile",
  "stats.factoryArea": "Diện tích nhà máy",
  "stats.employees": "Nhân viên",
  "stats.exportCountries": "Quốc gia xuất khẩu",
  "stats.awards": "Giải thưởng",

  // Testimonials Section
  "testimonials.badge": "Khách hàng nói gì",
  "testimonials.title1": "Đánh Giá Từ",
  "testimonials.title2": "Đối Tác",
  "testimonials.description": "Niềm tin của khách hàng là động lực để chúng tôi không ngừng phát triển",

  // CTA Section
  "cta.title1": "Bạn Cần Tư Vấn?",
  "cta.title2": "Liên Hệ Ngay Hôm Nay",
  "cta.description": "Đội ngũ chuyên gia của chúng tôi sẵn sàng hỗ trợ bạn tìm ra giải pháp vải phù hợp nhất cho nhu cầu sản xuất của bạn.",
  "cta.freeQuote": "Nhận báo giá miễn phí",
  "cta.callNow": "Gọi ngay:",

  // Footer
  "footer.tagline": "Chất lượng tạo nên thương hiệu",
  "footer.description": "Với hơn 20 năm kinh nghiệm trong ngành dệt may, chúng tôi tự hào là đối tác tin cậy của hàng trăm doanh nghiệp trong và ngoài nước.",
  "footer.quickLinks": "Liên kết nhanh",
  "footer.products": "Sản phẩm",
  "footer.contact": "Liên hệ",
  "footer.copyright": "© 2024 Việt Textile. Tất cả quyền được bảo lưu.",
  "footer.privacy": "Chính sách bảo mật",
  "footer.terms": "Điều khoản sử dụng",

  // Common
  "common.contactPrice": "Liên hệ",
  "common.detail": "Chi tiết",
  "common.readMore": "Đọc tiếp",
  "common.back": "Quay lại",
  "common.search": "Tìm kiếm",
  "common.all": "Tất cả",
  "common.send": "Gửi",
  "common.submit": "Gửi yêu cầu",

  // Contact Page
  "contact.badge": "Liên hệ",
  "contact.title1": "Kết Nối",
  "contact.title2": "Với Chúng Tôi",
  "contact.description": "Đội ngũ chuyên gia của Việt Textile luôn sẵn sàng hỗ trợ bạn. Hãy liên hệ ngay để được tư vấn miễn phí.",
  "contact.infoTitle": "Thông Tin Liên Hệ",
  "contact.address": "Địa chỉ",
  "contact.phone": "Điện thoại",
  "contact.email": "Email",
  "contact.workingHours": "Giờ làm việc",
  "contact.workingHoursDetail1": "Thứ 2 - Thứ 6: 8:00 - 17:30",
  "contact.workingHoursDetail2": "Thứ 7: 8:00 - 12:00",
  "contact.formTitle": "Gửi Yêu Cầu Báo Giá",
  "contact.formDescription": "Điền thông tin bên dưới, chúng tôi sẽ liên hệ trong vòng 24 giờ.",
  "contact.fullName": "Họ và tên",
  "contact.company": "Công ty",
  "contact.subject": "Tiêu đề",
  "contact.message": "Nội dung",
  "contact.successTitle": "Gửi thành công!",
  "contact.successDesc": "Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.",

  // Products Page
  "productsPage.badge": "Bộ sưu tập",
  "productsPage.title1": "Sản Phẩm",
  "productsPage.title2": "Vải Cao Cấp",
  "productsPage.description": "Khám phá đa dạng chất liệu vải từ Cotton, Lụa, Denim đến Linen với chất lượng cao và giá cả cạnh tranh.",
  "productsPage.searchPlaceholder": "Tìm kiếm sản phẩm...",
  "productsPage.noProducts": "Không tìm thấy sản phẩm phù hợp.",

  // About Page
  "aboutPage.badge": "Về chúng tôi",
  "aboutPage.title1": "Câu Chuyện",
  "aboutPage.title2": "Việt Textile",
  "aboutPage.description": "Hành trình 20 năm xây dựng thương hiệu vải chất lượng cao, từ xưởng nhỏ đến một trong những công ty dệt may hàng đầu Việt Nam.",
  "aboutPage.storyTitle": "Từ Đam Mê Đến Thành Công",
  "aboutPage.visionTitle": "Tầm Nhìn",
  "aboutPage.missionTitle": "Sứ Mệnh",
  "aboutPage.valuesTitle1": "Giá Trị",
  "aboutPage.valuesTitle2": "Cốt Lõi",
  "aboutPage.valuesDesc": "Những nguyên tắc định hướng mọi hoạt động của chúng tôi",
  "aboutPage.timelineTitle1": "Hành Trình",
  "aboutPage.timelineTitle2": "Phát Triển",
  "aboutPage.teamTitle": "Đội Ngũ Chuyên Nghiệp",

  // News Page
  "newsPage.badge": "Tin tức & Xu hướng",
  "newsPage.title1": "Cập Nhật",
  "newsPage.title2": "Mới Nhất",
  "newsPage.description": "Tin tức công ty, xu hướng ngành dệt may và kiến thức hữu ích về các loại vải cao cấp.",
  "newsPage.otherArticles": "Bài viết khác",
};

// English translations
const en: Record<string, string> = {
  // Navigation
  "nav.home": "Home",
  "nav.about": "About Us",
  "nav.products": "Products",
  "nav.news": "News",
  "nav.contact": "Contact",
  "nav.getQuote": "Get Quote",

  // Hero Section
  "hero.badge": "🏆 Top 10 Leading Textile Company in Vietnam",
  "hero.title1": "Premium Quality Fabrics",
  "hero.title2": "For Every Need",
  "hero.description": "With over 20 years of experience, Viet Textile proudly provides premium fabrics from Cotton, Silk to Denim and Linen meeting international standards.",
  "hero.exploreProducts": "Explore Products",
  "hero.getQuote": "Get Quote",
  "hero.yearsExp": "Years Experience",
  "hero.customers": "Customers",
  "hero.countries": "Countries",

  // Products Section
  "products.badge": "Featured Products",
  "products.title1": "Diverse",
  "products.title2": "Materials",
  "products.description": "Discover our premium fabric collection with diverse materials, colors and patterns suitable for all manufacturing needs.",
  "products.viewAll": "View All Products",
  "products.viewDetail": "View Details",
  "products.cotton.name": "Premium Cotton Fabric",
  "products.cotton.desc": "Soft, breathable, perfect for everyday clothing",
  "products.silk.name": "Natural Silk Fabric",
  "products.silk.desc": "Luxurious, smooth, ideal for high-end fashion",
  "products.denim.name": "Premium Denim Fabric",
  "products.denim.desc": "Durable, diverse colors, for jeans products",
  "products.linen.name": "Natural Linen Fabric",
  "products.linen.desc": "Eco-friendly, breathable, for sustainable fashion",

  // About Section
  "about.badge": "About Us",
  "about.title1": "Trusted Partner",
  "about.title2": "In Textile Industry",
  "about.desc1": "Viet Textile was established in 2004 with a mission to bring the highest quality fabric products to domestic and international markets. We continuously invest in technology and people to improve product quality.",
  "about.desc2": "With a factory of over 50,000m² and modern machinery, we have a production capacity of up to 10 million meters of fabric per year, meeting all orders from small to large.",
  "about.feature1": "Modern European production technology",
  "about.feature2": "Skilled engineers and workers",
  "about.feature3": "Strict quality control process",
  "about.feature4": "On-time delivery commitment",
  "about.learnMore": "Learn More",
  "about.yearsIndustry": "In textile industry",

  // Stats Section
  "stats.title": "Impressive Numbers",
  "stats.description": "Achievements that demonstrate the quality and reputation of Viet Textile",
  "stats.factoryArea": "Factory Area",
  "stats.employees": "Employees",
  "stats.exportCountries": "Export Countries",
  "stats.awards": "Awards",

  // Testimonials Section
  "testimonials.badge": "What Clients Say",
  "testimonials.title1": "Reviews From",
  "testimonials.title2": "Partners",
  "testimonials.description": "Customer trust is our motivation to continuously develop",

  // CTA Section
  "cta.title1": "Need Consultation?",
  "cta.title2": "Contact Us Today",
  "cta.description": "Our team of experts is ready to help you find the most suitable fabric solution for your production needs.",
  "cta.freeQuote": "Get Free Quote",
  "cta.callNow": "Call Now:",

  // Footer
  "footer.tagline": "Quality Creates Brand",
  "footer.description": "With over 20 years of experience in textile industry, we are proud to be a trusted partner of hundreds of businesses domestically and internationally.",
  "footer.quickLinks": "Quick Links",
  "footer.products": "Products",
  "footer.contact": "Contact",
  "footer.copyright": "© 2024 Viet Textile. All rights reserved.",
  "footer.privacy": "Privacy Policy",
  "footer.terms": "Terms of Service",

  // Common
  "common.contactPrice": "Contact",
  "common.detail": "Details",
  "common.readMore": "Read More",
  "common.back": "Back",
  "common.search": "Search",
  "common.all": "All",
  "common.send": "Send",
  "common.submit": "Submit Request",

  // Contact Page
  "contact.badge": "Contact",
  "contact.title1": "Connect",
  "contact.title2": "With Us",
  "contact.description": "Viet Textile expert team is always ready to assist you. Contact us now for free consultation.",
  "contact.infoTitle": "Contact Information",
  "contact.address": "Address",
  "contact.phone": "Phone",
  "contact.email": "Email",
  "contact.workingHours": "Working Hours",
  "contact.workingHoursDetail1": "Mon - Fri: 8:00 AM - 5:30 PM",
  "contact.workingHoursDetail2": "Sat: 8:00 AM - 12:00 PM",
  "contact.formTitle": "Request a Quote",
  "contact.formDescription": "Fill in the information below, we will contact you within 24 hours.",
  "contact.fullName": "Full Name",
  "contact.company": "Company",
  "contact.subject": "Subject",
  "contact.message": "Message",
  "contact.successTitle": "Sent Successfully!",
  "contact.successDesc": "We will contact you as soon as possible.",

  // Products Page
  "productsPage.badge": "Collection",
  "productsPage.title1": "Premium",
  "productsPage.title2": "Fabric Products",
  "productsPage.description": "Discover diverse fabric materials from Cotton, Silk, Denim to Linen with high quality and competitive prices.",
  "productsPage.searchPlaceholder": "Search products...",
  "productsPage.noProducts": "No matching products found.",

  // About Page
  "aboutPage.badge": "About Us",
  "aboutPage.title1": "The Story of",
  "aboutPage.title2": "Viet Textile",
  "aboutPage.description": "A 20-year journey of building a premium fabric brand, from a small workshop to one of the leading textile companies in Vietnam.",
  "aboutPage.storyTitle": "From Passion to Success",
  "aboutPage.visionTitle": "Vision",
  "aboutPage.missionTitle": "Mission",
  "aboutPage.valuesTitle1": "Core",
  "aboutPage.valuesTitle2": "Values",
  "aboutPage.valuesDesc": "Principles that guide all our activities",
  "aboutPage.timelineTitle1": "Development",
  "aboutPage.timelineTitle2": "Journey",
  "aboutPage.teamTitle": "Professional Team",

  // News Page
  "newsPage.badge": "News & Trends",
  "newsPage.title1": "Latest",
  "newsPage.title2": "Updates",
  "newsPage.description": "Company news, textile industry trends and useful knowledge about premium fabrics.",
  "newsPage.otherArticles": "Other Articles",
};

const translations: Record<Language, Record<string, string>> = { vi, en };

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "vi";
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  }, []);

  const t = useCallback((key: string): string => {
    return translations[language][key] || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
