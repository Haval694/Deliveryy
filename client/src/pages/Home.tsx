import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Eye,
  Languages,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

type Language = "ku" | "ar";

type CopyBlock = {
  nav: { services: string; contact: string; location: string };
  hero: {
    title: string;
    highlight: string;
    body: string;
    primary: string;
    secondary: string;
    social: string;
  };
  trust: { title: string; body: string };
  features: Array<{ title: string; body: string }>;
  services: { eyebrow: string; marker: string; cards: Array<{ title: string; body: string[] }> };
  contact: { eyebrow: string; title: string; body: string; phoneLabel: string; locationLabel: string; locationValue: string };
  social: { eyebrow: string; title: string; body: string };
  footer: { line: string; temporary: string; rights: string };
  theme: { light: string; dark: string };
  languageLabel: string;
};

const content: Record<Language, CopyBlock> = {
  ku: {
    nav: { services: "خزمەتگوزارییەکانمان", contact: "پەیوەندی", location: "شوێنمان" },
    hero: {
      title: "گەیاندنی خێرا،",
      highlight: "بە متمانەی تەواو",
      body: "گەیاندنی خێرا و سەلامەتی پۆستەکانتان — لە دەستمانەوە تا دەرگاکەتان.",
      primary: "پەیوەندیمان پێوە بکە",
      secondary: "شوێنمان ببینە",
      social: "لەگەڵمان ببە",
    },
    trust: { title: "ساده، خێرا، پشتپێبەستراو", body: "هەر پۆستێک بە چاودێرییەکی ورد دەگاتە شوێنی خۆی." },
    features: [
      { title: "گەیاندنی خێرا", body: "کاتتان بۆ گرنگە؛ ئێمەش بەوە دەزانین." },
      { title: "سەلامەتی پۆست", body: "پۆستەکەت بە وریایی و پارێزراوی دەگوازینەوە." },
      { title: "پەیوەندیی ئاسان", body: "لە هەر کاتێکدا لە نزیکیتانین." },
    ],
    services: { eyebrow: "خزمەتگوزارییەکانمان", marker: "گەیاندنی نایاب", cards: [
      { title: "گواستنەوەی کالاکانتان", body: ["هاوبەشی سەرەکیی ئێوەین بۆ گەیاندنی سەرجەم کاڵا و پۆستەکانتان بە خێراترین کات بۆ هەموو شارەکانی کوردستان و عێراق.", "پۆست و کاڵاکانتان بە متمانە و سەلامەتی دەگەیەنینە دەستی کڕیارەکانتان لە سەرتاسەری کوردستان و عێراق."] },
      { title: "پشتگیری و چاودێریی پۆستەکان", body: ["بەدواداچوونی ورد بۆ هەموو پۆستەکان و وەڵامدانەوەی خێرای کڕیار و خاوەن فرۆشگاکان لە هەموو قۆناغەکانی گەیاندندا."] },
    ] },
    contact: { eyebrow: "پەیوەندی", title: "ئامادەین بۆ یارمەتیدان.", body: "بۆ ناردن، پرسیار یان بەدواداچوونی پۆستەکەت، ڕاستەوخۆ پەیوەندیمان پێوە بکە.", phoneLabel: "ژمارەی پەیوەندی", locationLabel: "شوێنی کۆمپانیا", locationValue: "هەولێر، عێراق" },
    social: { eyebrow: "لەگەڵمان بە", title: "لە تۆڕە کۆمەڵایەتییەکانمان بەدوام بە.", body: "نوێترین هەواڵ و زانیارییەکان لەوێ دەبینیت." },
    footer: { line: "هەر گەیاندنێک، بە دڵنیایی.", temporary: "ژمارەکە کاتییە و دەتوانیت دواتر دەستی تێوەربدەیت.", rights: "Super delivery. هەموو مافەکان پارێزراون." },
    theme: { light: "ڕووناکی", dark: "تاریکی" },
    languageLabel: "زمان",
  },
  ar: {
    nav: { services: "خدماتنا", contact: "تواصل معنا", location: "موقعنا" },
    hero: {
      title: "توصيل سريع،",
      highlight: "بثقة كاملة",
      body: "توصيل سريع وآمن لطرودكم — من أيدينا إلى بابكم.",
      primary: "تواصل معنا",
      secondary: "اكتشف موقعنا",
      social: "تابعنا",
    },
    trust: { title: "بسيط، سريع، موثوق", body: "كل طرد يصل إلى مكانه بعناية ومتابعة دقيقة." },
    features: [
      { title: "توصيل سريع", body: "وقتك مهم، ونحن نعرف ذلك جيداً." },
      { title: "أمان الطرد", body: "ننقل طردك بعناية وحماية تامة." },
      { title: "تواصل سهل", body: "نحن قريبون منك في أي وقت." },
    ],
    services: { eyebrow: "خدماتنا", marker: "توصيل استثنائي", cards: [
      { title: "نقل بضائعكم", body: ["شريككم الأساسي لتوصيل جميع بضائعكم وطرودكم بأسرع وقت إلى جميع مدن كردستان والعراق.", "نوصل طرودكم وبضائعكم بثقة وأمان إلى أيدي عملائكم في جميع أنحاء كردستان والعراق."] },
      { title: "دعم ومتابعة الطرود", body: ["متابعة دقيقة لجميع الطرود واستجابة سريعة للعملاء وأصحاب المتاجر في كل مراحل التوصيل."] },
    ] },
    contact: { eyebrow: "تواصل معنا", title: "نحن هنا لمساعدتك.", body: "لإرسال طرد، طرح سؤال أو متابعة شحنتك، تواصل معنا مباشرة.", phoneLabel: "رقم التواصل", locationLabel: "موقع الشركة", locationValue: "أربيل، العراق" },
    social: { eyebrow: "تابعنا على", title: "كن قريباً من أخبارنا.", body: "ستجد آخر الأخبار والمعلومات على حساباتنا." },
    footer: { line: "كل توصيل، بثقة.", temporary: "الرقم مؤقت ويمكن تعديله لاحقاً.", rights: "Super delivery. جميع الحقوق محفوظة." },
    theme: { light: "فاتح", dark: "داكن" },
    languageLabel: "اللغة",
  },
};

