(function(){ emailjs.init("kxXwzVv2Sm3HQtlGn"); })();

"use strict";

/* ─────────────────────────────────────
   DATABASE-READY DATA LAYER
   These objects mirror SQLite tables.
   Replace fetch() calls with actual
   SQLite/API calls when backend is ready.
───────────────────────────────────── */
const DB = {

  // TABLE: education
  education: [
    { id:1, year:"2017 – 2019", title_en:"Master's Degree in Elite Athletic Training", title_ar:"ماستر في التدريب الرياضي للنخبة", org_en:"University of Biskra – ISTAPS", org_ar:"جامعة بسكرة – معهد العلوم والتقنيات", desc_en:"Graduated in the top tier of the class. Specialization in elite sports training methodology.", desc_ar:"تخرج بمرتبة الشرف. تخصص في منهجيات التدريب الرياضي للنخبة." },
    { id:2, year:"2014 – 2017", title_en:"Bachelor's Degree in Competitive Sports Training", title_ar:"ليسانس في التدريب الرياضي التنافسي", org_en:"University of Biskra – ISTAPS", org_ar:"جامعة بسكرة – معهد العلوم والتقنيات", desc_en:"First-class honors. Strong commitment to excellence in sports training.", desc_ar:"تخرج بامتياز. التزام قوي بالتميز في مجال التدريب الرياضي." },
    { id:3, year:"2011 – 2014", title_en:"National High School Diploma", title_ar:"شهادة البكالوريا الوطنية", org_en:"Melody El-Aroussi High School, El-Oued", org_ar:"ثانوية ميلودي العروسي، الوادي", desc_en:"Experimental Sciences stream.", desc_ar:"شعبة العلوم التجريبية." }
  ],

  // TABLE: publications
  publications: [
    { id:1, title_en:"A proposal for a training program to develop speed and its impact on handball skills", title_ar:"مقترح برنامج تدريبي لتطوير السرعة وأثره على المهارات في كرة اليد", meta_en:"University of Biskra – June 2017 | ISSN: 1112-7031", meta_ar:"جامعة بسكرة – يونيو 2017 | ISSN: 1112-7031" },
    { id:2, title_en:"A comparison between kata and kumite athletes in BMI for karate", title_ar:"مقارنة بين رياضيي الكاتا والكوميتي في مؤشر كتلة الجسم في الكاراتيه", meta_en:"University of Biskra – June 2019 | Legal Deposit: 3552/2005", meta_ar:"جامعة بسكرة – يونيو 2019 | إيداع قانوني: 3552/2005" }
  ],

  // TABLE: certificates
  certificates: [
    { id:1, icon:"fas fa-belt", title_en:"2nd Dan Black Belt – National Karate Do Federation", title_ar:"حزام أسود درجة 2 – الاتحاد الوطني للكاراتيه", year:"2014–2015" },
    { id:2, icon:"fas fa-globe", title_en:"International 2nd Dan Diploma – IKF (under Roland Nopper)", title_ar:"دبلوم دولي درجة 2 – الاتحاد الدولي للكاراتيه (تحت إشراف Roland Nopper)", year:"2015–2016" },
    { id:3, icon:"fas fa-language", title_en:"English Language Certificate – B1 Level (Souf Academy)", title_ar:"شهادة اللغة الإنجليزية – مستوى B1 (أكاديمية الصوف)", year:"March 2020" },
    { id:4, icon:"fas fa-mobile-alt", title_en:"Mobile Phone Maintenance Certificate – Ministry of Tourism & Handicrafts", title_ar:"شهادة صيانة الهواتف المحمولة – وزارة السياحة والحرف اليدوية", year:"2020–2021" },
    { id:5, icon:"fas fa-life-ring", title_en:"Lifeguard Swimmer License – Algerian Federation for Rescue & Marine Diving", title_ar:"رخصة المنقذ – الاتحاد الجزائري للإنقاذ والغوص البحري", year:"Summer 2022" },
    { id:6, icon:"fas fa-language", title_en:"English Language Certificate – B1 Level (Hama Lakhdar University)", title_ar:"شهادة اللغة الإنجليزية – مستوى B1 (جامعة حمه لخضر الوادي)", year:"February 2025" },
    { id:7, icon:"fas fa-heartbeat", title_en:"CPR, AED & First Aid Certification – NHCPS (Save a Life)", title_ar:"شهادة إنعاش القلب والرئة والإسعافات الأولية – NHCPS", year:"June 2025" },
    { id:8, icon:"fas fa-award", title_en:"Certified Arabic Karate Instructor – UAE Karate Federation / WUKF", title_ar:"مدرب كاراتيه عربي معتمد – اتحاد الإمارات للكاراتيه / WUKF", year:"November 2025" }
  ],

  // TABLE: experience
  experience: [
    { id:1, icon:"fas fa-fist-raised", color:"red", period:"2005 – 2022", title_en:"Karate Specialization", title_ar:"تخصص الكاراتيه", desc_en:"Dedicated practitioner since childhood. Achieved success at local, national, and university competitions. Transitioned into coaching (2017), operating own training facility.", desc_ar:"ممارس متفاني منذ الطفولة. حقق نجاحات على مستوى محلي ووطني وجامعي. انتقل إلى التدريب عام 2017 ويدير منشأة تدريبية خاصة به." },
    { id:2, icon:"fas fa-handball", color:"blue", period:"2011 – 2022", title_en:"Handball Specialization", title_ar:"تخصص كرة اليد", desc_en:"Played competitively from youth to senior levels. Won state cup & 2nd place in national university championship. Currently competing in 2nd national division.", desc_ar:"لعب تنافسياً من مرحلة الشباب إلى المستوى الأكبر. فاز بكأس الولاية والمركز الثاني في البطولة الوطنية الجامعية." },
    { id:3, icon:"fas fa-dumbbell", color:"red", period:"2020 – 2024", title_en:"Fitness Instructor", title_ar:"مدرب لياقة بدنية", desc_en:"Guided 2 groups of 30+ clients toward fat loss, weight management, and muscle gain goals, enhanced by nutritional guidance.", desc_ar:"أرشد مجموعتين بأكثر من 30 عميلاً نحو أهداف إنقاص الدهون وإدارة الوزن وزيادة الكتلة العضلية." },
    { id:4, icon:"fas fa-futbol", color:"blue", period:"2021 – 2022", title_en:"U9 Football Coach – O.E.O. Football Academy", title_ar:"مدرب كرة قدم (أقل من 9) – أكاديمية OEO", desc_en:"Developed specialized coaching skills working with under-9 players at O.E.O. Football Academy, El-Oued.", desc_ar:"طور مهارات تدريبية متخصصة مع لاعبين أقل من 9 سنوات في أكاديمية OEO، الوادي." },
    { id:5, icon:"fas fa-swimmer", color:"red", period:"2022 – 2023", title_en:"Lifeguard – '19 Mars' City Pool, El-Oued", title_ar:"منقذ – مسبح مدينة 19 مارس، الوادي", desc_en:"Part-time lifeguard focusing on safety and well-being of patients in aquatic rehabilitation programs. Volunteered periodically.", desc_ar:"منقذ بدوام جزئي يركز على سلامة المرضى في برامج إعادة التأهيل المائي." },
    { id:6, icon:"fas fa-boxes", color:"blue", period:"2023 – 2024", title_en:"Procurement Specialist – ENERGY SOUF", title_ar:"أخصائي مشتريات – ENERGY SOUF", desc_en:"Sourcing and procuring spare parts for vehicles and machinery. Negotiating with suppliers, managing inventory, and ensuring timely delivery.", desc_ar:"توريد قطع الغيار للمركبات والآلات. التفاوض مع الموردين وإدارة المخزون وضمان التسليم في الوقت المحدد." },
    { id:7, icon:"fas fa-school", color:"red", period:"2024 – Present", title_en:"Physical Education Teacher – Sahbane Elementary School", title_ar:"مدرس التربية البدنية – مجمع مدرسة قرية شعبان الابتدائية", desc_en:"Developing and implementing PE curricula for all elementary grade levels. Responsible for student physical development since September 2024.", desc_ar:"تطوير وتنفيذ مناهج التربية البدنية لجميع مستويات المرحلة الابتدائية منذ سبتمبر 2024." }
  ],

  // TABLE: services
  services: [
    { id:1, icon:"fas fa-user-ninja", title_en:"Karate Training", title_ar:"تدريب الكاراتيه", desc_en:"Technical karate training for all levels – kata, kumite, self-defense. International certified instructor.", desc_ar:"تدريب تقني على الكاراتيه لجميع المستويات – كاتا، كوميتي، دفاع عن النفس. مدرب معتمد دولياً.", tag_en:"All Levels", tag_ar:"جميع المستويات" },
    { id:2, icon:"fas fa-dumbbell", title_en:"Personal Fitness Training", title_ar:"التدريب الشخصي للياقة", desc_en:"Customized 1-on-1 training programs for fat loss, muscle gain, strength, or overall fitness. Science-based approach.", desc_ar:"برامج تدريب فردية مخصصة لحرق الدهون أو بناء العضلات أو تحسين اللياقة العامة.", tag_en:"1-on-1", tag_ar:"فردي" },
    { id:3, icon:"fas fa-users", title_en:"Group Training", title_ar:"التدريب الجماعي", desc_en:"Dynamic group fitness sessions for up to 30+ participants. Motivating, fun, and highly effective.", desc_ar:"جلسات لياقة جماعية ديناميكية لأكثر من 30 مشاركاً. محفزة وممتعة وفعّالة.", tag_en:"30+ Members", tag_ar:"أكثر من 30 شخصاً" },
    { id:4, icon:"fas fa-apple-alt", title_en:"Nutrition Guidance", title_ar:"التوجيه الغذائي", desc_en:"Personalized nutritional plans based on scientific principles. Supporting your training goals with the right fuel.", desc_ar:"خطط غذائية مخصصة مبنية على مبادئ علمية لدعم أهدافك التدريبية.", tag_en:"Science-Based", tag_ar:"مبني علمياً" },
    { id:5, icon:"fas fa-child", title_en:"Youth & School PE", title_ar:"تدريب الأطفال والتربية البدنية", desc_en:"Physical education curricula design and youth sports coaching for elementary and secondary levels.", desc_ar:"تصميم مناهج التربية البدنية وتدريب الرياضة للشباب في المرحلة الابتدائية والمتوسطة.", tag_en:"All Ages", tag_ar:"جميع الأعمار" },
    { id:6, icon:"fas fa-heartbeat", title_en:"CPR & First Aid Training", title_ar:"تدريب الإسعافات الأولية", desc_en:"Certified CPR, AED, and First Aid training for individuals and organizations. Be prepared to save a life.", desc_ar:"تدريب معتمد على الإسعافات الأولية وإنعاش القلب والرئة للأفراد والمنظمات.", tag_en:"Certified", tag_ar:"معتمد" }
  ],

  // TABLE: blog
  blog: [
    { id:1, img:"1.png", cat_en:"Training", cat_ar:"تدريب", title_en:"Mastering the Basics of Karate", title_ar:"إتقان أساسيات الكاراتيه", excerpt_en:"Discover the fundamental techniques that build a strong foundation for any martial artist.", excerpt_ar:"اكتشف التقنيات الأساسية التي تبني أساساً قوياً لأي فنان قتالي.", content_en:"Discover the fundamental techniques that build a strong foundation for any martial artist. Karate is more than just physical combat; it's a discipline of the mind and body. In this detailed guide, we explore the stances, punches, and kicks that form the core of karate. Regular practice not only improves physical health but also instills a sense of respect, focus, and self-control.", content_ar:"اكتشف التقنيات الأساسية التي تبني أساساً قوياً لأي فنان قتالي. الكاراتيه هو أكثر من مجرد قتال بدني؛ إنه انضباط للعقل والجسد. في هذا الدليل المفصل، نستكشف الوقفات واللكمات والركلات التي تشكل جوهر الكاراتيه. الممارسة المنتظمة تحسن الصحة البدنية وتغرس إحساساً بالاحترام والتركيز.", date:"Oct 12, 2023" },
    { id:2, img:"2.png", cat_en:"Fitness", cat_ar:"لياقة بدنية", title_en:"Top 5 Exercises for Core Strength", title_ar:"أفضل 5 تمارين لقوة الجذع", excerpt_en:"Strengthen your core with these effective exercises tailored for all fitness levels.", excerpt_ar:"عزز قوة جذعك من خلال هذه التمارين الفعالة المصممة لجميع مستويات اللياقة.", content_en:"Strengthen your core with these effective exercises tailored for all fitness levels. A strong core is essential for overall stability and injury prevention. This post breaks down the plank, Russian twists, bicycle crunches, dead bugs, and leg raises, providing tips on perfect form and execution.", content_ar:"عزز قوة جذعك من خلال هذه التمارين الفعالة المصممة لجميع مستويات اللياقة. الجذع القوي ضروري للاستقرار العام والوقاية من الإصابات. يحلل هذا المقال تمارين البلانك، الالتواءات الروسية، وغيرها، مع تقديم نصائح حول الشكل والأداء المثالي.", date:"Nov 05, 2023" },
    { id:3, img:"3.jpg", cat_en:"Nutrition", cat_ar:"تغذية", title_en:"Fueling Your Body for Peak Performance", title_ar:"تغذية جسمك لأداء مثالي", excerpt_en:"Learn how proper nutrition can significantly impact your training results.", excerpt_ar:"تعلم كيف يمكن للتغذية السليمة أن تؤثر بشكل كبير على نتائج تدريبك.", content_en:"Learn how proper nutrition can significantly impact your training results. What you eat before and after a workout dictates how well you perform and recover. We discuss macronutrient ratios, the importance of hydration, and the best sources of lean protein and complex carbohydrates to support your active lifestyle.", content_ar:"تعلم كيف يمكن للتغذية السليمة أن تؤثر بشكل كبير على نتائج تدريبك. ما تأكله قبل وبعد التمرين يحدد مدى جودة أدائك وتعافيك. نناقش نسب المغذيات الكبيرة، وأهمية الترطيب، وأفضل مصادر البروتين لدعم نمط حياتك النشط.", date:"Dec 20, 2023" },
    { id:4, img:"4.jpg", cat_en:"Handball", cat_ar:"كرة اليد", title_en:"Tactical Approaches in Modern Handball", title_ar:"المقاربات التكتيكية في كرة اليد الحديثة", excerpt_en:"An in-depth analysis of the strategies used by top-tier handball teams today.", excerpt_ar:"تحليل متعمق للاستراتيجيات التي تستخدمها فرق كرة اليد من الدرجة الأولى اليوم.", content_en:"An in-depth analysis of the strategies used by top-tier handball teams today. Modern handball relies heavily on fast breaks, robust defensive formations like the 6-0 and 5-1, and quick transitions. This article breaks down these tactical approaches, offering insights for both coaches and players looking to elevate their game.", content_ar:"تحليل متعمق للاستراتيجيات التي تستخدمها فرق كرة اليد. تعتمد كرة اليد الحديثة بشكل كبير على الهجمات المرتدة السريعة والتشكيلات الدفاعية القوية مثل 6-0 و 5-1. يحلل هذا المقال هذه المقاربات التكتيكية، ويقدم رؤى للمدربين واللاعبين.", date:"Jan 15, 2024" },
    { id:5, img:"5.jpg", cat_en:"Health", cat_ar:"صحة", title_en:"The Importance of Rest and Recovery", title_ar:"أهمية الراحة والاستشفاء", excerpt_en:"Why taking a break is just as crucial as your toughest workout sessions.", excerpt_ar:"لماذا يعتبر أخذ قسط من الراحة أمراً بالغ الأهمية تماماً كأصعب جلسات التدريب.", content_en:"Why taking a break is just as crucial as your toughest workout sessions. Overtraining can lead to fatigue, decreased performance, and a higher risk of injury. We explore active recovery, the role of sleep in muscle repair, and techniques like foam rolling and stretching that keep your body in top condition.", content_ar:"لماذا يعتبر أخذ قسط من الراحة أمراً بالغ الأهمية. الإفراط في التدريب يمكن أن يؤدي إلى التعب وزيادة خطر الإصابة. نستكشف الاستشفاء النشط، ودور النوم في إصلاح العضلات، والتقنيات التي تحافظ على جسمك في أفضل حالة.", date:"Feb 28, 2024" },
    { id:6, img:"6.jpg", cat_en:"Motivation", cat_ar:"تحفيز", title_en:"Overcoming Mental Barriers in Sports", title_ar:"التغلب على الحواجز الذهنية في الرياضة", excerpt_en:"Strategies to stay focused and motivated when facing challenging physical goals.", excerpt_ar:"استراتيجيات للبقاء مركزاً ومتحفزاً عند مواجهة أهداف بدنية صعبة.", content_en:"Strategies to stay focused and motivated when facing challenging physical goals. Mental toughness is what separates good athletes from great ones. Learn how to set realistic milestones, visualize success, and push through plateaus with proven psychological techniques designed for high-performance athletes.", content_ar:"استراتيجيات للبقاء مركزاً ومتحفزاً عند مواجهة أهداف بدنية صعبة. الصلابة الذهنية هي ما يميز الرياضيين الجيدين عن العظماء. تعلم كيفية تحديد أهداف واقعية، وتصور النجاح، وتجاوز العقبات بتقنيات نفسية مثبتة للرياضيين ذوي الأداء العالي.", date:"Mar 10, 2024" }
  ],

  // TABLE: bookings (for SQLite backend)
  bookings: [],  // populated on form submit

  // TABLE: messages (for SQLite backend)
  messages: []   // populated on form submit
};

