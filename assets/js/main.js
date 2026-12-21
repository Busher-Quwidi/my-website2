/* بيانات الفعاليات (وهمية) – تُستخدم في كل الصفحات */
const CATS = {
  culture: "ثقافة",
  sport: "رياضة",
  music: "موسيقى",
  family: "عائلي",
  tech: "تقنية",
};
const EVENTS = [
  {
    id: 1,
    t: "أمسية الشعر والفن",
    c: "culture",
    d: "2027-01-05",
    l: "online",
    pl: "بث مباشر",
    img: "poetry",
    f: 1,
    s: "أمسية ثقافية تجمع الشعر والفن التشكيلي.",
  },
  {
    id: 2,
    t: "ماراثون الجامعة",
    c: "sport",
    d: "2027-01-08",
    l: "campus",
    pl: "ملعب الجامعة",
    img: "marathon",
    f: 1,
    s: "سباق 5 كم مفتوح لكل الطلاب والموظفين.",
  },
  {
    id: 3,
    t: "حفل الموسيقى الشرقية",
    c: "music",
    d: "2027-01-12",
    l: "campus",
    pl: "مسرح الجامعة",
    img: "oud",
    f: 1,
    s: "عزف حي لفرقة الجامعة على العود والقانون.",
  },
  {
    id: 4,
    t: "يوم العائلة المفتوح",
    c: "family",
    d: "2027-01-15",
    l: "campus",
    pl: "حديقة الجامعة",
    img: "family",
    f: 0,
    s: "ألعاب وورش للأطفال وأنشطة للأهل.",
  },
  {
    id: 5,
    t: "ورشة الذكاء الاصطناعي",
    c: "tech",
    d: "2027-01-18",
    l: "online",
    pl: "عبر Zoom",
    img: "robot",
    f: 0,
    s: "مدخل عملي إلى أدوات الذكاء الاصطناعي.",
  },
  {
    id: 6,
    t: "معرض الكتاب الجامعي",
    c: "culture",
    d: "2027-01-22",
    l: "campus",
    pl: "قاعة المكتبة",
    img: "books",
    f: 0,
    s: "عناوين جديدة وتوقيع كتب مع المؤلفين.",
  },
  {
    id: 7,
    t: "بطولة كرة الطاولة",
    c: "sport",
    d: "2027-01-25",
    l: "campus",
    pl: "الصالة الرياضية",
    img: "pingpong",
    f: 0,
    s: "بطولة فردية بين كليات الجامعة.",
  },
  {
    id: 8,
    t: "هاكاثون الويب",
    c: "tech",
    d: "2027-02-01",
    l: "online",
    pl: "عبر Discord",
    img: "code",
    f: 0,
    s: "٢٤ ساعة لبناء مشروع ويب بفرق صغيرة.",
  },
];
const $ = (s) => document.querySelector(s);
const img = (e, w = 600, h = 400) =>
  `https://picsum.photos/seed/${e.img}/${w}/${h}`;
const card = (
  e,
) => `<div class="col-md-6 col-lg-4"><div class="card h-100"><img src="${img(e)}" class="card-img-top" alt="${e.t}"><div class="card-body d-flex flex-column">
<div class="mb-2"><span class="badge c-${e.c}">${CATS[e.c]}</span>${e.id == 1 ? ' <span class="badge bg-danger">الحدث اليوم</span>' : ""}</div>
<h5>${e.t}</h5><p class="small text-muted mb-1">📅 ${e.d} &nbsp; 📍 ${e.pl}</p><p>${e.s}</p>
<a href="event.html?id=${e.id}" class="btn btn-warning mt-auto">التفاصيل</a></div></div></div>`;
const page = document.body.dataset.page;

/* الرئيسية: سلايدر (Bootstrap Carousel) + أزرار التصنيفات + أحدث الفعاليات */
if (page === "home") {
  const F = EVENTS.filter((e) => e.f);
  $("#slides").innerHTML = F.map(
    (e, i) =>
      `<div class="carousel-item slide ${i ? "" : "active"}"><img src="${img(e, 1200, 500)}" class="d-block w-100" alt="${e.t}"><div class="carousel-caption"><h3>${e.t}</h3><p>${e.s}</p><a href="event.html?id=${e.id}" class="btn btn-warning">التفاصيل</a></div></div>`,
  ).join("");
  $("#cats").innerHTML = Object.entries(CATS)
    .map(
      ([k, v]) =>
        `<a href="events.html?cat=${k}" class="badge rounded-pill c-${k} cat-btn">${v}</a>`,
    )
    .join(" ");
  $("#latest").innerHTML = EVENTS.slice(0, 6).map(card).join("");
}

