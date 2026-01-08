import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import ProductsSection from "@/components/home/ProductsSection";
import AboutSection from "@/components/home/AboutSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Việt Textile - Nhà Cung Cấp Vải Cao Cấp Hàng Đầu Việt Nam</title>
        <meta 
          name="description" 
          content="Việt Textile - 20+ năm kinh nghiệm cung cấp vải Cotton, Silk, Denim, Linen chất lượng cao. Xuất khẩu 30+ quốc gia. Liên hệ 1900 123 456 để được tư vấn." 
        />
        <meta name="keywords" content="vải cotton, vải lụa, vải denim, vải linen, công ty dệt may, xuất khẩu vải, Việt Textile" />
        <link rel="canonical" href="https://viettextile.vn" />
        <meta property="og:title" content="Việt Textile - Nhà Cung Cấp Vải Cao Cấp Hàng Đầu Việt Nam" />
        <meta property="og:description" content="20+ năm kinh nghiệm cung cấp vải chất lượng cao. Xuất khẩu 30+ quốc gia." />
        <meta property="og:type" content="website" />
      </Helmet>
      <Layout>
        <HeroSection />
        <ProductsSection />
        <AboutSection />
        <StatsSection />
        <TestimonialsSection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;
