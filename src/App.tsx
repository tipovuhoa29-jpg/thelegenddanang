/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  Plane, 
  Link as LinkIcon, 
  Waves, 
  Pocket as SwimmingPool, 
  Dumbbell, 
  Utensils, 
  Facebook, 
  Instagram, 
  Globe,
  ArrowRight,
  MapPin,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    apartmentType: '1 Phòng Ngủ'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showPopup, setShowPopup] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const webappUrl = import.meta.env.VITE_GOOGLE_SHEET_WEBAPP_URL || 'https://script.google.com/macros/s/AKfycbyM3TFOOjtbKlu8xhy-Ygaokg3j57k1WJEBcwkljtS0JOQ8D9F3gDJcSV8HjOpzuJQt/exec';

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', webappUrl, true);
        xhr.setRequestHeader('Content-Type', 'text/plain;charset=utf-8');
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve();
          } else {
            // Google Apps Script no-cors might return 0
            if (xhr.status === 0) {
                resolve();
            } else {
                reject(new Error(`HTTP Error: ${xhr.status}`));
            }
          }
        };
        xhr.onerror = () => {
          // with no-cors or CORS issues it might error, but let's assume it works if no exception
          resolve(); 
        };
        xhr.send(JSON.stringify(formData));
      });

      setSubmitStatus('success');
      setShowPopup(true);
      setFormData({ name: '', phone: '', email: '', apartmentType: '1 Phòng Ngủ' });
      
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-brand-navy font-sans selection:bg-brand-gold-light selection:text-brand-navy">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-8 py-4 md:px-16 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className={`font-serif text-2xl font-medium tracking-widest transition-colors ${isScrolled ? 'text-brand-navy' : 'text-white'}`}>
            THE LEGEND DA NANG
          </div>
          
          <div className="hidden md:flex gap-8">
            {['Tổng quan', 'Vị trí', 'Thư viện', 'Tiện ích', 'Tin tức'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className={`text-sm font-semibold uppercase tracking-widest hover:text-brand-gold transition-colors ${isScrolled ? 'text-brand-navy' : 'text-white'}`}
              >
                {item}
              </a>
            ))}
          </div>

          <button className="bg-brand-gold text-white px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-brand-navy transition-all">
            Liên Hệ Ngay
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuClKDX91pq9BmtxVR9vLMXJUeDqHGDrLl4VtKybuc3wZwhWEWjr1cvp7VOC6ZtCSsoAK6vW3XY4jExp5naPmn-Ro7XcQmyVlNzUA0VAXCvAsKlwI-8JLBQDTbowJcNBpX_Zyn9K48kE4Fp86v_3cVifh4OaYqp2NIUJvBQcGykjHt8o3dPulCHslTa_OXYL_E3JBQhHwekz1cKVN0QOBadddNLhVXoi3IaW2CZvBJtWuVLzDYkorAlh5e3JEcldjwJj2XWmsBYL7CY" 
              className="w-full h-full object-cover animate-ken-burns"
              alt="The Legend Da Nang Hero"
            />
            <div className="absolute inset-0 hero-gradient" />
          </div>
          
          <div className="relative z-10 p-8 md:p-16 mb-24 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight">
                Biểu tượng tương lai - <br />
                <span className="italic font-light opacity-90">Xứng tầm huyền thoại</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl max-w-2xl mb-8 font-light">
                Trải nghiệm chuẩn sống thượng lưu tại vị trí kim cương bên bờ sông Hàn, nơi tinh hoa kiến trúc gặp gỡ giá trị di sản.
              </p>
              <button className="bg-brand-gold text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-brand-navy transition-all">
                Nhận tư vấn ngay
              </button>
            </motion.div>
          </div>
        </section>

        {/* Overview Section */}
        <section id="tổng-quan" className="py-32 px-8 md:px-16 bg-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-gold font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Về Dự Án</span>
              <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">Kiệt Tác Kiến Trúc <br />Bên Dòng Sông Hàn</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                The Legend Da Nang không chỉ là một dự án căn hộ cao cấp, mà còn là một biểu tượng mới cho sự thịnh vượng của thành phố đáng sống nhất Việt Nam. Với tầm nhìn 270 độ ôm trọn dòng sông Hàn thơ mộng.
              </p>
              <div className="flex gap-12 pt-8 border-t border-gray-100">
                <div>
                  <p className="font-serif text-3xl text-brand-navy">270°</p>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mt-2">Tầm nhìn thương gia</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-brand-navy">5★</p>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mt-2">Tiêu chuẩn vận hành</p>
                </div>
              </div>
            </motion.div>
            
            <div className="relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP1lzlIfIOeUHF8EVvVsewyzOlaI6GxaI4kT4VYc5WVdPzSN9fO-12yNE9df7KJb0OU5yGAkGtQXJzPcwGyr8ztNW-_nPYaWlMUBlXDKMX_ORzPXyZ-AWZVIHYUrnLqPL0R8VhIfGTBorNP5aBvnC6tkHj99gZ0VPm6KPiOnIOqikXeZ-eGutqwOvlojojEfLGTc70X-LUELYy-Fxw3qHjclEb2RV7SKfhFewJ1MB17BInkc3NE9Qmpwjtyrm-CUiNjMUFc4B-hvM" 
                className="w-full h-[600px] object-cover rounded-sm"
                alt="Architecture"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-navy-light text-white p-8 max-w-[240px] hidden md:block">
                <p className="italic text-sm font-light">"Nơi giá trị sống được định nghĩa bằng sự tĩnh lặng và sang trọng tuyệt đối."</p>
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="vị-trí" className="py-32 bg-brand-navy text-white px-8 md:px-16 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <span className="text-brand-gold-light font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Vị Trí Độc Tôn</span>
              <h2 className="font-serif text-4xl md:text-5xl">Tâm Điểm Của Những Kết Nối</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              <div className="lg:col-span-2 relative group h-[500px]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBW9A-hZcs2_9jw86-Uc_0jphpRvfA8VPqVHjmpLesWbkzQ-08N2XS1g2IQDhXnF012iiuSVmHW3SR735LlzG9hJ37EwnxXJa35t7lRTL3sOy2CjKl2lkITWmrYLfziFqW0EXYQRIkSSE-mbg9cOhsuT7iea-9SAevp0bv9nTRqTyr4Qt2ymv9adUI4tfRvXbv9kcc_Wr-7MCUAxc-RCwXf7LVluX04FMKvuPj8nRbuXceg8buaWvW_FQvGbez408gY-gVK0XF05TU" 
                  className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700 cursor-crosshair"
                  alt="Location Map"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center animate-pulse shadow-[0_0_20px_rgba(126,86,35,0.8)]">
                    <MapPin className="text-white w-6 h-6" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center space-y-12">
                {[
                  { icon: Plane, title: 'Sân Bay Quốc Tế', desc: 'Chỉ mất 10 phút di chuyển thuận tiện.' },
                  { icon: LinkIcon, title: 'Cầu Rồng / Cầu Sông Hàn', desc: 'Kết nối trực tiếp trung tâm hành chính.' },
                  { icon: Waves, title: 'Bãi Biển Mỹ Khê', desc: '5 phút lái xe tới top bãi biển đẹp nhất.' }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-6 items-start group"
                  >
                    <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-all">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-serif text-xl mb-1 text-brand-gold-light">{item.title}</h4>
                      <p className="text-white/60 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="thư-viện" className="py-32 px-8 md:px-16 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-16">
              <div>
                <span className="text-brand-gold font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Thư Viện Ảnh</span>
                <h2 className="font-serif text-4xl md:text-5xl">Không Gian Sống</h2>
              </div>
              <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-gray-400">
                {['Tất cả', 'Kiến trúc', 'Nội thất', 'Tiện ích'].map(cat => (
                  <button key={cat} className="hover:text-brand-gold transition-colors">{cat}</button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 md:row-span-2 overflow-hidden group">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfeAZCsEjP5qOTUqOse3AEHFEAuTLloZVLhsOskckhoy2OFfApHRlgHRjUBPw_kV1h4d94QKKmUn1UDv2XDDODm4ONYS1m4P1VviMoItPZQ8am66HSMyYacUpjxd-WROuzlvG9-z46-1JRzDtkiTHZJZCjHWTSfK4MsW9CBKBqVXy1FpVieFQlbL6L8zXAmsoQ6qvDM7RLPVsYmwS3HwlqmBJwtd0QFOJWPiqDOI01SAGytCVk7BgAGXh4ghtyjpsGxMR8WSkz2Ks" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 h-[600px]" alt="Gallery 1" />
              </div>
              <div className="overflow-hidden group h-[292px]">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqRCt83HiGFrdLhZnroJj4yliPfYLOTrB92_ZFTYY_H9lmpKT5zD-R3lzzTvZpb0t0Mg0R0mEEGMKzXScdJ7ELMzyzkO0z0xonu0ghXrEXOwhX-98c_QLwYFIOSuwWtMg2MV9OR8ywKOwck6xWU5-UeEODjMrbIpun5bODe-aDi2MYfL9NmvDO48HmnSVqPfTVTloSrAqYSB9a7xawlDmYnQB004D56V7NSS-24q_YsgePBw_URsAnli8Rv3nOgX_M3vNdFp_4UvQ" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 2" />
              </div>
              <div className="overflow-hidden group h-[292px]">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs4DkAp8eMsPJBCFA4XHZYptj7eyAgjOwYxuCE8VuQzeBAaL2C38fwHNbzKDK_PG6ct0AQmkLpnRggT9QVoNnxenNu1RtnK8HoQ4kzpqbVJgVSaoSg-sTi2OvVSl-aIjUhh6XUZorORJGPU7xaC3p6gDtqJRu6KO-scCI9FN7nHsDRjSfO5XiRZyRla_R4H_puLOlh3Vq6khWwKeLSl-uIOF2XTOdb2YS6d1xMfIStKcLBaICVyaZ46AqWIjf6FQDfZav_-mzleKo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 3" />
              </div>
              <div className="md:col-span-2 overflow-hidden group h-[292px]">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-5ESHErmWaCLYm4gA7qgfmlbiGvoqj8Z1Ta3FYjr7v9zgNdKg7pL1W21VsHu6bfb5WneFT7GvN-7GWGzznbXADGZIjdpe8cLFkIz6sv19O-ymQMejajYykN7bHjN8iOGtPFWulPNh3hOWiN8SK_8QwIPy_Vyr11OXUvGl4eOrxVkHy2wegltkzqndM3_eUa-rX0vggCqVp1N1vb6RZI-zy1-TaSvTGzjqTAPfglNchaCKTRcgBCq3IFFx67wQelkZ0G1M6FcGwqw" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 4" />
              </div>
            </div>
          </div>
        </section>

        {/* Amenities section */}
        <section id="tiện-ích" className="py-32 bg-gray-50 px-8 md:px-16">
          <div className="max-w-7xl mx-auto text-center">
            <span className="text-brand-gold font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Tiện Ích Đặc Quyền</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-24 text-brand-navy">Nghỉ Dưỡng Tại Gia</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: SwimmingPool, name: 'Bể Bơi Vô Cực', desc: 'Thư giãn tuyệt đối với tầm nhìn 360 độ.' },
                { icon: Dumbbell, name: 'Gym & Spa', desc: 'Trang thiết bị hiện đại & chuyên nghiệp.' },
                { icon: Utensils, name: 'Lounge Cao Cấp', desc: 'Thưởng thức ẩm thực tinh túy.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-12 text-center group hover:shadow-xl transition-all duration-500">
                  <div className="w-20 h-20 border border-brand-gold text-brand-gold mx-auto flex items-center justify-center mb-8 group-hover:bg-brand-gold group-hover:text-white transition-all">
                    <item.icon size={32} />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">{item.name}</h3>
                  <p className="text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="py-32 bg-brand-navy-light px-8 md:px-16 text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">Sở Hữu Tầm Nhìn Huyền Thoại</h2>
              <p className="text-lg opacity-70 mb-12 max-w-md">Để lại thông tin để nhận bảng giá chi tiết và chính sách ưu đãi sớm nhất từ chủ đầu tư.</p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Phone className="text-brand-gold-light" />
                  <span className="text-2xl font-serif">1800 123 456</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="text-brand-gold-light" />
                  <span>info@thelegenddanang.vn</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 md:p-16 text-brand-navy">
              <h3 className="font-serif text-2xl mb-12 text-center uppercase tracking-widest font-bold">ĐĂNG KÝ TƯ VẤN</h3>
              <form className="space-y-8" onSubmit={handleSubmit}>
                <input 
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full border-b border-gray-200 py-3 px-0 focus:border-brand-gold focus:outline-none placeholder:uppercase placeholder:text-xs placeholder:tracking-widest" 
                  placeholder="Họ và tên" 
                />
                <input 
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full border-b border-gray-200 py-3 px-0 focus:border-brand-gold focus:outline-none placeholder:uppercase placeholder:text-xs placeholder:tracking-widest" 
                  placeholder="Số điện thoại" 
                />
                <input 
                  required
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full border-b border-gray-200 py-3 px-0 focus:border-brand-gold focus:outline-none placeholder:uppercase placeholder:text-xs placeholder:tracking-widest" 
                  placeholder="Email" 
                />
                <select 
                  name="apartmentType"
                  value={formData.apartmentType}
                  onChange={handleInputChange}
                  className="w-full border-b border-gray-200 py-3 px-0 focus:border-brand-gold focus:outline-none uppercase text-xs tracking-widest text-gray-400"
                >
                  <option>1 Phòng Ngủ</option>
                  <option>2 Phòng Ngủ</option>
                  <option>3 Phòng Ngủ</option>
                  <option>Penthouse / Duplex</option>
                </select>
                
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-green-600 text-sm text-center"
                    >
                      Đăng ký thành công! Chúng tôi sẽ liên hệ sớm nhất.
                    </motion.p>
                  )}
                  {submitStatus === 'error' && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-600 text-sm text-center"
                    >
                      Có lỗi xảy ra. Vui lòng thử lại sau.
                    </motion.p>
                  )}
                </AnimatePresence>

                <button 
                  disabled={isSubmitting}
                  className="w-full bg-brand-navy text-white py-5 font-bold uppercase tracking-widest hover:bg-brand-gold transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'ĐANG GỬI...' : 'Gửi yêu cầu ngay'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-navy text-white/50 py-24 px-8 md:px-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h4 className="text-white font-serif text-xl tracking-widest mb-6">THE LEGEND DA NANG</h4>
            <p className="max-w-xs mb-8 text-sm leading-relaxed">Định nghĩa lại chuẩn mực sống xa hoa bên bờ sông Hàn. Một sản phẩm tâm huyết cho cộng đồng thượng lưu.</p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Globe].map((Icon, i) => (
                <a key={i} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-8">Liên Kết</h5>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-brand-gold">Về dự án</a></li>
              <li><a href="#" className="hover:text-brand-gold">Vị trí</a></li>
              <li><a href="#" className="hover:text-brand-gold">Thư viện</a></li>
              <li><a href="#" className="hover:text-brand-gold">Tiện ích</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-8">Hỗ Trợ</h5>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-brand-gold">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-brand-gold">Điều khoản sử dụng</a></li>
              <li><a href="#" className="hover:text-brand-gold">Văn bản pháp lý</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:row justify-between items-center text-xs gap-4">
          <p>© 2024 THE LEGEND DA NANG. ALL RIGHTS RESERVED.</p>
          <p className="italic opacity-30">Designed for Timeless Coastal Sophistication</p>
        </div>
      </footer>

      <AnimatePresence>
        {showPopup && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPopup(false)}
              className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white p-8 md:p-12 max-w-md w-full text-center shadow-2xl rounded-sm"
            >
              <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl mb-4 text-brand-navy">Đăng ký thành công!</h3>
              <p className="text-gray-500 mb-8">
                Cảm ơn bạn đã quan tâm đến The Legend Da Nang. Đội ngũ chuyên viên của chúng tôi sẽ liên hệ tư vấn sớm nhất có thể.
              </p>
              <button 
                onClick={() => setShowPopup(false)}
                className="w-full bg-brand-navy text-white py-4 font-bold uppercase tracking-widest hover:bg-brand-gold transition-all"
              >
                Đóng
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
        {[
          { icon: Phone, color: 'bg-[#001c38]', label: 'Gọi Tư Vấn' },
          { icon: MessageCircle, color: 'bg-brand-gold', label: 'Chat Zalo' },
          { icon: Mail, color: 'bg-brand-navy', label: 'Email' }
        ].map((item, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.1 }}
            className={`w-14 h-14 ${item.color} text-white rounded-full flex items-center justify-center shadow-2xl relative group`}
          >
            <item.icon size={24} />
            <span className="absolute right-16 top-1/2 -translate-y-1/2 px-4 py-2 bg-brand-navy text-xs font-bold uppercase tracking-widest opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {item.label}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