/* ─────────────────────────────────────
   LANGUAGE STATE
───────────────────────────────────── */
let currentLang = "en";

function t(item, field) {
  return item[`${field}_${currentLang}`] || item[`${field}_en`];
}

/* ─────────────────────────────────────
   RENDER FUNCTIONS
───────────────────────────────────── */
function renderEducation() {
  const el = document.getElementById("eduTimeline");
  el.innerHTML = DB.education.map((e,i) => `
    <div class="tl-item reveal reveal-delay-${i%3+1}">
      <div class="tl-dot"></div>
      <div class="tl-year">${e.year}</div>
      <div class="tl-title">${t(e,'title')}</div>
      <div class="tl-org">${t(e,'org')}</div>
      <div class="tl-desc">${t(e,'desc')}</div>
    </div>
  `).join("");
}

function renderPublications() {
  const el = document.getElementById("publications");
  el.innerHTML = DB.publications.map((p,i) => `
    <div class="pub-card reveal">
      <div class="pub-num">0${p.id}</div>
      <div>
        <div class="pub-title">${t(p,'title')}</div>
        <div class="pub-meta">${t(p,'meta')}</div>
      </div>
    </div>
  `).join("");
}

function renderCertificates() {
  const el = document.getElementById("certsGrid");
  el.innerHTML = DB.certificates.map((c,i) => `
    <div class="cert-card reveal reveal-delay-${i%4+1}">
      <div class="cert-icon"><i class="${c.icon}"></i></div>
      <div>
        <div class="cert-title">${t(c,'title')}</div>
        <div class="cert-year">${c.year}</div>
      </div>
    </div>
  `).join("");
}