const phoneNumber = "+964 750 208 6069";
const phoneHref = "tel:+9647502086069";

const socialLinks = [
  { label: "TikTok", href: "https://www.tiktok.com/@super_delivery1", icon: "https://cdn.simpleicons.org/tiktok/ffffff", className: "tiktok" },
  { label: "Instagram", href: "https://www.instagram.com/super.delivery1/", icon: "https://cdn.simpleicons.org/instagram/ffffff", className: "instagram" },
  { label: "WhatsApp", href: "https://wa.me/9647502086069", icon: "https://cdn.simpleicons.org/whatsapp/ffffff", className: "whatsapp" },
];

const featureIcons = [Zap, ShieldCheck, MessageCircle];

function BrandLogo({ className = "" }: { className?: string }) {
  return <img className={`brand-logo ${className}`} src="/logo-super-delivery.png" alt="Super Delivery logo" />;
}

function SocialIcon({ label, icon }: { label: string; icon: string }) {
  return <img src={icon} alt={`${label} logo`} loading="lazy" />;
}

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem("postgo-language") as Language) || "ku");
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const t = useMemo(() => content[language], [language]);
  const isArabic = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language === "ku" ? "ku" : "ar";
    document.documentElement.dir = "rtl";
    localStorage.setItem("postgo-language", language);
  }, [language]);

  return (
    <div className="site-shell" dir="rtl">
      <div className="ambient-glow ambient-glow-one" />
      <div className="ambient-glow ambient-glow-two" />
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Super delivery home">
            <BrandLogo className="brand-logo-header" />
            <span className="brand-type"><strong>Super</strong><em>delivery</em><small>fast &amp; trusted</small></span>
          </a>
          <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            <a href="#services" onClick={() => setMenuOpen(false)}>{t.nav.services}</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>{t.nav.contact}</a>
            <span className="desktop-nav-location">{t.nav.location}</span>
          </nav>
          <div className="header-actions">
            <div className={`language-switcher ${languageOpen ? "is-open" : ""}`}>
              <button className="language-trigger" onClick={() => setLanguageOpen((open) => !open)} aria-label={t.languageLabel} aria-expanded={languageOpen}>
                <Languages size={15} aria-hidden="true" />
                <span>{language === "ku" ? "کوردی" : "العربية"}</span>
                <ChevronDown size={13} aria-hidden="true" />
              </button>
              <div className="language-menu" role="menu">
                <button className={language === "ku" ? "active" : ""} onClick={() => { setLanguage("ku"); setLanguageOpen(false); }} role="menuitem"><b>KU</b><span>کوردی</span>{language === "ku" && <Check size={13} />}</button>
                <button className={language === "ar" ? "active" : ""} onClick={() => { setLanguage("ar"); setLanguageOpen(false); }} role="menuitem"><b>ع</b><span>العربية</span>{language === "ar" && <Check size={13} />}</button>
              </div>
            </div>
            <button className="icon-button" onClick={toggleTheme} aria-label={theme === "light" ? t.theme.dark : t.theme.light} title={theme === "light" ? t.theme.dark : t.theme.light}>
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Menu" aria-expanded={menuOpen}>
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy reveal-up">
              <h1>{t.hero.title}<br /><span>{t.hero.highlight}</span></h1>
              <p className="hero-body">{t.hero.body}</p>
              <div className="hero-actions">
                <a className="button button-primary" href={phoneHref}>{t.hero.primary}<ArrowUpLeft size={18} /></a>
                <span className="button button-secondary button-disabled"><MapPin size={17} />{t.hero.secondary}</span>
                <a className="button button-social" href="#social">{t.hero.social}</a>
              </div>
              <div className="hero-proof"><ShieldCheck size={21} /><span>{t.trust.body}</span></div>
            </div>

          </div>
          <div className="scroll-note"><span />scroll to explore</div>
        </section>

        <section className="trust-strip">
          <div className="container trust-inner"><div className="trust-heading"><ShieldCheck size={21} /><div><strong>{t.trust.title}</strong><span>{t.trust.body}</span></div></div>{t.features.map((feature, index) => { const FeatureIcon = featureIcons[index]; return <div className="mini-feature" key={feature.title}><span className="feature-icon"><FeatureIcon size={17} /></span><div><strong>{feature.title}</strong><small>{feature.body}</small></div></div>; })}</div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="container services-layout">
            <div className="section-marker"><span className="marker-line" /><span>{t.services.marker}</span></div>
            <div className="services-heading"><div className="services-heading-title"><span className="eyebrow-dot" />{t.services.eyebrow}</div></div>
            <div className="service-cards">{t.services.cards.map((service, index) => { const ServiceIcon = index === 0 ? Truck : Eye; return <article className="service-card" key={service.title}><div className="service-card-top"><span className="service-icon"><ServiceIcon size={22} /></span></div><h3>{service.title}</h3><div className="service-copy">{service.body.map((line) => <p key={line}>• {line}</p>)}</div></article>; })}</div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy"><div className="eyebrow"><span className="eyebrow-dot" />{t.contact.eyebrow}</div><h2>{t.contact.title}</h2><p>{t.contact.body}</p><div className="contact-links"><a className="contact-link" href={phoneHref}><span className="contact-icon"><Phone size={18} /></span><span><small>{t.contact.phoneLabel}</small><strong>{phoneNumber}</strong></span><ArrowUpRight size={17} /></a><div className="contact-link"><span className="contact-icon"><MapPin size={18} /></span><span><small>{t.contact.locationLabel}</small><strong>{t.contact.locationValue}</strong></span></div></div></div>
            <div className="contact-card"><div className="contact-card-grid" /><div className="contact-card-content"><h3>{t.contact.locationLabel}</h3><p>{t.contact.locationValue}</p><span className="map-button button-disabled">{t.hero.secondary}</span></div><div className="map-pin-large"><MapPin size={35} /></div></div>
          </div>
        </section>

        <section className="social-section section-pad" id="social">
          <div className="container social-layout"><div><div className="eyebrow"><span className="eyebrow-dot" />{t.social.eyebrow}</div><h2>{t.social.title}</h2><p>{t.social.body}</p><span className="social-signature">Super delivery / social</span></div><div className="social-links">{socialLinks.map((social, index) => <a className={`social-card ${social.className}`} key={social.label} href={social.href} target="_blank" rel="noreferrer"><span className="social-number">0{index + 1}</span><span className="social-logo"><SocialIcon label={social.label} icon={social.icon} /></span><strong>{social.label}</strong><ArrowUpLeft size={19} /></a>)}</div></div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="#top"><BrandLogo className="brand-logo-footer" /><span className="brand-type"><strong>Super</strong><em>delivery</em></span></a><div className="footer-center"><strong>{t.footer.line}</strong><span>{t.footer.temporary}</span></div><span className="footer-right">{t.footer.rights}</span></div></footer>
    </div>
  );
}
