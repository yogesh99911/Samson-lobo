/* add lightweight client-side i18n for EN/HI/MR; no external libs */
;(() => {
  const STORAGE_KEY = "samson2_lang"
  const defaultLang = "en"
  const supported = ["en", "hi", "mr"]

  const t = {
    en: {
      "nav.home": "Home",
      "nav.about": "ABOUT US",
      "nav.work": "OUR WORK",
      "nav.involved": "GET INVOLVED",
      "nav.gallery": "GALLERY",
      "nav.contact": "CONTACT US",

      "top.language": "Language",
      "btn.donate": "Donate",
      "btn.learnMore": "Learn More",
      "gallery.viewAll": "View All",
      "notice.title": "NOTICE BOARD",

      "footer.company": "Company",
      "footer.support": "Support",
      "footer.contactus": "Contact Us",
      "footer.home": "Home",
      "footer.about": "About Us",
      "footer.donations": "Donations",
      "footer.work": "Our Work",
      "footer.help": "Help Center",
      "footer.terms": "Terms of Service",
      "footer.privacy": "Privacy Policy",
      "footer.status": "Status",

      // Common page headers
      "page.about": "About Us",
      "page.work": "Our Work",
      "page.involved": "Get Involved",
      "page.gallery": "Gallery",
      "page.contact": "Contact Us",
      "page.donate": "Make a Donation",

      // Index hero and welcome
      "home.hero.cta1": "Donate",
      "home.hero.cta2": "Learn More",
      "home.welcome.title": "WELCOME TO SAMSON ASSOCIATION",
      "home.services.education": "Education",
      "home.services.healthcare": "Healthcare",
      "home.services.social": "Social Service",
      "home.services.religious": "Religious Work",
      "home.services.learnMore": "Learn more",
      "home.gallery.title": "EVENT GALLERY",
    },
    hi: {
      "nav.home": "होम",
      "nav.about": "हमारे बारे में",
      "nav.work": "हमारा कार्य",
      "nav.involved": "जुड़ें",
      "nav.gallery": "गैलरी",
      "nav.contact": "संपर्क करें",

      "top.language": "भाषा",
      "btn.donate": "दान करें",
      "btn.learnMore": "और जानें",
      "gallery.viewAll": "सभी देखें",
      "notice.title": "सूचना पट्ट",

      "footer.company": "कंपनी",
      "footer.support": "सहायता",
      "footer.contactus": "हमसे संपर्क करें",
      "footer.home": "होम",
      "footer.about": "हमारे बारे में",
      "footer.donations": "दान",
      "footer.work": "हमारा कार्य",
      "footer.help": "सहायता केंद्र",
      "footer.terms": "सेवा की शर्तें",
      "footer.privacy": "गोपनीयता नीति",
      "footer.status": "स्थिति",

      "page.about": "हमारे बारे में",
      "page.work": "हमारा कार्य",
      "page.involved": "जुड़ें",
      "page.gallery": "गैलरी",
      "page.contact": "संपर्क करें",
      "page.donate": "दान करें",

      "home.hero.cta1": "दान करें",
      "home.hero.cta2": "और जानें",
      "home.welcome.title": "समसन एसोसिएशन में आपका स्वागत है",
      "home.services.education": "शिक्षा",
      "home.services.healthcare": "स्वास्थ्य सेवा",
      "home.services.social": "सामाजिक सेवा",
      "home.services.religious": "धार्मिक कार्य",
      "home.services.learnMore": "अधिक जानें",
      "home.gallery.title": "इवेंट गैलरी",
    },
    mr: {
      "nav.home": "मुख्य पृष्ठ",
      "nav.about": "आमच्याबद्दल",
      "nav.work": "आमचे काम",
      "nav.involved": "सहभागी व्हा",
      "nav.gallery": "गॅलरी",
      "nav.contact": "संपर्क करा",

      "top.language": "भाषा",
      "btn.donate": "देणगी द्या",
      "btn.learnMore": "अधिक जाणून घ्या",
      "gallery.viewAll": "सर्व पहा",
      "notice.title": "सूचना फलक",

      "footer.company": "कंपनी",
      "footer.support": "समर्थन",
      "footer.contactus": "आमच्याशी संपर्क",
      "footer.home": "मुख्य पृष्ठ",
      "footer.about": "आमच्याबद्दल",
      "footer.donations": "देणग्या",
      "footer.work": "आमचे काम",
      "footer.help": "मदत केंद्र",
      "footer.terms": "सेवेची अटी",
      "footer.privacy": "गोपनीयता धोरण",
      "footer.status": "स्थिती",

      "page.about": "आमच्याबद्दल",
      "page.work": "आमचे काम",
      "page.involved": "सहभागी व्हा",
      "page.gallery": "गॅलरी",
      "page.contact": "संपर्क करा",
      "page.donate": "देणगी द्या",

      "home.hero.cta1": "देणगी द्या",
      "home.hero.cta2": "अधिक जाणून घ्या",
      "home.welcome.title": "SAMSON असोसिएशन मध्ये आपले स्वागत आहे",
      "home.services.education": "शिक्षण",
      "home.services.healthcare": "आरोग्यसेवा",
      "home.services.social": "सामाजिक सेवा",
      "home.services.religious": "धार्मिक कार्य",
      "home.services.learnMore": "अधिक जाणून घ्या",
      "home.gallery.title": "इव्हेंट गॅलरी",
    },
  }

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && supported.includes(saved)) return saved
    return defaultLang
  }

  function setLang(lang) {
    if (!supported.includes(lang)) return
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.setAttribute("lang", lang)
    applyTranslations(lang)
    // sync selector across pages if present
    const selects = document.querySelectorAll("#languageSelect")
    selects.forEach((s) => (s.value = lang))
  }

  function applyTranslations(lang) {
    const nodes = document.querySelectorAll("[data-i18n]")
    nodes.forEach((el) => {
      const key = el.getAttribute("data-i18n")
      const val = t[lang] && t[lang][key]
      if (val) {
        // preserve buttons/links - replace text only
        if ("value" in el && (el.tagName === "INPUT" || el.tagName === "BUTTON")) {
          el.value = val
          el.textContent = val
        } else {
          el.textContent = val
        }
      }
    })

    // Attributes e.g. placeholders: data-i18n-attr="placeholder:footer.company"
    const attrNodes = document.querySelectorAll("[data-i18n-attr]")
    attrNodes.forEach((el) => {
      const pairs = el.getAttribute("data-i18n-attr").split(",")
      pairs.forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim())
        const val = t[lang] && t[lang][key]
        if (attr && val) el.setAttribute(attr, val)
      })
    })
  }

  // initialize once DOM is ready
  document.addEventListener("DOMContentLoaded", () => {
    const current = getLang()
    setLang(current)

    // attach change handler
    document.body.addEventListener("change", (e) => {
      const target = e.target
      if (target && target.id === "languageSelect") {
        setLang(target.value)
      }
    })
  })

  // expose for debugging if needed
  window.__i18nSetLang = setLang
})()
