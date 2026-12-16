/**
 * 品牌与发布信息统一配置中心
 * 后续若更新版本号、生效日期或支持邮箱，仅需修改此处字段并同步静态 HTML 文本即可全局生效。
 */
window.ZEROCUE_BRAND = {
  brandZh: "期匣",
  brandEn: "ZeroCue",
  supportEmail: "canaceczl@gmail.com",
  effectiveDateZh: "2026 年 12 月 15 日",
  effectiveDateEn: "December 15, 2026",
  version: "1.0.0",
  minIOS: "iOS 17.0+",
  appStoreUrl: "#interactive-stage"
};

(function initBrandAndLanguage() {
  const cfg = window.ZEROCUE_BRAND;

  function applyBrandTokens() {
    document.querySelectorAll("[data-brand-zh]").forEach((el) => {
      el.textContent = cfg.brandZh;
    });
    document.querySelectorAll("[data-brand-en]").forEach((el) => {
      el.textContent = cfg.brandEn;
    });
    document.querySelectorAll("[data-brand-pair]").forEach((el) => {
      el.textContent = `${cfg.brandZh} ${cfg.brandEn}`;
    });
    document.querySelectorAll("[data-support-email]").forEach((el) => {
      el.textContent = cfg.supportEmail;
      if (el.tagName === "A") {
        const subject = encodeURIComponent(`[${cfg.brandEn}] Support Inquiry`);
        el.setAttribute("href", `mailto:${cfg.supportEmail}?subject=${subject}`);
      }
    });
    document.querySelectorAll("[data-support-mailto]").forEach((el) => {
      if (el.tagName === "A") {
        const subject = encodeURIComponent(`[${cfg.brandEn}] Support Inquiry`);
        el.setAttribute("href", `mailto:${cfg.supportEmail}?subject=${subject}`);
      }
    });
    document.querySelectorAll("[data-effective-date-zh]").forEach((el) => {
      el.textContent = cfg.effectiveDateZh;
    });
    document.querySelectorAll("[data-effective-date-en]").forEach((el) => {
      el.textContent = cfg.effectiveDateEn;
    });
  }

  function setLanguage(lang) {
    const safeLang = lang === "en" ? "en" : "zh";
    document.documentElement.setAttribute("data-lang", safeLang);
    document.documentElement.setAttribute("lang", safeLang === "en" ? "en" : "zh-CN");
    try {
      localStorage.setItem("zerocue.site.lang", safeLang);
    } catch (_) {}

    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-switch") === safeLang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });

    const titleAttr = safeLang === "en" ? "data-title-en" : "data-title-zh";
    const pageTitle = document.body.getAttribute(titleAttr);
    if (pageTitle) {
      document.title = pageTitle
        .replace(/\{zh\}/g, cfg.brandZh)
        .replace(/\{en\}/g, cfg.brandEn);
    }
  }

  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyBrandTokens();
    initHeaderScroll();

    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    let initialLang = "zh";
    if (paramLang === "en" || paramLang === "zh") {
      initialLang = paramLang;
    } else {
      try {
        const saved = localStorage.getItem("zerocue.site.lang");
        if (saved === "en" || saved === "zh") initialLang = saved;
      } catch (_) {}
    }
    setLanguage(initialLang);

    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.getAttribute("data-lang-switch"));
      });
    });
  });
})();