/* قائمة الفعاليات: بحث + فلترة حسب التصنيف/التاريخ/الموقع + حفظ آخر تصنيف في localStorage */
if (page === "events") {
  $("#cat").innerHTML =
    '<option value="">كل التصنيفات</option>' +
    Object.entries(CATS)
      .map(([k, v]) => `<option value="${k}">${v}</option>`)
      .join("");
  $("#cat").value =
    new URLSearchParams(location.search).get("cat") ||
    localStorage.getItem("cat") ||
    "";
  const render = () => {
    const q = $("#q").value.trim(),
      c = $("#cat").value,
      d = $("#date").value,
      l = $("#loc").value;
    const r = EVENTS.filter(
      (e) =>
        (!q || e.t.includes(q) || e.s.includes(q)) &&
        (!c || e.c == c) &&
        (!d || e.d >= d) &&
        (!l || e.l == l),
    );
    $("#list").innerHTML =
      r.map(card).join("") ||
      '<div class="alert alert-info">لا توجد فعاليات مطابقة. جرّب تغيير الفلاتر.</div>';
    localStorage.setItem("cat", c);
  };
  ["q", "cat", "date", "loc"].forEach((i) =>
    $("#" + i).addEventListener("input", render),
  );
  render();
}

/* تفاصيل الفعالية: تُقرأ من ?id= ، مع تقويم (ics) ومشاركة وحجز وهمي */
if (page === "event") {
  const e =
    EVENTS.find(
      (x) => x.id == new URLSearchParams(location.search).get("id"),
    ) || EVENTS[0];
  document.title = e.t;
  $("#ev").innerHTML =
    `<span class="badge c-${e.c} mb-2">${CATS[e.c]}</span><h1>${e.t}</h1>
  <p class="text-muted">📅 ${e.d} &nbsp; 📍 ${e.pl}</p>
  <img src="${img(e, 1000, 450)}" class="img-fluid rounded mb-3" alt="${e.t}">
  <p>${e.s} يتضمن البرنامج فقرات تفاعلية ومشاركة من طلاب وأساتذة الجامعة، والدخول مجاني بعد التسجيل المسبق.</p>
  <div class="row g-2 gallery mb-3">${[1, 2, 3].map((n) => `<div class="col-4"><img src="https://picsum.photos/seed/${e.img}${n}/400/300" alt=""></div>`).join("")}</div>`;
  $("#map").textContent = "📍 " + e.pl;
  $("#calBtn").onclick = () => {
    // إنشاء ملف تقويم .ics وتنزيله
    const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${e.t}\nDTSTART;VALUE=DATE:${e.d.replace(/-/g, "")}\nLOCATION:${e.pl}\nEND:VEVENT\nEND:VCALENDAR`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "event.ics";
    a.click();
  };
  $("#shareBtn").onclick = () => {
    navigator.clipboard && navigator.clipboard.writeText(location.href);
    alert("تم نسخ رابط الفعالية");
  };
  $("#bookForm").onsubmit = (ev) => {
    ev.preventDefault();
    $("#bookMsg").innerHTML =
      '<div class="alert alert-success">تم حجز مكانك (حجز تجريبي).</div>';
  };
  $("#related").innerHTML = EVENTS.filter(
    (x) => (x.c == e.c && x.id != e.id) || x.id == (e.id % 8) + 1,
  )
    .slice(0, 3)
    .map(card)
    .join("");
}

/* اتصل بنا: تحقق من الحقول + Bootstrap Alert */
if (page === "contact") {
  $("#cForm").onsubmit = (ev) => {
    ev.preventDefault();
    const n = $("#name").value.trim(),
      m = $("#email").value.trim(),
      t = $("#msg").value.trim();
    const ok = n && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m) && t.length >= 10;
    $("#alert").innerHTML = ok
      ? '<div class="alert alert-success">تم إرسال رسالتك، شكراً لك.</div>'
      : '<div class="alert alert-danger">تحقق من الحقول: الاسم مطلوب، البريد صحيح، والرسالة 10 أحرف على الأقل.</div>';
    if (ok) ev.target.reset();
  };
}

/* الوضع الداكن + زر العودة للأعلى (Bonus) */
const setDark = (on) => {
  document.body.classList.toggle("dark", on);
  document.documentElement.setAttribute("data-bs-theme", on ? "dark" : "light"); // لتغيير ألوان مكونات Bootstrap
  localStorage.setItem("dark", on ? "1" : "0");
};
setDark(localStorage.getItem("dark") === "1");
$("#darkBtn").onclick = () =>
  setDark(!document.body.classList.contains("dark"));
const topBtn = $("#topBtn"); // ملاحظة: لا نسمّيه top لأنه اسم محجوز في المتصفح (window.top)
addEventListener(
  "scroll",
  () => (topBtn.style.display = scrollY > 300 ? "block" : "none"),
);
topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