function renderExperience() {
  const el = document.getElementById("expGrid");
  el.innerHTML = DB.experience.map((e,i) => `
    <div class="exp-card ${e.color}-card reveal reveal-delay-${i%3+1}">
      <div class="exp-icon-wrap"><i class="${e.icon}"></i></div>
      <div class="exp-period">${e.period}</div>
      <div class="exp-title">${t(e,'title')}</div>
      <div class="exp-desc">${t(e,'desc')}</div>
    </div>
  `).join("");
}

function renderServices() {
  const el = document.getElementById("servicesGrid");
  el.innerHTML = DB.services.map((s,i) => `
    <div class="service-card reveal reveal-delay-${i%4+1}">
      <div class="service-icon-wrap"><i class="${s.icon}"></i></div>
      <div class="service-title">${t(s,'title')}</div>
      <div class="service-desc">${t(s,'desc')}</div>
      <span class="service-tag">${t(s,'tag')}</span>
    </div>
  `).join("");
}

function renderBlog() {
  const el = document.getElementById("blogGrid");
  el.innerHTML = DB.blog.map((b,i) => `
    <div class="blog-card reveal reveal-delay-${i%3+1}" onclick="openBlogModal(${b.id})" style="cursor: pointer;">
      <div class="blog-thumb">
        <img src="${b.img}" alt="${t(b,'title')}">
      </div>
      <div class="blog-body">
        <div class="blog-cat">${t(b,'cat')}</div>
        <div class="blog-title">${t(b,'title')}</div>
        <div class="blog-excerpt">${t(b,'excerpt')}</div>
        <div class="blog-meta"><i class="fas fa-calendar-alt"></i> <span>${b.date}</span></div>
      </div>
    </div>
  `).join("");
}

