import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Gửi thành công!",
      description: "Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Helmet>
        <title>Liên Hệ - Việt Textile | Nhận Báo Giá Vải Cao Cấp</title>
        <meta 
          name="description" 
          content="Liên hệ Việt Textile để được tư vấn và báo giá vải cao cấp. Hotline: 1900 123 456. Địa chỉ: 123 Nguyễn Huệ, Q.1, TP.HCM." 
        />
        <link rel="canonical" href="https://viettextile.vn/contact" />
      </Helmet>
      <Layout>
        {/* Hero Section */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-2 bg-textile-gold/20 rounded-full text-sm font-medium text-textile-gold mb-4">
                Liên hệ
              </span>
              <h1 className="section-title mb-6">
                Kết Nối <span className="text-gradient">Với Chúng Tôi</span>
              </h1>
              <p className="section-subtitle mx-auto">
                Đội ngũ chuyên gia của Việt Textile luôn sẵn sàng hỗ trợ bạn. 
                Hãy liên hệ ngay để được tư vấn miễn phí.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1">
                <h2 className="text-2xl font-display font-semibold text-foreground mb-8">
                  Thông Tin Liên Hệ
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-soft">
                    <div className="w-12 h-12 rounded-xl bg-textile-gold/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-textile-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground mb-1">Địa chỉ</h3>
                      <p className="text-muted-foreground text-sm">
                        123 Đường Nguyễn Huệ, Quận 1,<br />
                        TP. Hồ Chí Minh, Việt Nam
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-soft">
                    <div className="w-12 h-12 rounded-xl bg-textile-gold/20 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-textile-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground mb-1">Điện thoại</h3>
                      <p className="text-muted-foreground text-sm">
                        Hotline: <a href="tel:1900123456" className="text-primary hover:underline">1900 123 456</a><br />
                        Tel: <a href="tel:02839123456" className="text-primary hover:underline">(028) 3912 3456</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-soft">
                    <div className="w-12 h-12 rounded-xl bg-textile-gold/20 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-textile-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground mb-1">Email</h3>
                      <p className="text-muted-foreground text-sm">
                        <a href="mailto:info@viettextile.vn" className="text-primary hover:underline">
                          info@viettextile.vn
                        </a><br />
                        <a href="mailto:sales@viettextile.vn" className="text-primary hover:underline">
                          sales@viettextile.vn
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-soft">
                    <div className="w-12 h-12 rounded-xl bg-textile-gold/20 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-textile-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground mb-1">Giờ làm việc</h3>
                      <p className="text-muted-foreground text-sm">
                        Thứ 2 - Thứ 6: 8:00 - 17:30<br />
                        Thứ 7: 8:00 - 12:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-card p-8 md:p-12 rounded-2xl shadow-medium">
                  <h2 className="text-2xl font-display font-semibold text-card-foreground mb-2">
                    Gửi Yêu Cầu Báo Giá
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Điền thông tin bên dưới, chúng tôi sẽ liên hệ trong vòng 24 giờ.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-card-foreground mb-2">
                          Họ và tên *
                        </label>
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Nguyễn Văn A"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-card-foreground mb-2">
                          Email *
                        </label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="email@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-card-foreground mb-2">
                          Số điện thoại *
                        </label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="0912 345 678"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-card-foreground mb-2">
                          Công ty
                        </label>
                        <Input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Tên công ty (nếu có)"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-card-foreground mb-2">
                        Tiêu đề *
                      </label>
                      <Input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="VD: Yêu cầu báo giá vải Cotton"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-card-foreground mb-2">
                        Nội dung *
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Mô tả chi tiết nhu cầu của bạn..."
                        rows={5}
                        required
                      />
                    </div>

                    <Button type="submit" className="btn-hero w-full md:w-auto">
                      <Send className="w-5 h-5" />
                      Gửi yêu cầu
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="h-96 bg-muted">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.447!2d106.7001!3d10.7769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ2JzM2LjgiTiAxMDbCsDQyJzAwLjQiRQ!5e0!3m2!1svi!2svn!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Việt Textile Location"
          />
        </section>
      </Layout>
    </>
  );
};

export default ContactPage;
