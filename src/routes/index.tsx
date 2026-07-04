import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import logo from "@/assets/logo.png";
import pattern from "@/assets/pattern.png";
import hero from "@/assets/hero.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import wipeBlue from "@/assets/Blue_Wipes.png.asset.json";
import wipeGreen from "@/assets/Green_Wipes.png.asset.json";
import wipeKids from "@/assets/Kids_Wipes.png.asset.json";
import wipePink from "@/assets/Pink_Wipes.png.asset.json";
import wipeWhite from "@/assets/White_Wipes.png.asset.json";
import napkinPack1 from "@/assets/Purple_Boxes1.png.asset.json";
import napkinPack2 from "@/assets/Purple_Boxes2.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tala — Premium Paper Manufacturing | تالة لصناعة الورق الناعم" },
      { name: "description", content: "Tala — Libyan manufacturer of premium napkins, facial and toilet tissues. Crafted in Benghazi since 2004." },
      { property: "og:title", content: "Tala — Premium Paper Manufacturing" },
      { property: "og:description", content: "Premium paper hygiene products from Benghazi, Libya since 2004." },
      { property: "og:image", content: hero },
      { property: "twitter:image", content: hero },
    ],
  }),
  component: Index,
});

type Lang = "en" | "ar";

function useReveal(dep: unknown) {
  useEffect(() => {
    // Auto-tag every <section> so it fades/slides in on scroll
    document.querySelectorAll<HTMLElement>("section").forEach((s) => s.classList.add("section-reveal"));
    const els = document.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger, .info-card, .section-reveal",
    );
    els.forEach((el) => el.classList.remove("in"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

function useScrollFx() {
  useEffect(() => {
    const bar = document.getElementById("scroll-progress");
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (bar) bar.style.setProperty("--p", String(p));
      document.querySelectorAll<HTMLElement>(".parallax").forEach((el) => {
        const speed = Number(el.dataset.speed || "0.2");
        const rect = el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return val;
}

function CountStat({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [seen, setSeen] = useState(false);
  const ref = (el: HTMLSpanElement | null) => {
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.5 });
    io.observe(el);
  };
  const v = useCountUp(to, seen);
  return <span ref={ref}>{v}{suffix}</span>;
}

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [today, setToday] = useState("");
  useReveal(lang);
  useScrollFx();

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString(lang === "ar" ? "ar-LY" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    );
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const t = useMemo(() => (en: string, ar: string) => (lang === "ar" ? ar : en), [lang]);
  const isAr = lang === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const fontClass = isAr ? "font-arabic" : "";
  const textAlign = isAr ? "text-right" : "text-left";

  const toggleLang = () => setLang((l) => (l === "en" ? "ar" : "en"));

  const LangButton = ({ className = "" }: { className?: string }) => (
    <button
      onClick={toggleLang}
      aria-label="Switch language"
      className={`inline-flex items-center gap-2 border border-navy/40 text-navy px-2 py-1.5 md:px-3 md:py-2 text-[9px] md:text-[10px] tracking-[0.3em] uppercase hover:bg-navy hover:text-white transition ${className}`}
    >
      <span className={lang === "en" ? "opacity-100" : "opacity-40"}>EN</span>
      <span className="opacity-30">/</span>
      <span className={`font-arabic text-xs ${lang === "ar" ? "opacity-100" : "opacity-40"}`}>ع</span>
    </button>
  );

  return (
    <div className={`min-h-screen bg-background text-foreground ${fontClass}`} dir={dir}>
      <div id="scroll-progress" className="scroll-progress" aria-hidden />
      {/* MASTHEAD */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="flex items-center justify-between h-11 md:h-14 text-[10px] tracking-[0.3em] uppercase text-muted-foreground border-b border-border/70">
            <span className="flex items-center gap-2"><span className="live-dot" />{t("Est. 2004 · Benghazi", "تأسست 2004 · بنغازي")}</span>
            <span className="hidden sm:block" suppressHydrationWarning>
              {today ? `${today} · ${t("Benghazi, Libya", "بنغازي، ليبيا")}` : t("Benghazi, Libya", "بنغازي، ليبيا")}
            </span>
            <span className="hidden md:block">{t("An Independent Libyan Manufacturer", "صناعة ليبية مستقلة")}</span>
          </div>
          <div className="flex items-center justify-between h-16 md:h-24 gap-4">
            <a href="#top" className="flex items-center">
              <img src={logo} alt="Tala" className="h-8 md:h-14 w-auto" />
            </a>
            <nav className="hidden lg:flex items-center gap-8 text-xs tracking-[0.25em] uppercase text-navy">
              {[
                ["01", t("About", "من نحن"), "#about"],
                ["02", t("Products", "المنتجات"), "#products"],
                ["03", t("Services", "خدماتنا"), "#services"],
                ["04", t("Why Tala", "لماذا تالة"), "#why"],
                ["05", t("Numbers", "أرقامنا"), "#numbers"],
                ["06", t("Contact", "تواصل"), "#contact"],
              ].map(([n, l, h]) => (
                <a key={n} href={h} className="group flex items-baseline gap-2 hover:text-mid transition">
                  <span className="text-[9px] text-mid">{n}</span>
                  <span className="group-hover:underline underline-offset-[6px]">{l}</span>
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2 md:gap-3">
              <LangButton />
              <a href="#contact" className="hidden sm:inline-flex items-center gap-3 bg-navy text-white px-5 py-3 text-[10px] tracking-[0.3em] uppercase hover:bg-mid transition">
                {t("Inquire", "استفسر")}
              </a>
              <button
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? t("Close menu", "أغلق القائمة") : t("Open menu", "افتح القائمة")}
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-navy/40 text-navy hover:bg-navy hover:text-white transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              </button>
            </div>
          </div>
          <div className={`lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`} aria-hidden={!mobileOpen}>
            <nav className="flex flex-col px-5 py-4 text-xs tracking-[0.25em] uppercase text-navy">
              {[
                ["01", t("About", "من نحن"), "#about"],
                ["02", t("Products", "المنتجات"), "#products"],
                ["03", t("Services", "خدماتنا"), "#services"],
                ["04", t("Why Tala", "لماذا تالة"), "#why"],
                ["05", t("Numbers", "أرقامنا"), "#numbers"],
                ["06", t("Contact", "تواصل"), "#contact"],
              ].map(([n, l, h]) => (
                <a key={n} href={h} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 py-3 border-b border-border/70 hover:text-mid transition">
                  <span className="text-[9px] text-mid">{n}</span>
                  <span>{l}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative bg-paper">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-10 md:pt-16 pb-12 md:pb-20">
          <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-6 text-[10px] tracking-[0.3em] uppercase text-muted-foreground pb-8 border-b border-border">
            <div><span className="text-mid">№</span> {t("2004 · Founded", "2004 · تأسست")}</div>
            <div>{t("22+ Years", "+22 عاماً")}</div>
            <div>{t("6 Production Lines", "6 خطوط إنتاج")}</div>
            <div className={isAr ? "text-right md:text-right" : "text-right md:text-left"}>{t("400+ Partners", "+400 عميل")}</div>
          </div>

          <div className="grid grid-cols-12 gap-6 md:gap-10 mt-10 md:mt-16">
            <aside className={`reveal col-span-12 md:col-span-3 order-2 md:order-1 space-y-8 md:pt-6 ${isAr ? "md:border-l md:border-border md:pl-8" : "md:border-r md:border-border md:pr-8"}`}>
              <div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-mid mb-3">{t("The Feature", "الموضوع")}</div>
                <p className={`text-sm leading-relaxed text-foreground/80 ${isAr ? "leading-loose" : ""}`}>
                  {t(
                    "A national manufacturer setting a new standard for Libyan paper — soft tissue, hygiene, and hospitality supplies produced with modern discipline.",
                    "شركة وطنية ترفع معايير الورق الليبي — منتجات الورق الناعم والصحّي والضيافة، بانضباط صناعي حديث.",
                  )}
                </p>
              </div>
              <div className="rule-hair pt-6 grid grid-cols-2 gap-4">
                <div>
                  <div className="font-display text-3xl text-navy"><CountStat to={22} suffix="+" /></div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground mt-1">{t("Years", "عاماً")}</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-navy"><CountStat to={6} suffix="" /></div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground mt-1">{t("Lines", "خطوط")}</div>
                </div>
              </div>
            </aside>

            <div className="col-span-12 md:col-span-9 order-1 md:order-2">
              <div className="reveal flex items-baseline justify-between mb-6">
                <span className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("The Tala Edition", "إصدار تالة")}</span>
                <span className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("Vol. 2026", "عدد 2026")}</span>
              </div>
              <h1 className="reveal font-medium text-navy leading-[0.86] tracking-[-0.04em]">
                {isAr ? (
                  <span className="block font-arabic text-[18vw] md:text-[12vw] lg:text-[10rem] leading-[1.05]">تالة.</span>
                ) : (
                  <span className="font-display block text-[20vw] md:text-[14vw] lg:text-[11rem]">Tala.</span>
                )}
              </h1>
              <div className="mt-8 md:mt-10 border-t-2 border-navy pt-6">
                <p className={`hero-tagline text-lg md:text-2xl text-navy leading-snug max-w-3xl ${isAr ? "leading-loose" : ""}`}>
                  {t(
                    "The quality you trust, the industry we take pride in — premium Libyan paper, crafted in Benghazi since 2004.",
                    "الجودة التي تثق بها، والصناعة التي نفتخر بها — ورقٌ ليبيّ فاخر، يُصنع في بنغازي منذ 2004.",
                  )}
                </p>
              </div>
              <div className="hero-cta mt-8 md:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6">
                <a href="#products" className="group inline-flex items-center gap-4 bg-navy text-white px-7 py-4 text-[11px] tracking-[0.3em] uppercase hover:bg-mid transition">
                  <span>{t("Explore Products", "اكتشف المنتجات")}</span>
                  <span className="transition-transform group-hover:translate-x-1">{isAr ? "←" : "→"}</span>
                </a>
                <a href="#about" className="text-[11px] tracking-[0.3em] uppercase text-navy border-b border-navy/40 pb-1 hover:border-navy">
                  {t("Read the Issue", "اقرأ العدد")}
                </a>
              </div>
            </div>
          </div>

          <div className="reveal relative mt-12 md:mt-16 aspect-[16/9] overflow-hidden">
            <img src={hero} alt="Tala manufacturing facility" data-speed="0.12" className="parallax absolute inset-0 w-full h-full object-cover" style={{ animation: "slowZoom 20s ease-out forwards" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
            <div className="hero-pattern absolute inset-0 opacity-[0.12] md:opacity-[0.18] mix-blend-screen pointer-events-none" style={{ backgroundImage: `url(${pattern})`, backgroundSize: "200px" }} aria-hidden />
            <div className="absolute bottom-0 inset-x-0 px-6 md:px-10 py-6 flex items-end justify-between text-white">
              <div className="text-[10px] tracking-[0.3em] uppercase opacity-80">{t("Plate 01 · The Facility", "لوحة 01 · المصنع")}</div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden border-y border-border bg-background py-4">
          <div className="flex whitespace-nowrap" style={{ animation: "marquee 38s linear infinite" }}>
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex items-center gap-10 px-6 text-[11px] tracking-[0.35em] uppercase text-navy/70">
                {[
                  t("Facial Tissues", "مناديل الوجه"),
                  t("Kitchen Towels", "مناديل المطبخ"),
                  t("Toilet Tissues", "مناديل الحمّام"),
                  t("Table Napkins", "مناديل السفرة"),
                  t("Wet Wipes", "المناديل المبللة"),
                  t("Restaurant Napkins", "مناديل المطاعم"),
                  t("Private Label", "علامة خاصة"),
                  t("Made in Libya", "صنع في ليبيا"),
                ].map((tx, i) => (
                  <span key={i} className="flex items-center gap-10">
                    <span>{tx}</span>
                    <span className="text-mid">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative scroll-mt-28 md:scroll-mt-40 py-16 md:py-36 px-5 md:px-10">
        <div className={`absolute top-0 ${isAr ? "left-0" : "right-0"} w-1/3 h-full opacity-[0.06] pointer-events-none`} style={{ backgroundImage: `url(${pattern})`, backgroundSize: "320px" }} aria-hidden />
        <div className="relative max-w-[1400px] mx-auto">
          <div className="reveal grid grid-cols-12 gap-6 md:gap-10 mb-8 md:mb-16">
            <div className="col-span-12 md:col-span-3">
              <div className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("№ 01 · Feature", "№ 01 · المقالة")}</div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className={`${isAr ? "font-arabic text-4xl md:text-6xl lg:text-7xl leading-[1.25]" : "font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.03em]"} text-navy font-medium`}>
                {isAr ? (<>من <span className="text-mid">نحن</span>.</>) : (<>About <em className="not-italic text-mid">Tala</em>.</>)}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 md:gap-10">
            <div className="col-span-12 md:col-span-3">
              <div className="reveal md:sticky top-32 space-y-4 border-t-2 border-navy pt-4">
                <div className="text-[10px] tracking-[0.3em] uppercase text-mid">{t("Editor's Note", "ملاحظة المحرر")}</div>
                <p className={`text-sm text-foreground/70 ${isAr ? "leading-loose" : "leading-relaxed"}`}>
                  {t(
                    "A Libyan brand producing paper hygiene at international quality — trusted by thousands of homes, businesses and institutions.",
                    "علامة ليبية تصنع منتجات ورقية بجودة عالمية — تحظى بثقة آلاف البيوت والشركات والمؤسسات.",
                  )}
                </p>
              </div>
            </div>
            <article className={`reveal col-span-12 md:col-span-9 space-y-5 text-foreground/85 ${isAr ? "leading-loose text-lg" : "leading-relaxed"}`}>
              {!isAr ? (
                <>
                  <p className="first-letter:font-display first-letter:text-7xl first-letter:font-medium first-letter:text-navy first-letter:float-left first-letter:mr-3 first-letter:leading-[0.8] first-letter:mt-1">
                    Tala Soft Paper Manufacturing is a Libyan company specialising in the production of dry and wet paper tissues, founded to deliver a national product that rivals the world's finest in quality and performance.
                  </p>
                  <p>Since our founding in 2004, we've invested in the most modern production lines and industrial equipment, and built a team defined by experience, skill and commitment — producing goods that meet the aspirations of the Libyan market and its evolving needs.</p>
                  <p>We operate as an integrated production system attentive to the smallest detail — from raw material selection, through manufacturing and packaging, to the moment our final product reaches the consumer in the best possible condition.</p>
                  <p>Today we're proud that our products are the trusted choice of thousands of Libyan households, as well as many companies, hotels, restaurants, and public and private institutions.</p>
                </>
              ) : (
                <>
                  <p>شركة تالة لصناعة الورق الناعم هي شركة ليبية متخصصة في تصنيع المناديل الورقية الجافة والمبللة، تأسست بهدف تقديم منتج وطني يضاهي أفضل المنتجات العالمية من حيث الجودة والكفاءة.</p>
                  <p>ومنذ تأسيس الشركة عام 2004، حرصنا على الاستثمار في أحدث خطوط الإنتاج والمعدات الصناعية، إلى جانب بناء فريق عمل يمتلك الخبرة والمهارة والالتزام، لنتمكن من إنتاج منتجات تلبي تطلعات السوق الليبي وتواكب احتياجات العملاء المتغيرة.</p>
                  <p>نعمل وفق منظومة إنتاج متكاملة تهتم بأدق التفاصيل، بداية من اختيار المواد الخام، ومروراً بعمليات التصنيع والتعبئة، وحتى وصول المنتج النهائي إلى المستهلك بأفضل صورة ممكنة.</p>
                  <p>واليوم نفخر بأن منتجاتنا أصبحت خياراً موثوقاً لدى آلاف الأسر الليبية، إضافة إلى العديد من الشركات والفنادق والمطاعم والمؤسسات الحكومية والخاصة.</p>
                </>
              )}

              {/* Mission / Vision */}
              <div className="grid md:grid-cols-2 gap-6 pt-10">
                <div className="reveal border-t-2 border-navy pt-5">
                  <div className="text-[10px] tracking-[0.3em] uppercase text-mid mb-3">{t("Our Mission", "رسالتنا")}</div>
                  <p className={`${isAr ? "leading-loose" : "leading-relaxed"} text-foreground/80`}>
                    {t(
                      "To provide high-quality paper products that meet daily consumer needs, relying on the latest industrial technology and national expertise — with quality, innovation and customer service as our foundation for building trust and sustainability, to be the first and most trusted partner for every home and institution in Libya and beyond.",
                      "نلتزم في شركة تالة بتوفير منتجات ورقية عالية الجودة تلبي احتياجات المستهلك اليومية، معتمدين على أحدث التقنيات الصناعية والخبرة الوطنية، ومؤمنين بأن الجودة والابتكار وخدمة العملاء هي الركائز الأساسية لبناء الثقة وتحقيق الاستدامة، لنكون الشريك الأول والموثوق لكل منزل ومؤسسة داخل ليبيا وخارجها.",
                    )}
                  </p>
                </div>
                <div className="reveal border-t-2 border-mid pt-5">
                  <div className="text-[10px] tracking-[0.3em] uppercase text-mid mb-3">{t("Our Vision", "رؤيتنا")}</div>
                  <p className={`${isAr ? "leading-loose" : "leading-relaxed"} text-foreground/80`}>
                    {t(
                      "To become the leading brand in paper product manufacturing in Libya, and to expand our presence in regional and international markets through continuous quality, innovation, investment in technology, and the development of national talent.",
                      "أن نصبح العلامة التجارية الأولى في صناعة المنتجات الورقية في ليبيا، وأن نوسع حضورنا في الأسواق الإقليمية والدولية من خلال الجودة المستمرة، والابتكار، والاستثمار في التكنولوجيا، وتطوير الكفاءات الوطنية.",
                    )}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="relative scroll-mt-28 md:scroll-mt-40 bg-navy text-white py-16 md:py-36 px-5 md:px-10 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: `url(${pattern})`, backgroundSize: "280px" }} aria-hidden />
        <div className="relative max-w-[1400px] mx-auto">
          <div className="reveal grid grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-20">
            <div className="col-span-12 md:col-span-3">
              <div className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("№ 02 · The Collection", "№ 02 · المجموعة")}</div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className={`${isAr ? "font-arabic text-4xl md:text-6xl lg:text-7xl leading-[1.25]" : "font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.03em]"} text-white font-medium`}>
                {isAr ? (<>منتجاتنا. <span className="text-mid">لكلّ استخدام.</span></>) : (<>Our products. <span className="text-mid">For every use.</span></>)}
              </h2>
              <p className={`mt-6 max-w-3xl text-white/75 ${isAr ? "leading-loose text-lg" : "leading-relaxed"}`}>
                {t(
                  "A complete range of paper products designed to meet daily and commercial needs — combining quality, durability, softness and modern design.",
                  "مجموعة متكاملة من المنتجات الورقية المصممة لتلبية مختلف الاستخدامات اليومية والتجارية، مع الحرص على الجمع بين الجودة والمتانة والنعومة والتصميم العصري.",
                )}
              </p>
            </div>
          </div>

          <ProductFeature
            n="01" isAr={isAr}
            title={t("Facial Tissues", "مناديل الوجه")}
            desc={t(
              "Gentle on skin, formulated for comfort and refined daily care across home, office and hospitality.",
              "لطيفة على البشرة، مصمّمة للراحة والعناية اليومية الراقية في المنزل والمكتب والضيافة.",
            )}
            specs={[
              [t("Stock", "الخامة"), t("Virgin pulp", "لبّ بكر")],
              [t("Ply", "الطبقات"), "2 · 3"],
              [t("Box", "العلبة"), t("Cube · Flat", "مكعّب · مسطّح")],
            ]}
          />
          <ProductFeature
            n="02" isAr={isAr} reverse
            title={t("Napkins & Table", "المناديل ومناديل السفرة")}
            desc={t(
              "Soft, refined napkins for everyday elegance and hospitality settings — dining, restaurants and cafés.",
              "مناديل ناعمة وراقية للاستخدام اليومي وللضيافة، تناسب السفرة والمطاعم والمقاهي.",
            )}
            specs={[
              [t("Stock", "الخامة"), t("Virgin & blended", "بكر ومخلوط")],
              [t("Ply", "الطبقات"), "1 · 2"],
              [t("Finish", "التشطيب"), t("Embossed soft-touch", "نقش ناعم اللمس")],
            ]}
          />
          <ProductFeature
            n="03" isAr={isAr}
            title={t("Toilet Tissues", "مناديل الحمّام")}
            desc={t(
              "Durable, soft, and pleasingly absorbent — household essentials done with the same discipline as our premium lines.",
              "متينة، ناعمة، وعالية الامتصاص — أساسيات المنزل بنفس انضباط خطوطنا الفاخرة.",
            )}
            specs={[
              [t("Stock", "الخامة"), t("Virgin pulp", "لبّ بكر")],
              [t("Ply", "الطبقات"), "2 · 3 · 4"],
              [t("Roll", "اللفّة"), t("Standard · Jumbo", "قياسي · جامبو")],
            ]}
          />

          {/* Wet Wipes Showcase */}
          <div className="reveal mt-20 md:mt-28 border-t border-white/20 pt-10 md:pt-16">
            <div className="flex items-baseline justify-between mb-10 md:mb-14 flex-wrap gap-4">
              <div>
                <div className="text-[10px] tracking-[0.4em] uppercase text-mid mb-3">{t("№ 04 · Wet Wipes", "№ 04 · المناديل المبللة")}</div>
                <h3 className={`${isAr ? "font-arabic text-3xl md:text-5xl leading-[1.25]" : "font-display text-4xl md:text-6xl leading-[0.95] tracking-[-0.02em]"} text-white font-medium`}>
                  {t("Tala Wet Wipes.", "مناديل تالة المبللة.")}
                </h3>
                <p className={`mt-4 max-w-2xl text-white/70 ${isAr ? "leading-loose" : "leading-relaxed"}`}>
                  {t(
                    "Alcohol-free, pH-balanced, dermatologically gentle — a full range for skin care, family and daily freshness.",
                    "خالية من الكحول، متوازنة الحموضة، لطيفة على البشرة — مجموعة كاملة للعناية والعائلة والانتعاش اليومي.",
                  )}
                </p>
              </div>
              <div className={`flex flex-wrap gap-2 text-[9px] tracking-[0.25em] uppercase ${isAr ? "font-sans" : ""}`}>
                <span className="border border-white/25 px-3 py-2 text-white/80">{t("Alcohol Free", "خالية من الكحول")}</span>
                <span className="border border-white/25 px-3 py-2 text-white/80">{t("Balanced pH", "حموضة متوازنة")}</span>
                <span className="border border-white/25 px-3 py-2 text-white/80">{t("Skin Balance", "توازن البشرة")}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 stagger">
              {[
                { img: wipeWhite.url, name: t("Classic White", "أبيض كلاسيكي"), sub: t("Everyday", "يومي"), tint: "from-white/15 to-white/[0.03]" },
                { img: wipeGreen.url, name: t("Fresh Green", "أخضر منعش"), sub: t("Skin Balance", "توازن البشرة"), tint: "from-emerald-300/25 to-emerald-500/5" },
                { img: wipePink.url, name: t("Soft Pink", "وردي ناعم"), sub: t("Skin Balance", "توازن البشرة"), tint: "from-pink-300/25 to-pink-500/5" },
                { img: wipeBlue.url, name: t("Cool Blue", "أزرق منعش"), sub: t("Pocket Size", "بحجم الجيب"), tint: "from-sky-300/25 to-sky-500/5" },
                { img: wipeKids.url, name: t("Kids Edition", "إصدار الأطفال"), sub: t("For Children", "للأطفال"), tint: "from-fuchsia-300/25 to-fuchsia-500/5" },
              ].map((w, i) => (
                <div key={i} className="group relative overflow-hidden bg-white/[0.04] border border-white/10 hover:border-mid/60 transition-all duration-500">
                  <div className={`aspect-[4/5] relative bg-gradient-to-br ${w.tint} overflow-hidden`}>
                    <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: `url(${pattern})`, backgroundSize: "160px" }} aria-hidden />
                    <LazyImg
                      src={w.img}
                      alt={w.name}
                      width={480}
                      height={600}
                      sizes="(min-width:1024px) 18vw, (min-width:768px) 30vw, 45vw"
                      className="absolute inset-0 w-full h-full object-contain p-6 sm:p-4 md:p-6 drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.06] group-hover:-rotate-1"
                    />
                    <div className="absolute top-3 left-3 text-[10px] tracking-[0.3em] uppercase text-white/50">0{i + 1}</div>
                  </div>
                  <div className="p-4 border-t border-white/10">
                    <div className={`${isAr ? "font-arabic text-base" : "font-display text-base md:text-lg"} text-white leading-tight text-balance`}>{w.name}</div>
                    <div className="text-xs sm:text-[10px] tracking-[0.25em] uppercase text-mid mt-1">{w.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Signature Napkin Packaging */}
          <div className="reveal mt-20 md:mt-28 border-t border-white/20 pt-10 md:pt-16">
            <div className="flex items-baseline justify-between mb-10 md:mb-14 flex-wrap gap-4">
              <div>
                <div className="text-[10px] tracking-[0.4em] uppercase text-mid mb-3">{t("№ 05 · Signature Packaging", "№ 05 · التغليف المميّز")}</div>
                <h3 className={`${isAr ? "font-arabic text-3xl md:text-5xl leading-[1.25]" : "font-display text-4xl md:text-6xl leading-[0.95] tracking-[-0.02em]"} text-white font-medium`}>
                  {t("Tala Napkin Tissues.", "مناديل تالة الورقية.")}
                </h3>
                <p className={`mt-4 max-w-2xl text-white/70 ${isAr ? "leading-loose" : "leading-relaxed"}`}>
                  {t(
                    "Our signature purple-and-blue geometric pack — soft, absorbent napkin tissues for family, hospitality and everyday use.",
                    "تغليفنا المميّز بألوانه البنفسجية والزرقاء الهندسية — مناديل ورقية ناعمة وعالية الامتصاص للعائلة والضيافة والاستخدام اليومي.",
                  )}
                </p>
              </div>
              <div className={`flex flex-wrap gap-2 text-[9px] tracking-[0.25em] uppercase ${isAr ? "font-sans" : ""}`}>
                <span className="border border-white/25 px-3 py-2 text-white/80">{t("Family Pack", "عبوة عائلية")}</span>
                <span className="border border-white/25 px-3 py-2 text-white/80">{t("Soft & Absorbent", "ناعم وممتصّ")}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 stagger">
              {[
                { img: napkinPack1.url, name: t("Napkin Tissues · Angle View", "مناديل ورقية · منظور جانبي"), sub: t("Family Pack", "عبوة عائلية"), tint: "from-violet-400/25 to-indigo-600/10" },
                { img: napkinPack2.url, name: t("Napkin Tissues · Front", "مناديل ورقية · واجهة"), sub: t("Signature Geometry", "الهندسة المميّزة"), tint: "from-fuchsia-400/20 to-blue-500/10" },
              ].map((w, i) => (
                <div key={i} className="group relative overflow-hidden bg-white/[0.04] border border-white/10 hover:border-mid/60 transition-all duration-500">
                  <div className={`aspect-[4/3] relative bg-gradient-to-br ${w.tint} overflow-hidden`}>
                    <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: `url(${pattern})`, backgroundSize: "160px" }} aria-hidden />
                    <LazyImg
                      src={w.img}
                      alt={w.name}
                      width={900}
                      height={675}
                      sizes="(min-width:768px) 45vw, 90vw"
                      className="absolute inset-0 w-full h-full object-contain p-6 md:p-10 drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.04] group-hover:-rotate-1"
                    />
                    <div className="absolute top-3 left-3 text-[9px] tracking-[0.3em] uppercase text-white/50">0{i + 1}</div>
                  </div>
                  <div className="p-4 border-t border-white/10">
                    <div className={`${isAr ? "font-arabic text-base" : "font-display text-base"} text-white leading-tight`}>{w.name}</div>
                    <div className="text-[10px] tracking-[0.25em] uppercase text-mid mt-1">{w.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Extended range */}
          <div className="reveal mt-16 md:mt-24 border-t border-white/20 pt-10">
            <div className="text-[10px] tracking-[0.4em] uppercase text-mid mb-6">{t("Full Range", "المجموعة الكاملة")}</div>
            <ul className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 ${isAr ? "text-lg leading-loose" : "text-base leading-relaxed"} text-white/85`}>
              {[
                t("Facial tissues in all sizes", "مناديل الوجه بمختلف الأحجام"),
                t("High-absorbency kitchen towels", "مناديل المطبخ عالية الامتصاص"),
                t("Bathroom tissues in multiple specs", "مناديل الحمّام بمواصفات متعددة"),
                t("Table napkins", "مناديل السفرة"),
                t("Wet wipes", "المناديل المبللة"),
                t("Restaurant & café napkins", "مناديل المطاعم والمقاهي"),
                t("Commercial & industrial tissues", "المناديل التجارية والصناعية"),
                t("Custom products to client spec", "المنتجات الورقية المخصصة حسب طلب العملاء"),
                t("Paper packaging solutions", "حلول التعبئة والتغليف الورقية"),
              ].map((item, i) => (
                <li key={i} className="flex items-baseline gap-3">
                  <span className="text-mid text-xs">◆</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative scroll-mt-28 md:scroll-mt-40 py-16 md:py-36 px-5 md:px-10 bg-background">
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal grid grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-20">
            <div className="col-span-12 md:col-span-3">
              <div className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("№ 03 · Services", "№ 03 · خدماتنا")}</div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className={`${isAr ? "font-arabic text-4xl md:text-6xl lg:text-7xl leading-[1.25]" : "font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.03em]"} text-navy font-medium`}>
                {isAr ? (<>أكثر من <span className="text-mid">مجرد منتجات</span>.</>) : (<>More than <em className="not-italic text-mid">products</em>.</>)}
              </h2>
              <p className={`mt-6 max-w-3xl text-foreground/75 ${isAr ? "leading-loose text-lg" : "leading-relaxed"}`}>
                {t(
                  "Tala delivers complete solutions to its clients across every sector — from bulk supply to bespoke private-label production.",
                  "تقدم شركة تالة أكثر من مجرد منتجات؛ فهي توفر حلولاً متكاملة لعملائها في مختلف القطاعات.",
                )}
              </p>
            </div>
          </div>

          <div className="stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t-2 border-navy">
            {[
              { n: "i.",    t: t("Bulk Manufacturing & Supply", "تصنيع وتوريد بالجملة"), d: t("Manufacture and supply of paper products in large volumes for wholesalers and distributors.", "تصنيع وتوريد المنتجات الورقية بكميات كبيرة.") },
              { n: "ii.",   t: t("Regular Supply Service", "خدمة التوريد المنتظم"), d: t("Scheduled supply for restaurants, hotels and hospitals.", "خدمة التوريد المنتظم للمطاعم والفنادق والمستشفيات.") },
              { n: "iii.",  t: t("Enterprise & Government", "الشركات والمؤسسات"), d: t("Tailored solutions for companies and public institutions.", "توفير حلول خاصة للشركات والمؤسسات الحكومية.") },
              { n: "iv.",   t: t("Private Label", "علامة خاصة"), d: t("Manufacture of products under the client's own brand identity.", "تصنيع منتجات تحمل العلامة التجارية الخاصة بالعميل.") },
              { n: "v.",    t: t("Printing & Customisation", "الطباعة والتخصيص"), d: t("Printing and customisation on packaging and napkins.", "خدمات الطباعة والتخصيص على العبوات والمناديل.") },
              { n: "vi.",   t: t("Custom Orders", "الطلبات الخاصة"), d: t("Execution of special orders to the exact specifications required.", "تنفيذ الطلبات الخاصة وفق المواصفات المطلوبة.") },
              { n: "vii.",  t: t("Nationwide Distribution", "شبكة توزيع وطنية"), d: t("Distribution network covering every Libyan city with committed delivery timelines.", "شبكة توزيع تغطي جميع المدن الليبية مع الالتزام بسرعة التسليم.") },
            ].map((f, i) => (
              <div key={f.n} className={`reveal p-6 md:p-10 border-b border-border ${((i + 1) % 3 !== 0) ? "lg:border-r" : ""} ${((i + 1) % 2 !== 0) ? "md:border-r lg:border-r" : ""} hover:bg-paper transition-colors`}>
                <div className="service-num font-display text-2xl md:text-3xl mb-6 md:mb-8">{f.n}</div>
                <h3 className={`${isAr ? "font-arabic text-2xl" : "font-display text-2xl"} text-navy leading-tight mb-5`}>{f.t}</h3>
                <p className={`text-sm text-foreground/70 ${isAr ? "leading-loose" : "leading-relaxed"}`}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY TALA */}
      <section id="why" className="relative scroll-mt-28 md:scroll-mt-40 py-16 md:py-36 px-5 md:px-10 bg-paper">
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal grid grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-20">
            <div className="col-span-12 md:col-span-3">
              <div className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("№ 04 · Why Tala", "№ 04 · لماذا تالة")}</div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className={`${isAr ? "font-arabic text-4xl md:text-6xl lg:text-7xl leading-[1.25]" : "font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.03em]"} text-navy font-medium`}>
                {isAr ? (<>لماذا <span className="text-mid">تالة؟</span></>) : (<>Why <em className="not-italic text-mid">Tala?</em></>)}
              </h2>
            </div>
          </div>

          <div className="stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t-2 border-navy">
            {[
              { n: "01", t: t("Quality You Trust", "جودة تثق بها"), d: t("The highest quality standards applied at every stage of manufacturing — a product that satisfies clients, every time.", "نلتزم بتطبيق أعلى معايير الجودة في جميع مراحل التصنيع، لضمان منتج يحقق رضا العملاء في كل مرة.") },
              { n: "02", t: t("Two Decades of Expertise", "خبرة تمتد لأكثر من عقدين"), d: t("Long experience in paper manufacturing has taught us the market — and how to build practical solutions for every use.", "خبرة طويلة في صناعة المنتجات الورقية مكّنتنا من فهم احتياجات السوق وتطوير حلول عملية تلبي مختلف الاستخدامات.") },
              { n: "03", t: t("Proudly Libyan Industry", "صناعة وطنية نفتخر بها"), d: t("Every product is made inside Libya by national hands — supporting the local economy and strengthening national industry.", "جميع منتجاتنا تُصنع داخل ليبيا بأيدٍ عاملة وطنية، إيماناً منا بدعم الاقتصاد المحلي وتعزيز الصناعة الوطنية.") },
              { n: "04", t: t("Modern Production Technology", "تقنيات إنتاج حديثة"), d: t("Six advanced production lines deliver high efficiency, consistent quality, and capacity for growing demand.", "نعتمد على ستة خطوط إنتاج متطورة توفر كفاءة عالية، وجودة ثابتة، وقدرة إنتاجية تلبي الطلب المتزايد.") },
              { n: "05", t: t("Competitive Pricing", "أسعار تنافسية"), d: t("We deliver the best value for the price — without compromising the quality of the product.", "نحرص على تقديم أفضل قيمة مقابل السعر، دون المساومة على جودة المنتج.") },
              { n: "06", t: t("Distinguished Customer Service", "خدمة عملاء متميزة"), d: t("A dedicated team follows every order, offers support, and responds rapidly to what our clients need.", "فريق متخصص لمتابعة الطلبات وتقديم الدعم والاستجابة السريعة لاحتياجات العملاء.") },
            ].map((f, i) => (
              <div key={f.n} className={`reveal p-8 md:p-10 border-b border-border ${((i + 1) % 3 !== 0) ? "lg:border-r" : ""} ${((i + 1) % 2 !== 0) ? "md:border-r lg:border-r" : ""} hover:bg-background transition-colors`}>
                <div className="why-num font-display text-2xl md:text-3xl mb-6 md:mb-8">{f.n}</div>
                <h3 className={`${isAr ? "font-arabic text-2xl" : "font-display text-2xl"} text-navy leading-tight mb-5`}>{f.t}</h3>
                <p className={`text-sm text-foreground/70 ${isAr ? "leading-loose" : "leading-relaxed"}`}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section id="numbers" className="relative scroll-mt-28 md:scroll-mt-40 py-16 md:py-36 px-5 md:px-10 bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: `url(${pattern})`, backgroundSize: "260px" }} aria-hidden />
        <div className="relative max-w-[1400px] mx-auto">
          <div className="reveal grid grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-20">
            <div className="col-span-12 md:col-span-3">
              <div className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("№ 05 · In Numbers", "№ 05 · بالأرقام")}</div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className={`${isAr ? "font-arabic text-4xl md:text-6xl lg:text-7xl leading-[1.25]" : "font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.03em]"} text-white font-medium`}>
                {isAr ? (<>أرقام تتحدّث <span className="text-mid">عن تالة</span>.</>) : (<>Numbers that speak <span className="text-mid">for Tala</span>.</>)}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/15 border border-white/15">
            {[
              { v: 22, s: "+", l: t("Years of experience", "عاماً من الخبرة") },
              { v: 6,  s: "",  l: t("Modern production lines", "خطوط إنتاج حديثة") },
              { v: 21, s: "+", l: t("Diverse products", "منتجاً متنوعاً") },
              { v: 400,s: "+", l: t("Clients & success partners", "عميل وشريك نجاح") },
            ].map((n, i) => (
              <div key={i} className="reveal bg-navy p-8 md:p-12">
                <div className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-none tracking-tight">
                  <CountStat to={n.v} suffix={n.s} />
                </div>
                <div className={`mt-5 text-[10px] tracking-[0.3em] uppercase text-mid ${isAr ? "font-arabic text-xs tracking-[0.2em]" : ""}`}>{n.l}</div>
              </div>
            ))}
          </div>

          <div className="reveal mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-white/80">
            <p className={`${isAr ? "leading-loose text-lg" : "leading-relaxed"} border-t border-white/25 pt-5`}>
              {t("Distribution coverage reaching every Libyan city.", "تغطية توزيع تشمل جميع المدن الليبية.")}
            </p>
            <p className={`${isAr ? "leading-loose text-lg" : "leading-relaxed"} border-t border-white/25 pt-5`}>
              {t("Thousands of products manufactured and supplied every day with efficiency and high quality.", "آلاف المنتجات يتم تصنيعها وتوريدها يومياً بكفاءة وجودة عالية.")}
            </p>
          </div>
        </div>
      </section>

      {/* PARTNERS + QUALITY */}
      <section id="partners" className="relative scroll-mt-28 md:scroll-mt-40 py-16 md:py-36 px-5 md:px-10 bg-background">
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-10">
          <div className="reveal col-span-12 md:col-span-6 border-t-2 border-navy pt-6">
            <div className="text-[10px] tracking-[0.4em] uppercase text-mid mb-4">{t("Our Partners", "شركاؤنا")}</div>
            <h3 className={`${isAr ? "font-arabic text-3xl md:text-5xl leading-[1.3]" : "font-display text-4xl md:text-5xl leading-tight tracking-[-0.02em]"} text-navy mb-6`}>
              {t("Trusted across every sector.", "ثقة في كل القطاعات.")}
            </h3>
            <p className={`text-foreground/80 ${isAr ? "leading-loose text-lg" : "leading-relaxed"}`}>
              {t(
                "We are proud of the trust of our clients across Libya's economic sectors — hotels, restaurants, cafés, hospitals, companies, government institutions, and wholesale and retail outlets. Our clients' success is our own, which is why we build long-term relationships founded on quality, commitment, transparency and reliability.",
                "نفخر بثقة عملائنا الذين يمثلون مختلف القطاعات الاقتصادية في ليبيا، حيث نخدم الفنادق، والمطاعم، والمقاهي، والمستشفيات، والشركات، والمؤسسات الحكومية، ومحلات البيع بالجملة والتجزئة. ونعتبر نجاح عملائنا امتداداً لنجاحنا، لذلك نحرص على بناء علاقات طويلة الأمد تقوم على الجودة والالتزام والشفافية والموثوقية.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {[
                t("Hotels", "الفنادق"),
                t("Restaurants", "المطاعم"),
                t("Cafés", "المقاهي"),
                t("Hospitals", "المستشفيات"),
                t("Companies", "الشركات"),
                t("Government", "المؤسسات الحكومية"),
                t("Wholesale", "البيع بالجملة"),
                t("Retail", "البيع بالتجزئة"),
              ].map((tag, i) => (
                <span key={i} className={`text-xs md:text-[10px] tracking-[0.2em] md:tracking-[0.25em] uppercase text-navy border border-navy/30 px-3 py-1.5 hover:bg-navy hover:text-white transition ${isAr ? "font-arabic text-sm md:text-xs tracking-normal" : ""}`}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="reveal col-span-12 md:col-span-6 border-t-2 border-mid pt-6">
            <div className="text-[10px] tracking-[0.4em] uppercase text-mid mb-4">{t("Quality", "الجودة")}</div>
            <h3 className={`${isAr ? "font-arabic text-3xl md:text-5xl leading-[1.3]" : "font-display text-4xl md:text-5xl leading-tight tracking-[-0.02em]"} text-navy mb-6`}>
              {t("The foundation of everything.", "أساس كل ما نقوم به.")}
            </h3>
            <p className={`text-foreground/80 mb-4 ${isAr ? "leading-loose text-lg" : "leading-relaxed"}`}>
              {t(
                "Quality is the foundation of everything we do at Tala. We apply precise quality-control procedures at every stage of production — from raw material selection, through manufacturing, to packaging and distribution.",
                "الجودة هي أساس كل ما نقوم به في شركة تالة. ولهذا نطبق إجراءات دقيقة لمراقبة الجودة في جميع مراحل الإنتاج، بدءاً من اختيار المواد الخام، مروراً بعمليات التصنيع، وانتهاءً بالتغليف والتوزيع.",
              )}
            </p>
            <p className={`text-foreground/80 ${isAr ? "leading-loose text-lg" : "leading-relaxed"}`}>
              {t(
                "We continuously develop our products and keep pace with the latest global technologies to deliver safe, hygienic, high-quality products that meet our clients' expectations.",
                "نسعى باستمرار إلى تطوير منتجاتنا ومواكبة أحدث التقنيات العالمية، لضمان تقديم منتجات آمنة، صحية، وعالية الجودة تلبي تطلعات عملائنا.",
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ATELIER / GALLERY */}
      <section id="atelier" className="relative scroll-mt-28 md:scroll-mt-40 py-16 md:py-36 px-5 md:px-10 bg-paper">
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal grid grid-cols-12 gap-6 md:gap-10 mb-8 md:mb-16">
            <div className="col-span-12 md:col-span-3">
              <div className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("№ 06 · Atelier", "№ 06 · المصنع")}</div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className={`${isAr ? "font-arabic text-4xl md:text-6xl lg:text-7xl leading-[1.25]" : "font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.03em]"} text-navy font-medium`}>
                {t("Inside the facility.", "داخل المصنع.")}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 md:gap-4">
            <Plate src={g1} cls="col-span-12 md:col-span-7 aspect-[4/3]" caption={t("Plate 02 — Paper Stock", "لوحة 02 — المخزون")} />
            <Plate src={g2} cls="col-span-12 md:col-span-5 aspect-[4/3]" caption={t("Plate 03 — Machinery", "لوحة 03 — الآلات")} />
            <Plate src={g3} cls="col-span-6 md:col-span-4 aspect-square" caption={t("Plate 04 — Quality", "لوحة 04 — الجودة")} />
            <Plate src={g4} cls="col-span-6 md:col-span-8 aspect-square md:aspect-[2/1]" caption={t("Plate 05 — Line", "لوحة 05 — الخط")} />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative scroll-mt-28 md:scroll-mt-40 py-16 md:py-36 px-5 md:px-10 bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: `url(${pattern})`, backgroundSize: "220px" }} aria-hidden />
        <div className="relative max-w-[1400px] mx-auto">
          <div className="reveal grid grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-20">
            <div className="col-span-12 md:col-span-3">
              <div className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("№ 07 · Contact", "№ 07 · تواصل")}</div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className={`${isAr ? "font-arabic text-4xl md:text-6xl lg:text-7xl leading-[1.25]" : "font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-[-0.03em]"} text-white font-medium`}>
                {isAr ? (<>تواصل <span className="text-mid">معنا</span>.</>) : (<>Let's begin a <span className="text-mid">conversation</span>.</>)}
              </h2>
              <p className={`mt-6 max-w-3xl text-white/75 ${isAr ? "leading-loose text-lg" : "leading-relaxed"}`}>
                {t(
                  "We're pleased to receive your inquiries and orders — for supply, partnership, or printing and customisation services. Our team is ready to help you choose the right solution for your needs.",
                  "يسعدنا استقبال استفساراتكم وطلباتكم، سواء كانت للتوريد أو الشراكات أو خدمات الطباعة والتخصيص. فريق خدمة العملاء مستعد للإجابة عن جميع استفساراتكم ومساعدتكم في اختيار الحلول التي تناسب احتياجاتكم.",
                )}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 md:gap-10">
            <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t-2 border-white pt-10">
              <Info label={t("Address", "العنوان")} value={t("Al-Hawari — Benghazi — Libya", "الهواري — بنغازي — ليبيا")} isAr={isAr} />
              <Info label={t("Phone", "الهاتف")} value="0925107735" isAr={isAr} link="tel" />
              <Info label={t("Hours", "ساعات العمل")} value={t("Sun — Thu · 08:00 – 17:00", "الأحد – الخميس · ٠٨:٠٠ – ١٧:٠٠")} isAr={isAr} rtl highlight />
              <Info label={t("Founded", "تأسست")} value={t("2004", "٢٠٠٤")} isAr={isAr} rtl highlight />
            </div>

            <div className="col-span-12 reveal mt-12 md:mt-20">
              <div className="flex items-baseline justify-between mb-5">
                <span className="text-[10px] tracking-[0.4em] uppercase text-mid">{t("Location", "الموقع")}</span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-white/60">{t("Benghazi, Libya", "بنغازي، ليبيا")}</span>
              </div>
              <figure className="relative w-full aspect-[4/3] md:aspect-[21/9] overflow-hidden border border-white/10 bg-white/5 group map-frame">
                <iframe
                  title={t("Tala location on Google Maps", "موقع تالة على خرائط Google")}
                  aria-label={t("Map showing Tala manufacturing location in Al-Hawari, Benghazi, Libya", "خريطة تُظهر موقع مصنع تالة في الهواري، بنغازي، ليبيا")}
                  src="https://www.google.com/maps?q=32.064995,20.1254714&z=16&output=embed"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full border-0 grayscale-[0.15] group-hover:grayscale-0 group-focus-within:grayscale-0 transition duration-700"
                />
              </figure>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-[11px] tracking-[0.2em] uppercase text-white/50">
                  {t("Al-Hawari · Benghazi · 32.064995, 20.1254714", "الهواري · بنغازي · 32.064995, 20.1254714")}
                </p>
                <a
                  href="https://www.google.com/maps?q=32.064995,20.1254714"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-mid hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-mid/60 focus:ring-offset-2 focus:ring-offset-navy"
                >
                  <span>{t("Open in Google Maps", "افتح في خرائط Google")}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-navy text-white border-t border-white/15 px-5 md:px-10 py-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6 items-center">
          <div className="col-span-12 md:col-span-4 flex items-center gap-4">
            <img src={logo} alt="Tala" className="h-8 md:h-10 w-auto" style={{ filter: "brightness(0) invert(1)" }} />
          </div>
          <div className="col-span-12 md:col-span-4 text-center text-[10px] tracking-[0.3em] uppercase text-white/60" suppressHydrationWarning>
            © <YearOnly /> {t("Tala · Benghazi, Libya", "تالة · بنغازي، ليبيا")}
          </div>
          <div className={`col-span-12 md:col-span-4 text-sm text-white/70 ${isAr ? "md:text-left" : "md:text-right text-center"} ${textAlign}`}>
            {t("Tala Paper Manufacturing © All rights reserved", "تالة لصناعة الورق © جميع الحقوق محفوظة")}
          </div>
        </div>
      </footer>
    </div>
  );
}

function YearOnly() {
  const [y, setY] = useState<number | null>(null);
  useEffect(() => setY(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{y ?? 2026}</span>;
}

function ProductFeature({
  n, img, title, desc, specs, reverse = false, isAr,
}: {
  n: string; img?: string; title: string; desc: string;
  specs: [string, string][]; reverse?: boolean; isAr: boolean;
}) {
  const body = (
    <>
      <div className="flex items-baseline gap-4 mb-5">
        <span className="font-display text-mid text-4xl">{n}</span>
        <span className="h-px flex-1 bg-white/30" />
      </div>
      <h3 className={`${isAr ? "font-arabic text-2xl md:text-4xl leading-relaxed" : "font-display text-3xl md:text-5xl leading-tight"} text-white text-balance`}>{title}</h3>
      <p className={`mt-6 text-white/75 ${isAr ? "leading-loose" : "leading-relaxed"}`}>{desc}</p>
      <dl className="mt-8 border-t border-white/20 divide-y divide-white/15">
        {specs.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between py-3 text-sm">
            <dt className="text-[10px] tracking-[0.3em] uppercase text-mid">{k}</dt>
            <dd className="text-white/90">{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );

  if (!img) {
    return (
      <article className="reveal py-12 md:py-16 border-t border-white/20">
        <div className="max-w-4xl">
          {body}
        </div>
      </article>
    );
  }

  return (
    <article className="reveal grid grid-cols-12 gap-6 md:gap-10 py-14 md:py-20 border-t border-white/20">
      <div className={`col-span-12 md:col-span-7 ${reverse ? "md:order-2" : ""}`}>
        <div className="product-card relative aspect-[4/5] md:aspect-[5/4] overflow-hidden bg-white/5 group">
          <img src={img} alt={title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
          <div className={`absolute top-0 ${isAr ? "right-0" : "left-0"} px-4 py-3 text-[10px] tracking-[0.3em] uppercase bg-navy/80 backdrop-blur-sm`}>
            {isAr ? "لوحة" : "Plate"} · {n}
          </div>
        </div>
      </div>
      <div className={`col-span-12 md:col-span-5 flex flex-col justify-between ${reverse ? "md:order-1" : ""}`}>
        {body}
      </div>
    </article>
  );
}

function Plate({ src, cls, caption }: { src: string; cls: string; caption: string }) {
  return (
    <figure className={`reveal relative overflow-hidden group ${cls}`}>
      <img src={src} alt={caption} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
      <figcaption className="absolute inset-x-0 bottom-0 px-4 py-3 flex items-center justify-between text-[10px] tracking-[0.3em] uppercase text-white bg-gradient-to-t from-navy/80 to-transparent">
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}

function Info({ label, value, link, isAr, rtl = false, highlight = false }: { label: string; value: string; link?: "mail" | "tel"; isAr: boolean; rtl?: boolean; highlight?: boolean }) {
  const href = link === "tel" ? `tel:${value.replace(/\s+/g, "")}` : link === "mail" ? `mailto:${value}` : null;
  const valueClass = `info-card-value text-xl sm:text-2xl md:text-3xl font-medium tracking-tight break-words ${isAr ? "font-arabic" : ""}`;
  const cardClass = `info-card bg-white/5 border border-white/10 px-6 py-6 md:px-8 md:py-7 ${highlight ? "info-card-highlight" : ""}`;
  return (
    <div className={cardClass}>
      <div className="mb-4">
        <span className="text-[10px] tracking-[0.3em] uppercase text-mid">{label}</span>
      </div>
      {href ? (
        <a href={href} className={`${valueClass} border-b border-white/40 hover:border-mid pb-1 transition`} dir="ltr">{value}</a>
      ) : (
        <div className={valueClass} dir={rtl ? "rtl" : "auto"}>{value}</div>
      )}
    </div>
  );
}


function LazyImg({
  src, alt, width, height, sizes, className = "",
}: {
  src: string; alt: string; width: number; height: number; sizes?: string; className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-white/[0.04] to-white/[0.01]" aria-hidden />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading="lazy"
        decoding="async"
        // @ts-expect-error fetchpriority is valid HTML but not yet in React types
        fetchpriority="low"
        onLoad={() => setLoaded(true)}
        className={`${className} ${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-500`}
      />
    </>
  );
}