function renderAll() {
  renderEducation();
  renderPublications();
  renderCertificates();
  renderExperience();
  renderServices();
  renderBlog();
  initReveal();
}

/* ─────────────────────────────────────
   LANGUAGE TOGGLE
───────────────────────────────────── */
function toggleLanguage() {
  currentLang = currentLang === "en" ? "ar" : "en";
  const html = document.documentElement;
  html.setAttribute("lang", currentLang === "ar" ? "ar" : "en");
  html.setAttribute("dir",  currentLang === "ar" ? "rtl" : "ltr");
  document.getElementById("langToggle").textContent = currentLang === "ar" ? "EN / ع" : "AR / EN";

  // Update all static [data-en][data-ar] elements
  document.querySelectorAll("[data-en]").forEach(el => {
    const text = el.getAttribute(`data-${currentLang}`);
    if (text) el.innerHTML = text;
  });

  // Re-render dynamic content
  renderAll();
}

/* ─────────────────────────────────────
   DARK MODE
───────────────────────────────────── */
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  const icon = document.querySelector("#themeToggle i");
  icon.className = isDark ? "fas fa-moon" : "fas fa-sun";
}

/* ─────────────────────────────────────
   NAVBAR SCROLL
───────────────────────────────────── */
window.addEventListener("scroll", () => {
  const nb = document.getElementById("navbar");
  nb.classList.toggle("scrolled", window.scrollY > 30);
  document.getElementById("scrollTop").classList.toggle("visible", window.scrollY > 400);

  // Active nav link
  const sections = ["home","about","education","experience","services","blog","book","contact"];
  let current = "";
  sections.forEach(id => {
    const sec = document.getElementById(id);
    if (sec && window.scrollY >= sec.offsetTop - 100) current = id;
  });
  document.querySelectorAll(".nav-links a").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
});

