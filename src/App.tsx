import React from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import {
  User,
  Briefcase,
  GraduationCap,
  Award,
  Target,
  MapPin,
  Calendar,
  ShieldCheck,
  Mail,
  Phone,
  Menu,
  X,
  Scale,
  Users2,
  Eye,
  TrendingUp,
  CheckCircle2,
  Flag,
  Star,
  Sparkles,
  Home,
  BookOpen,
  BadgeCheck,
  Quote,
  Shield,
  Medal,
  ChevronRight
} from 'lucide-react';

/* ===== Animation Variants (Apple-style) ===== */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }
  })
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay, ease: 'easeOut' }
  })
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }
  })
};

const slideUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }
  })
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
};

const dividerExpand = {
  hidden: { scaleX: 0 },
  visible: (delay: number = 0) => ({
    scaleX: 1,
    transition: { duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }
  })
};

/* ===== Component ===== */

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { scrollYProgress } = useScroll();
  const navOpacity = useTransform(scrollYProgress, [0, 0.05], [0.9, 1]);

  const navLinks = [
    { href: "#commitment", label: "Chương trình" },
    { href: "#profile", label: "Thông tin" },
    { href: "#experience", label: "Tiểu sử" },
    { href: "#action-plan", label: "Hành động" },
    { href: "#core-tasks", label: "Nhiệm vụ" },
    { href: "#thanks", label: "Cảm ơn" },
  ];

  const scrollToSection = React.useCallback((href: string) => {
    const targetId = href.replace(/.*\#/, "");
    const elem = document.getElementById(targetId);
    if (!elem) return;

    const navHeight = document.querySelector("nav")?.getBoundingClientRect().height ?? 80;
    const offsetTop = elem.getBoundingClientRect().top + window.scrollY - navHeight - 8;
    window.scrollTo({
      top: Math.max(offsetTop, 0),
      behavior: "smooth"
    });
  }, []);

  const handleMobileScroll = React.useCallback((href: string) => {
    setIsMenuOpen(false);
    // Wait for menu exit animation to finish before scrolling.
    window.setTimeout(() => {
      scrollToSection(href);
    }, 420);
  }, [scrollToSection]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDFCFB] via-[#FDFDFD] to-[#F9F6F0] animate-gradient font-sans text-gray-900 overflow-x-hidden relative">

      {/* ===== Floating Particles Background ===== */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-2 h-2 rounded-full bg-red-600/10"
            style={{
              left: `${15 + i * 18}%`,
              top: `${20 + i * 12}%`,
            }}
          />
        ))}
      </div>

      {/* ===== Navigation ===== */}
      <motion.nav
        style={{ opacity: navOpacity }}
        className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-2xl z-[9999] border-b border-emerald-100/50 shadow-sm"
      >
        <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <img src="/Quoc_Huy_Viet_Nam_Chuan.png" alt="Quốc Huy Việt Nam" className="w-8 h-8 md:w-10 md:h-10 object-contain drop-shadow" />
            <span className="font-bold text-lg md:text-xl tracking-tighter text-emerald-900 mt-1 uppercase">Lê Ngô Hồng Vũ</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 text-sm font-semibold text-gray-500">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
                className="hover:text-red-700 transition-all duration-300 uppercase tracking-wider relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300"></span>
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button - Nâng z-index và mở rộng vùng bấm */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-3 -mr-2 text-emerald-900 relative z-[110] focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Đóng menu" : "Mở menu"}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

      </motion.nav>

      {/* Mobile Nav Overlay - Đẩy ra cấp ngoài cùng để không bị giới hạn */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed top-16 left-0 right-0 bottom-0 z-[9997] bg-black/10 backdrop-blur-[1px]"
              aria-label="Đóng menu"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden fixed top-16 left-0 w-full bg-white/95 backdrop-blur-3xl border-b border-emerald-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] overflow-hidden z-[9998] pointer-events-auto"
            >
              <div className="px-6 py-4 flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    type="button"
                    onClick={() => handleMobileScroll(link.href)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="block w-full text-left text-xl font-bold text-emerald-900 hover:text-red-700 active:bg-gray-50 hover:translate-x-2 transition-all duration-300 py-3.5 border-b border-gray-100/50 last:border-0"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ===== Hero / Commitment Section ===== */}
      <div className="relative z-0 pt-20 md:pt-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <section id="commitment" className="py-4 md:py-8 border-b border-gray-100 last:border-0">
            <div className="space-y-4 md:space-y-6">

              {/* ===== Poster Hero ===== */}
              <div className="bg-gradient-to-br from-[#FFFBF0] via-[#FFF8E8] to-[#FFFBF0] rounded-[1.5rem] md:rounded-[2.5rem] p-4 md:p-8 text-center shadow-xl relative overflow-hidden border-b-8 md:border-b-[12px] border-red-600">

                {/* Animated background pattern */}
                <motion.div
                  animate={{ rotate: [12, 14, 12], scale: [1, 1.02, 1] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center"
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Dong_Son_drum_pattern.svg/1024px-Dong_Son_drum_pattern.svg.png"
                    className="w-[150%] max-w-none"
                    alt=""
                  />
                </motion.div>

                <div className="relative z-10 flex flex-col items-center">

                  {/* Profile Image with Soft Light Glow */}
                  <div className="relative mb-8 md:mb-10">
                    {/* Soft glow behind image */}
                    <div className="absolute -inset-6 bg-gradient-to-br from-red-400/20 via-yellow-400/15 to-red-400/20 rounded-full blur-3xl soft-light-bg"></div>

                    <motion.div
                      variants={scaleUp}
                      initial="hidden"
                      animate="visible"
                      custom={0.2}
                      className="relative max-w-[220px]"
                    >
                      <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white ring-1 ring-red-100">
                        <img
                          src="https://raw.githubusercontent.com/thanhhoang1995/thanhhoang1995/main/vu_police.jpg"
                          alt="Đại úy Lê Ngô Hồng Vũ"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://picsum.photos/seed/police/600/800";
                          }}
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* Poster Content Column */}
                  <div className="flex flex-col items-center text-center max-w-4xl w-full">

                    {/* 1. Quốc huy with glow */}
                    <motion.div
                      variants={scaleUp}
                      initial="hidden"
                      animate="visible"
                      custom={0.4}
                      className="relative mb-3"
                    >
                      <div className="absolute -inset-4 bg-gradient-to-br from-yellow-400/20 via-red-400/15 to-yellow-400/20 rounded-full blur-2xl glow-emblem"></div>
                      <img
                        src="/Quoc_Huy_Viet_Nam_Chuan.png"
                        className="w-16 h-16 md:w-20 md:h-20 drop-shadow-lg object-contain relative z-10"
                        alt="Quốc huy Việt Nam"
                      />
                    </motion.div>

                    {/* 2. Tiêu đề phụ */}
                    <motion.h3
                      variants={fadeUp}
                      initial="hidden"
                      animate="visible"
                      custom={0.5}
                      className="text-red-800 font-bold text-xs sm:text-sm md:text-lg uppercase tracking-[0.2em] sm:tracking-[0.4em] mb-2 whitespace-nowrap"
                    >
                      CHƯƠNG TRÌNH HÀNH ĐỘNG
                    </motion.h3>

                    {/* 3. Tiêu đề chính - Shimmer */}
                    <motion.h4
                      variants={slideUp}
                      initial="hidden"
                      animate="visible"
                      custom={0.6}
                      className="text-shimmer font-black text-xl sm:text-4xl md:text-5xl lg:text-7xl mb-4 tracking-tight uppercase px-2 whitespace-nowrap"
                    >
                      ÔNG LÊ NGÔ HỒNG VŨ
                    </motion.h4>

                    {/* Divider Gold */}
                    <motion.div
                      variants={dividerExpand}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false }}
                      custom={0.7}
                      className="w-24 h-0.5 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mb-4 origin-center"
                    ></motion.div>

                    {/* 4. Khối chức vụ */}
                    <motion.div
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false }}
                      custom={0.8}
                      className="space-y-1 text-gray-700 font-bold text-xs md:text-xl uppercase tracking-wide mb-4"
                    >
                      <p>ỦY VIÊN BAN THƯỜNG VỤ ĐẢNG ỦY</p>
                      <p>BÍ THƯ CHI BỘ</p>
                      <p>TRƯỞNG CÔNG AN PHƯỜNG LÂM VIÊN – ĐÀ LẠT</p>
                    </motion.div>

                    {/* Divider */}
                    <motion.div
                      variants={dividerExpand}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false }}
                      custom={0.9}
                      className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent mb-4 origin-center"
                    ></motion.div>

                    {/* 5. Ứng cử viên */}
                    <motion.div
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false }}
                      custom={1.0}
                      className="flex flex-col items-center mb-4 w-full"
                    >
                      <p className="text-red-600 font-bold text-[10px] md:text-xs uppercase tracking-widest mb-1 px-4 py-1 border border-red-600/20 rounded-full">ỨNG CỬ VIÊN</p>
                      <div className="text-red-600 font-black space-y-1 w-full px-2">
                        <p className="text-[13px] sm:text-2xl md:text-3xl lg:text-4xl tracking-tight uppercase leading-tight whitespace-nowrap">
                          ĐẠI BIỂU HĐND PHƯỜNG LÂM VIÊN - ĐÀ LẠT
                        </p>
                        <p className="text-xs sm:text-xl md:text-2xl mt-0.5 opacity-90 uppercase whitespace-nowrap">KHÓA II • NHIỆM KỲ 2026 – 2031</p>
                      </div>
                    </motion.div>

                    {/* Divider */}
                    <motion.div
                      variants={dividerExpand}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false }}
                      custom={1.1}
                      className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent mb-6 origin-center"
                    ></motion.div>

                    {/* 6. Đơn vị bầu cử */}
                    <motion.div
                      variants={scaleUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false }}
                      custom={1.2}
                      className="bg-red-700/5 p-6 md:p-8 rounded-3xl border border-red-700/10 w-full max-w-2xl"
                    >
                      <h5 className="text-red-700 font-black text-xl md:text-3xl tracking-wide mb-4 uppercase">
                        ĐƠN VỊ BẦU CỬ SỐ 01
                      </h5>
                      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-red-800 font-bold text-sm md:text-xl">
                        <span className="flex items-center gap-2">• ĐA THIỆN 1</span>
                        <span className="flex items-center gap-2">• ĐA THIỆN 2</span>
                        <span className="flex items-center gap-2">• PHÙ ĐỔNG THIÊN VƯƠNG</span>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Gradient overlay bottom */}
                <div className="absolute bottom-0 left-0 w-full h-12 md:h-20 bg-gradient-to-t from-red-600/15 to-transparent"></div>
              </div>

              {/* ===== Thông tin ứng cử viên ===== */}
              <motion.div
                id="profile"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-80px" }}
                custom={0}
                className="scroll-mt-20"
              >
                {/* Section Title */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="flex items-center gap-3 mb-6"
                >
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-2.5 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl text-white shadow-lg shadow-emerald-200"
                  >
                    <User size={22} />
                  </motion.div>
                  <h2 className="text-xl md:text-2xl font-bold text-emerald-900 uppercase tracking-tight">Thông tin ứng cử viên</h2>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex-1 h-px bg-gradient-to-r from-emerald-300 to-transparent origin-left"
                  ></motion.div>
                </motion.div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  {[
                    { icon: User, label: "Họ và tên", value: "Lê Ngô Hồng Vũ", highlight: true, color: "from-red-50 to-orange-50", iconColor: "text-red-600 bg-red-100" },
                    { icon: Calendar, label: "Ngày sinh", value: "29/01/1993", color: "from-blue-50 to-indigo-50", iconColor: "text-blue-600 bg-blue-100" },
                    { icon: Home, label: "Quê quán", value: "Phường Đông Ninh Hòa, tỉnh Khánh Hòa", color: "from-amber-50 to-yellow-50", iconColor: "text-amber-600 bg-amber-100" },
                    { icon: MapPin, label: "Nơi ở hiện nay", value: "40 Thánh Tâm, Phường Cam Ly – Đà Lạt, tỉnh Lâm Đồng", color: "from-emerald-50 to-green-50", iconColor: "text-emerald-600 bg-emerald-100" },
                    { icon: BadgeCheck, label: "Chức vụ công tác", value: "Ủy viên Ban thường vụ Đảng ủy, Bí thư chi bộ, Trưởng Công an phường Lâm Viên – Đà Lạt", span: true, color: "from-purple-50 to-fuchsia-50", iconColor: "text-purple-600 bg-purple-100" },
                    { icon: BookOpen, label: "Trình độ học vấn", value: "12/12", color: "from-sky-50 to-cyan-50", iconColor: "text-sky-600 bg-sky-100" },
                    { icon: GraduationCap, label: "Trình độ chuyên môn", value: "Đại học CSND (Điều tra hình sự); Thạc sỹ Luật (Tội phạm học và Phòng ngừa tội phạm)", span: true, color: "from-teal-50 to-emerald-50", iconColor: "text-teal-600 bg-teal-100" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{
                        opacity: 0,
                        y: 30,
                        scale: 0.95
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        scale: 1
                      }}
                      viewport={{ once: false, margin: "-30px" }}
                      transition={{
                        duration: 0.5,
                        delay: 0.08 * i,
                        ease: [0.25, 0.46, 0.45, 0.94]
                      }}
                      whileHover={{
                        y: -6,
                        scale: 1.02,
                        boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(16, 185, 129, 0.1)",
                        transition: { duration: 0.3 }
                      }}
                      className={`${item.span ? 'md:col-span-2' : ''} bg-gradient-to-br ${item.color} rounded-2xl p-4 md:p-5 border border-white/80 shadow-sm group cursor-default relative overflow-hidden`}
                    >
                      {/* Subtle shine overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700 pointer-events-none"></div>

                      <div className="relative z-10 flex items-start gap-3 md:gap-4">
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: -10 }}
                          transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          className={`p-2 md:p-2.5 rounded-xl ${item.iconColor} flex-shrink-0 shadow-sm`}
                        >
                          <item.icon size={18} className="md:w-5 md:h-5" />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider mb-0.5 md:mb-1">{item.label}</p>
                          <p className={`text-sm md:text-lg font-semibold leading-relaxed ${item.highlight ? 'text-red-700 uppercase text-base md:text-xl font-black' : 'text-gray-800'}`}>
                            {item.value}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* ===== Lời chào quy mô lớn ===== */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-80px" }}
                custom={0.2}
                whileHover={{
                  y: -5,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(16, 185, 129, 0.05)",
                  transition: { duration: 0.4, ease: "easeOut" }
                }}
                className="mt-8 md:mt-12 p-8 md:p-16 bg-gradient-to-b from-white to-emerald-50/30 rounded-[2rem] border border-emerald-100 shadow-xl shadow-emerald-900/5 relative overflow-hidden group cursor-default"
              >
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-400 opacity-80"></div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                  whileInView={{ opacity: 0.04, scale: 1, rotate: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="absolute -top-10 -left-10 text-emerald-900 pointer-events-none group-hover:opacity-[0.06] transition-opacity duration-500"
                >
                  <Quote size={200} strokeWidth={1} />
                </motion.div>

                {/* Content */}
                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="w-16 h-16 md:w-20 md:h-20 bg-emerald-100/50 rounded-full flex items-center justify-center mb-8 text-emerald-600 ring-8 ring-white shadow-sm"
                  >
                    <Quote size={32} className="md:w-10 md:h-10" />
                  </motion.div>

                  <p className="text-gray-700 leading-relaxed md:leading-[2.2] text-lg md:text-[22px] font-medium tracking-wide">
                    "Lời đầu tiên tôi xin gửi đến các đồng chí Lãnh đạo cấp ủy chính quyền địa phương và toàn thể quý vị cử tri lời chào trân trọng, lời chúc sức khỏe, hạnh phúc và thành công. Tôi xin chân thành cảm ơn Ủy ban bầu cử phường, UBMTTQ Việt Nam phường và cử tri nơi công tác, cư trú đã tin tưởng tín nhiệm giới thiệu tôi tham gia ứng cử đại biểu HĐND phường Lâm Viên - Đà Lạt nhiệm kỳ 2026-2031 tại đơn vị bầu cử số 1."
                  </p>

                  <div className="h-px w-24 bg-gradient-to-r from-transparent via-emerald-200 to-transparent my-8"></div>

                  <p className="text-gray-800 leading-relaxed md:leading-[2.2] text-lg md:text-[22px] font-medium tracking-wide">
                    "Đây là niềm tự hào, vinh dự lớn lao và cũng là trách nhiệm to lớn đối với bản thân tôi trong thực hiện chức trách nhiệm vụ được giao với khẩu hiệu hành động
                    <br className="hidden md:block" />
                    <span className="block mt-3 md:mt-4 mx-2 text-xl md:text-3xl text-red-700 font-black uppercase tracking-wider relative group-hover:text-red-600 transition-colors duration-300 drop-shadow-[0_0_15px_rgba(220,38,38,0.2)]">
                      "Vì nước quên thân,
                      <br />
                      Vì dân phục vụ"
                    </span>
                    <br className="hidden md:block" />
                    <span className="block mt-2 md:mt-3 text-base md:text-xl text-gray-500">gắn với phong trào thi đua 3 nhất trong lực lượng CAND</span>
                    <span className="block mt-2 md:mt-3 text-emerald-800 font-extrabold uppercase tracking-widest text-lg md:text-2xl drop-shadow-[0_0_10px_rgba(52,211,153,0.3)]">
                      "Kỷ luật nhất
                      <br />
                      Trung thành nhất
                      <br />
                      Gần dân nhất"
                    </span>
                  </p>
                </div>
              </motion.div>

              {/* ===== Tiểu sử (Timeline) ===== */}
              <motion.div
                id="experience"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-80px" }}
                custom={0}
                className="scroll-mt-20"
              >
                {/* Section Title */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="flex items-center gap-3 mb-8 md:mb-12"
                >
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-2.5 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-xl text-white shadow-lg shadow-emerald-200"
                  >
                    <Briefcase size={22} />
                  </motion.div>
                  <h2 className="text-xl md:text-3xl font-bold text-emerald-900 uppercase tracking-tight">Tóm tắt quá trình công tác</h2>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex-1 h-px bg-gradient-to-r from-emerald-300 to-transparent origin-left"
                  ></motion.div>
                </motion.div>

                <div className="relative pl-4 md:pl-8">
                  {/* Dòng Line dọc Timeline */}
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="absolute left-[27px] md:left-[51px] top-4 bottom-4 w-1 bg-gradient-to-b from-emerald-500 via-emerald-300 to-emerald-500 origin-top rounded-full opacity-30"
                  ></motion.div>

                  <div className="space-y-8 md:space-y-12">
                    {/* Mục 1: Công tác chuyên môn */}
                    <motion.div
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, margin: "-50px" }}
                      custom={0.1}
                      className="relative pl-12 md:pl-20 group"
                    >
                      <div className="absolute left-0 top-1 md:top-2 w-10 h-10 md:w-14 md:h-14 bg-white border-4 border-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-md group-hover:scale-110 group-hover:border-emerald-300 group-hover:text-emerald-700 transition-all duration-300 z-10">
                        <Shield size={20} className="md:w-6 md:h-6" />
                      </div>
                      <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-l-4 border-l-emerald-500">
                        <h4 className="text-lg md:text-2xl font-bold text-emerald-900 mb-3 md:mb-4 uppercase tracking-wide">Công tác chuyên môn (CAND)</h4>
                        <ul className="space-y-2 md:space-y-3 text-base md:text-xl text-gray-700 leading-relaxed font-medium">
                          <li className="flex gap-2"><span className="text-emerald-500 mt-1">•</span> Đã từng công tác tại Phòng Cảnh sát điều tra tội phạm về tham nhũng, kinh tế, buôn lậu Công an tỉnh Lâm Đồng.</li>
                          <li className="flex gap-2"><span className="text-emerald-500 mt-1">•</span> Phó Đội trưởng Đội Cảnh sát kinh tế Công an TP. Đà Lạt.</li>
                          <li className="flex gap-2"><span className="text-emerald-500 mt-1">•</span> Phó Trưởng Công an huyện Đơn Dương.</li>
                          <li className="flex gap-2"><span className="text-emerald-500 mt-1">•</span> Phó Trưởng phòng Cảnh sát điều tra tội phạm về tham nhũng, kinh tế, buôn lậu và môi trường Công an tỉnh.</li>
                          <li className="flex gap-2"><span className="text-emerald-500 mt-1">•</span> Hiện nay: Trưởng Công an phường Lâm Viên - Đà Lạt.</li>
                        </ul>
                      </div>
                    </motion.div>

                    {/* Mục 2: Công tác Đảng, Đoàn */}
                    <motion.div
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, margin: "-50px" }}
                      custom={0.3}
                      className="relative pl-12 md:pl-20 group"
                    >
                      <div className="absolute left-0 top-1 md:top-2 w-10 h-10 md:w-14 md:h-14 bg-white border-4 border-red-100 rounded-full flex items-center justify-center text-red-600 shadow-md group-hover:scale-110 group-hover:border-red-300 group-hover:text-red-700 transition-all duration-300 z-10">
                        <Flag size={20} className="md:w-6 md:h-6" />
                      </div>
                      <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-l-4 border-l-red-500">
                        <h4 className="text-lg md:text-2xl font-bold text-red-800 mb-3 md:mb-4 uppercase tracking-wide">Công tác Đảng, Đoàn thể</h4>
                        <ul className="space-y-2 md:space-y-3 text-base md:text-xl text-gray-700 leading-relaxed font-medium">
                          <li className="flex gap-2"><span className="text-red-500 mt-1">•</span> Ủy viên Ban Thường vụ Tỉnh đoàn.</li>
                          <li className="flex gap-2"><span className="text-red-500 mt-1">•</span> Ủy viên Ban Chấp hành Đảng bộ Công an tỉnh.</li>
                          <li className="flex gap-2"><span className="text-red-500 mt-1">•</span> Bí thư Đoàn Thanh niên, Trưởng Ban Thanh niên Công an tỉnh.</li>
                          <li className="flex gap-2"><span className="text-red-500 mt-1">•</span> Hiện nay: Ủy viên Ban Thường vụ Đảng ủy phường, Bí thư Chi bộ Công an phường.</li>
                        </ul>
                      </div>
                    </motion.div>

                    {/* Mục 3: Khen thưởng */}
                    <motion.div
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, margin: "-50px" }}
                      custom={0.5}
                      className="relative pl-12 md:pl-20 group"
                    >
                      <div className="absolute left-0 top-1 md:top-2 w-10 h-10 md:w-14 md:h-14 bg-white border-4 border-amber-100 rounded-full flex items-center justify-center text-amber-500 shadow-md group-hover:scale-110 group-hover:border-amber-300 group-hover:text-amber-600 transition-all duration-300 z-10">
                        <Medal size={20} className="md:w-6 md:h-6" />
                      </div>
                      <div className="bg-gradient-to-br from-white to-amber-50/30 p-5 md:p-8 rounded-2xl md:rounded-3xl border border-amber-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-l-4 border-l-amber-400">
                        <h4 className="text-lg md:text-2xl font-bold text-amber-700 mb-3 md:mb-4 uppercase tracking-wide">Khen thưởng tiêu biểu</h4>
                        <ul className="space-y-2 md:space-y-3 text-base md:text-xl text-gray-700 leading-relaxed font-medium">
                          <li className="flex gap-2 items-start"><Star className="text-amber-400 mt-1 flex-shrink-0 w-4 h-4 md:w-5 md:h-5" /> Trưởng thành Chiến sĩ thi đua toàn lực lượng Công an nhân dân năm 2023.</li>
                          <li className="flex gap-2 items-start"><Star className="text-amber-400 mt-1 flex-shrink-0 w-4 h-4 md:w-5 md:h-5" /> Huy chương Chiến sĩ vẻ vang hạng Ba.</li>
                          <li className="flex gap-2 items-start"><Star className="text-amber-400 mt-1 flex-shrink-0 w-4 h-4 md:w-5 md:h-5" /> 05 Bằng khen của Bộ trưởng Bộ Công an.</li>
                          <li className="flex gap-2 items-start"><Star className="text-amber-400 mt-1 flex-shrink-0 w-4 h-4 md:w-5 md:h-5" /> 02 Bằng khen của Chủ tịch UBND tỉnh Lâm Đồng.</li>
                          <li className="flex gap-2 items-start"><Star className="text-amber-400 mt-1 flex-shrink-0 w-4 h-4 md:w-5 md:h-5" /> 01 Bằng khen của Trung ương Đoàn Thanh niên Cộng sản Hồ Chí Minh.</li>
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* ===== Cam kết header ===== */}
              <motion.div
                id="action-plan"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-80px" }}
                className="text-center scroll-mt-20 mt-12 md:mt-20 mb-8 md:mb-12 flex flex-col items-center"
              >
                <motion.div
                  variants={scaleUp}
                  className="w-16 h-16 md:w-20 md:h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4 shadow-sm"
                >
                  <Target size={32} strokeWidth={2.5} className="md:w-10 md:h-10" />
                </motion.div>

                <motion.h2
                  variants={slideUp}
                  custom={0.1}
                  className="text-2xl md:text-4xl font-black text-emerald-900 uppercase tracking-tight mb-4"
                >
                  Chương trình hành động
                </motion.h2>

                <motion.div
                  variants={dividerExpand}
                  custom={0.2}
                  className="w-24 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mb-6 origin-center"
                ></motion.div>

                <motion.p
                  variants={fadeUp}
                  custom={0.3}
                  className="text-gray-600 font-medium text-base md:text-xl leading-relaxed max-w-3xl px-4 italic"
                >
                  "Nếu được cử tri tín nhiệm bầu cử đại biểu Hội đồng nhân dân phường Lâm Viên - Đà Lạt nhiệm kỳ 2026-2031, tôi xin cam kết tập trung thực hiện các nội dung sau:"
                </motion.p>
              </motion.div>

              {/* ===== Action Plan Grid ===== */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
                {[
                  { num: "01", icon: Scale, title: "Thực hiện nghiêm túc chức năng, nhiệm vụ của đại biểu HĐND", desc: "Tích cực phát huy vai trò, trách nhiệm của đại biểu dân cử trong thảo luận, góp ý và chất vấn các vấn đề cử tri quan tâm. Chủ động nghiên cứu kỹ văn bản, tài liệu trước kỳ họp, lắng nghe và tập hợp ý kiến phản ánh của nhân dân để bảo đảm các nghị quyết sát thực tiễn, khả thi." },
                  { num: "02", icon: Users2, title: "Gắn bó chặt chẽ với cử tri", desc: "Gần dân nhất, sâu sát, lắng nghe nhân dân để phục vụ tốt nhất. Giữ mối liên hệ mật thiết với cử tri; dành nhiều thời gian gặp gỡ, tiếp xúc, tìm hiểu tâm tư nguyện vọng chính đáng của người dân để phản ánh kịp thời đến HĐND và các cơ quan có thẩm quyền." },
                  { num: "03", icon: Eye, title: "Tăng cường giám sát các lĩnh vực cử tri quan tâm", desc: "Quyết liệt đôn đốc, giám sát việc giải quyết kiến nghị của người dân. Tập trung vào các lĩnh vực: ANTT, an sinh xã hội, trật tự đô thị, môi trường, y tế, giáo dục. Đấu tranh phòng chống tham nhũng, lãng phí, tiêu cực. Thúc đẩy tiến độ các dự án hạ tầng và phòng chống tội phạm trộm cắp." },
                  { num: "04", icon: TrendingUp, title: "Đóng góp xây dựng chính sách phát triển bền vững", desc: "Đề xuất tháo gỡ \"rào cản\", \"điểm nghẽn\" trong phát triển kinh tế - xã hội. Tham mưu thu hút đầu tư, đẩy mạnh đổi mới sáng tạo và chuyển đổi số. Phát triển thương mại, dịch vụ, du lịch chất lượng cao gắn với kinh tế đêm. Nâng cao giá trị nông nghiệp và bảo vệ môi trường." },
                ].map((item, index) => (
                  <motion.div
                    key={item.num}
                    initial={{
                      opacity: 0,
                      x: index % 2 === 0 ? -40 : 40,
                      scale: 0.9,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      scale: 1,
                    }}
                    viewport={{ once: false, margin: "-50px" }}
                    transition={{
                      duration: 0.7,
                      delay: 0.1 * index,
                      ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    whileHover={{
                      y: -8,
                      boxShadow: "0 20px 40px -15px rgba(16, 185, 129, 0.2)",
                      transition: { duration: 0.3 }
                    }}
                    className="p-6 md:p-10 bg-white rounded-3xl md:rounded-[2rem] border-2 border-transparent hover:border-emerald-100 shadow-lg shadow-gray-100/50 group relative overflow-hidden flex flex-col h-full"
                  >
                    {/* Top Accent Gradient */}
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-100 via-emerald-400 to-emerald-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Background number watermark */}
                    <div className="absolute -top-4 -right-2 text-[120px] font-black text-gray-50 leading-none pointer-events-none select-none group-hover:text-emerald-50/50 transition-colors duration-500">
                      {item.num}
                    </div>

                    <div className="relative z-10 flex flex-col h-full">
                      {/* Icon & Title Row */}
                      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:items-start mb-4 md:mb-6">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: -10 }}
                          transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:from-emerald-600 group-hover:to-emerald-800 group-hover:text-white transition-all duration-300"
                        >
                          <item.icon size={28} className="md:w-8 md:h-8" />
                        </motion.div>
                        <div className="mt-1 md:mt-2">
                          <h4 className="text-xl md:text-[22px] font-bold text-emerald-950 leading-tight group-hover:text-emerald-700 transition-colors duration-300">
                            {item.title}
                          </h4>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="relative z-10 text-gray-600 leading-[1.8] text-base md:text-[17px] text-justify font-medium mt-auto border-t border-gray-100 pt-4 md:pt-6">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* ===== Nhiệm vụ trọng tâm ===== */}
              <motion.div
                id="core-tasks"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-80px" }}
                custom={0}
                className="mt-12 md:mt-20 scroll-mt-20"
              >
                {/* Section Header */}
                <div className="flex flex-col items-center mb-8 md:mb-12 text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-3 bg-emerald-100 rounded-2xl text-emerald-700 mb-4 shadow-sm"
                  >
                    <ShieldCheck size={32} strokeWidth={2} />
                  </motion.div>
                  <motion.h3
                    variants={slideUp}
                    className="text-2xl md:text-3xl font-black text-emerald-900 uppercase tracking-tight"
                  >
                    Nhiệm vụ trọng tâm CAND
                  </motion.h3>
                  <motion.div
                    variants={dividerExpand}
                    className="w-20 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent mt-4"
                  ></motion.div>
                </div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
                >
                  {[
                    {
                      title: "04 Nhiệm vụ trọng tâm",
                      icon: Target,
                      desc: "Tập trung xây dựng lực lượng",
                      color: "from-emerald-50 to-white",
                      iconColor: "text-emerald-600",
                      iconBg: "bg-emerald-100",
                      borderColor: "hover:border-emerald-300",
                      items: ["Gương mẫu, đi đầu thực hiện chủ trương.", "Ứng dụng KHCN, chuyển đổi số.", "Đổi mới tư duy sang \"phục vụ\".", "Xây dựng Công an phường vững mạnh."]
                    },
                    {
                      title: "An ninh trật tự",
                      icon: ShieldCheck,
                      desc: "Bảo vệ cuộc sống bình yên",
                      color: "from-blue-50 to-white",
                      iconColor: "text-blue-600",
                      iconBg: "bg-blue-100",
                      borderColor: "hover:border-blue-300",
                      items: ["Kéo giảm tội phạm hàng năm.", "Hạn chế tai nạn giao thông, cháy nổ.", "Xây dựng phường không ma túy.", "Đảm bảo an toàn từng con đường."]
                    },
                    {
                      title: "Cải cách hành chính",
                      icon: CheckCircle2,
                      desc: "Vì nhân dân phục vụ",
                      color: "from-amber-50 to-white",
                      iconColor: "text-amber-600",
                      iconBg: "bg-amber-100",
                      borderColor: "hover:border-amber-300",
                      items: ["Chuyển đổi số trong giải quyết TTHC.", "Phục vụ người dân tốt nhất, nhanh nhất.", "Công khai, minh bạch quy trình."]
                    }
                  ].map((section, si) => (
                    <motion.div
                      key={si}
                      variants={staggerItem}
                      whileHover={{
                        y: -10,
                        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
                        transition: { duration: 0.3 }
                      }}
                      className={`bg-gradient-to-b ${section.color} p-6 md:p-8 rounded-3xl border border-gray-100 ${section.borderColor} shadow-sm group transition-colors duration-300 relative overflow-hidden`}
                    >
                      {/* Thẻ Header */}
                      <div className="flex flex-col items-center text-center pb-6 border-b border-gray-200/60 mb-6 relative z-10">
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          className={`w-16 h-16 rounded-2xl ${section.iconBg} ${section.iconColor} flex flex-col items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300`}
                        >
                          <section.icon size={32} strokeWidth={2} />
                        </motion.div>
                        <h4 className="font-black text-gray-900 uppercase text-lg md:text-xl tracking-wide mb-1 flex items-center gap-2">
                          {section.title}
                        </h4>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">{section.desc}</p>
                      </div>

                      {/* Danh sách Bullet Points */}
                      <ul className="text-base md:text-[17px] text-gray-700 space-y-3 font-medium relative z-10">
                        {section.items.map((item, ii) => (
                          <motion.li
                            key={ii}
                            initial={{ opacity: 0, x: -15 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false }}
                            transition={{ delay: 0.1 * ii + 0.1 * si, duration: 0.4, type: "spring", stiffness: 100 }}
                            className="flex items-start gap-3 group/item"
                          >
                            <span className="mt-1 flex-shrink-0">
                              <ChevronRight size={18} className={`${section.iconColor} opacity-70 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all duration-300`} />
                            </span>
                            <span className="leading-snug">{item}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {/* Trang trí góc dưới cùng mờ */}
                      <div className="absolute -bottom-6 -right-6 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none">
                        <section.icon size={150} />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </section>
        </div>
      </div>

      {/* ===== Closing / Thanks Section ===== */}
      {/* ===== Lời kết & Tri ân (Closing Section) ===== */}
      <main className="pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <motion.section
            id="thanks"
            variants={scaleUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-50px" }}
            custom={0}
            whileHover={{
              y: -5,
              boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.15), 0 0 0 1px rgba(16, 185, 129, 0.05)",
              transition: { duration: 0.4, ease: "easeOut" }
            }}
            className="mt-8 md:mt-12 bg-gradient-to-br from-white via-white to-emerald-50/50 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 border border-emerald-100 shadow-xl relative overflow-hidden scroll-mt-20 group cursor-default text-center"
          >
            {/* Top decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute top-0 left-0 right-0 h-1.5 md:h-2 bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-400 origin-left"
            ></motion.div>

            {/* Decorative Quote Mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
              whileInView={{ opacity: 0.03, scale: 1, rotate: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute top-10 right-10 text-emerald-900 pointer-events-none group-hover:opacity-[0.05] transition-opacity duration-500"
            >
              <Quote size={180} strokeWidth={1} className="rotate-180" />
            </motion.div>

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
              <motion.h3
                variants={slideUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                custom={0.1}
                className="text-2xl md:text-3xl font-bold text-emerald-900 mb-8 md:mb-10 w-full flex items-center justify-center gap-4"
              >
                <span className="h-px w-10 md:w-16 bg-gradient-to-r from-transparent to-emerald-300"></span>
                Kính thưa quý cử tri!
                <span className="h-px w-10 md:w-16 bg-gradient-to-l from-transparent to-emerald-300"></span>
              </motion.h3>

              <div className="space-y-6 md:space-y-8 text-gray-700 leading-relaxed md:leading-[2.2] text-lg md:text-[22px] font-medium tracking-wide">
                <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false }} custom={0.2}>
                  "Tôi xin cam kết sẽ nỗ lực hết sức mình để thực hiện đầy đủ trách nhiệm của người đại biểu dân cử, giữ mối liên hệ thường xuyên với cử tri; phản ánh trung thực, kịp thời ý kiến, kiến nghị của nhân dân; tích cực tham gia thảo luận, quyết định và giám sát các vấn đề quan trọng của địa phương."
                </motion.p>
                <div className="h-px w-16 bg-gradient-to-r from-transparent via-emerald-200 to-transparent my-6 mx-auto"></div>
                <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false }} custom={0.3}>
                  "Tôi mong nhận được sự tín nhiệm, ủng hộ của cử tri và tiếp tục nhận được sự theo dõi, giám sát, góp ý của cử tri; coi đó là động lực để không ngừng hoàn thiện bản thân và thực hiện tốt nhiệm vụ được giao."
                </motion.p>
                <motion.p
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  custom={0.5}
                  className="font-bold text-emerald-800 text-xl md:text-2xl mt-8 md:mt-10"
                >
                  Kính chúc quý vị đại biểu và bà con cử tri mạnh khỏe, hạnh phúc và thành công.
                </motion.p>
              </div>

              {/* Signature Section */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                custom={0.7}
                className="mt-12 md:mt-16 w-full flex flex-col items-center justify-center relative"
              >
                <div className="w-full flex justify-center mb-10 text-emerald-200/50 group-hover:text-emerald-300/50 transition-colors duration-500">
                  <Star size={32} />
                </div>

                <p className="text-sm md:text-lg uppercase tracking-[0.3em] font-bold text-gray-400 mb-4 truncate text-center w-full">Trân trọng cảm ơn</p>
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.9, duration: 0.8, type: "spring" }}
                  className="text-center"
                >
                  <p className="text-3xl md:text-5xl font-black text-emerald-950 tracking-tight uppercase relative inline-block group-hover:text-emerald-800 transition-colors duration-300">
                    Lê Ngô Hồng Vũ
                    <span className="absolute -bottom-2 md:-bottom-3 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </motion.section>
        </div>
      </main>

    </div>
  );
}