/* ─────────────────────────────────────
   HAMBURGER MENU
───────────────────────────────────── */
document.getElementById("hamburger").addEventListener("click", function() {
  this.classList.toggle("open");
  document.getElementById("mobileMenu").classList.toggle("open");
});
document.querySelectorAll(".mobile-menu a").forEach(a => {
  a.addEventListener("click", () => {
    document.getElementById("hamburger").classList.remove("open");
    document.getElementById("mobileMenu").classList.remove("open");
  });
});

/* ─────────────────────────────────────
   SESSION TYPE SELECTION
───────────────────────────────────── */
document.querySelectorAll(".session-type").forEach(el => {
  el.addEventListener("click", function() {
    document.querySelectorAll(".session-type").forEach(e => e.classList.remove("selected"));
    this.classList.add("selected");
    const type = this.dataset.type;
    const sel = document.getElementById("bfType");
    if(sel) sel.value = type;
  });
});

/* ─────────────────────────────────────
   SCROLL REVEAL
───────────────────────────────────── */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("revealed"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.revealed)").forEach(el => obs.observe(el));
}

/* ─────────────────────────────────────
   BLOG MODAL LOGIC
───────────────────────────────────── */
function openBlogModal(id) {
  const b = DB.blog.find(x => x.id === id);
  if(!b) return;
  document.getElementById('modalImg').src = b.img;
  document.getElementById('modalCat').textContent = t(b, 'cat');
  document.getElementById('modalDate').textContent = b.date;
  document.getElementById('modalTitle').textContent = t(b, 'title');
  document.getElementById('modalText').innerHTML = t(b, 'content') || t(b, 'excerpt');
  document.getElementById('blogModal').classList.add('active');
  document.body.style.overflow = 'hidden'; // تمنع المستخدم من النزول بالصفحة أثناء فتح النافذة
}
function closeBlogModal() {
  document.getElementById('blogModal').classList.remove('active');
  document.body.style.overflow = '';
}

/* ─────────────────────────────────────
   FORM SUBMISSIONS
   (SQLite-ready: data pushed to DB arrays
    Replace with fetch('/api/...') later)
───────────────────────────────────── */
function submitBooking() {
  const name    = document.getElementById("bfName").value.trim();
  const lname   = document.getElementById("bfLname").value.trim();
  const contact = document.getElementById("bfContact").value.trim();
  const typeSel = document.getElementById("bfType");
  const typeVal = typeSel.value;
  const typeText = typeSel.options[typeSel.selectedIndex].text;
  const date    = document.getElementById("bfDate").value;
  const notes   = document.getElementById("bfNotes").value.trim();

  if (!name || !contact) {
    alert(currentLang === "ar" ? "يرجى ملء الحقول المطلوبة" : "Please fill in required fields.");
    return;
  }

  // تغيير شكل الزر لإظهار حالة التحميل
  const btn = document.querySelector("#bookFormWrap .btn-book");
  const originalText = btn.innerHTML;
  btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${currentLang === "ar" ? "جاري الإرسال..." : "Sending..."}`;
  btn.disabled = true;

  // تجهيز المتغيرات لتتطابق مع قالب EmailJS الخاص بك
  const templateParams = {
    from_name: name + " " + lname,
    time: new Date().toLocaleString(currentLang === "ar" ? 'ar-EG' : 'en-US'),
    contact_info: contact,
    session_type: typeText,
    booking_date: date || (currentLang === "ar" ? "غير محدد" : "Not specified"),
    message: notes || (currentLang === "ar" ? "لا توجد ملاحظات" : "No notes provided"),
    reply_to: contact // سيتيح لك الرد المباشر إذا كان قد أدخل بريده الإلكتروني
  };

  // تم إضافة Service ID الجديد و Template ID لنموذج الحجز
  emailjs.send("service_95bdqco", "template_k5v2abc", templateParams)
    .then(function(response) {
      console.log('SUCCESS!', response.status, response.text);
      
      // إخفاء النموذج وإظهار رسالة النجاح
      document.getElementById("bookFormWrap").querySelector("h3").style.display = "none";
      document.querySelectorAll("#bookFormWrap .form-group, #bookFormWrap .form-row, #bookFormWrap .btn-book")
        .forEach(el => el.style.display = "none");
      document.getElementById("bookingSuccess").style.display = "block";
      document.querySelector("#bookingSuccess h4").textContent = currentLang === "ar" ? "تم إرسال طلب الحجز!" : "Booking Request Sent!";
      
    }, function(error) {
      console.log('FAILED...', error);
      alert(currentLang === "ar" ? "عذراً، حدث خطأ أثناء الإرسال. يرجى المحاولة لاحقاً." : "Failed to send booking. Please try again later.");
      
      // إعادة الزر لحالته الأصلية
      btn.innerHTML = originalText;
      btn.disabled = false;
    });
}

function submitContact() {
  const name    = document.getElementById("cfName").value.trim();
  const email   = document.getElementById("cfEmail").value.trim();
  const subject = document.getElementById("cfSubject").value.trim();
  const message = document.getElementById("cfMessage").value.trim();

  if (!name || !email || !message) {
    alert(currentLang === "ar" ? "يرجى ملء جميع الحقول" : "Please fill in all fields.");
    return;
  }

  // تغيير شكل الزر لإظهار حالة التحميل
  const btn = document.querySelector("#contactFormWrap .btn-send");
  const originalText = btn.innerHTML;
  btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${currentLang === "ar" ? "جاري الإرسال..." : "Sending..."}`;
  btn.disabled = true;

  // تجهيز متغيرات رسائل "اتصل بنا"
  const templateParams = {
    from_name: name,
    reply_to: email,
    subject: subject || "رسالة تواصل جديدة",
    message: message
  };

  // تم إضافة Template ID الخاص بنموذج "اتصل بنا" بنجاح
  emailjs.send("service_2ek62oc", "template_2ay93tw", templateParams)
    .then(function(response) {
      console.log('SUCCESS!', response.status, response.text);
      
      // إخفاء النموذج وإظهار رسالة النجاح
      document.getElementById("contactFormWrap").querySelector("h3").style.display = "none";
      document.querySelectorAll("#contactFormWrap .form-group, #contactFormWrap .form-row, #contactFormWrap .btn-send")
        .forEach(el => el.style.display = "none");
      document.getElementById("sendSuccess").style.display = "block";
      document.querySelector("#sendSuccess h4").textContent = currentLang === "ar" ? "تم إرسال الرسالة!" : "Message Sent!";
      
    }, function(error) {
      console.log('FAILED...', error);
      alert(currentLang === "ar" ? "عذراً، حدث خطأ أثناء الإرسال. يرجى المحاولة لاحقاً." : "Failed to send message. Please try again later.");
      btn.innerHTML = originalText;
      btn.disabled = false;
    });
}

/* ─────────────────────────────────────
   CTRL BINDINGS
───────────────────────────────────── */
document.getElementById("themeToggle").addEventListener("click", toggleTheme);
document.getElementById("langToggle").addEventListener("click", toggleLanguage);

// Check system dark mode preference
if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
  document.documentElement.setAttribute("data-theme","dark");
  const icon = document.querySelector("#themeToggle i");
  if(icon) icon.className = "fas fa-sun";
}

/* ─────────────────────────────────────
   INIT
───────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  
  // إغلاق النافذة المنبثقة عند الضغط في أي مكان خارجها
  const modal = document.getElementById('blogModal');
  if(modal) {
    modal.addEventListener('click', (e) => {
      if(e.target === modal) closeBlogModal();
    });
  }
});