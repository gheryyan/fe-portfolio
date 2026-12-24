import { createContext, useContext } from "react";

// Interface text only. Content from the API (projects, certificates) stays in
// the language the backend sends; see useLocalized for the hook-up point.
const DICT = {
  en: {
    "meta.title": "Gheryyan Washesya Syagara · Software & Security",
    "skip": "Skip to content",
    "newTab": "(opens in a new tab)",

    "nav.label": "Primary",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.certificates": "Certificates",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "nav.close": "Close",
    "theme.light": "Light mode",
    "theme.dark": "Dark mode",
    "theme.switchTo": "Switch to {theme} theme",
    "theme.name.light": "light",
    "theme.name.dark": "dark",
    "lang.switch": "Baca dalam Bahasa Indonesia",

    "hero.status": "Open to work · Bogor, Indonesia",
    "hero.tagline": "Builds web apps. Practises security.",
    "hero.intro": "Computer Science graduate building web apps with Laravel and React, and training in security through hands-on labs. Looking for a web developer or junior security role.",
    "hero.portraitAlt": "Portrait of {name}",
    "cta.viewProjects": "View projects",
    "cta.contact": "Contact me",
    "cta.cv": "Download CV",

    "featured.title": "Selected projects",
    "featured.all": "All projects ({n})",
    "featured.empty": "Projects will appear here once they're published.",
    "skills.title": "Skills and tools",
    "skills.tools": "{label} tools",
    "contact.title": "Have a role or a project in mind?",
    "contact.lede": "I'm currently open to opportunities in web development and cybersecurity.",
    "contact.whatsapp": "Send a message",
    "contact.copy": "Copy",
    "contact.allOptions": "All contact options",
    "contact.copied": "Copied",
    "contact.copiedLong": "Email address copied",
    "contact.empty": "Contact details haven't been added yet.",

    "state.loading": "Loading {what}…",
    "state.error": "Couldn't load {what}. The server may be offline or unreachable.",
    "state.retry": "Try again",
    "what.projects": "projects",
    "what.project": "this project",
    "what.certificates": "certificates",
    "what.contact": "contact details",

    "projects.title": "Projects",
    "projects.empty": "No projects have been published yet.",
    "count.projects.one": "{n} project",
    "count.projects.other": "{n} projects",
    "card.dev": "Development",
    "card.sec": "Security",
    "card.noImage": "No preview image",
    "card.view": "View project",

    "certs.title": "Certificates",
    "certs.empty": "No certificates have been added yet.",
    "count.certs.one": "{n} certificate",
    "count.certs.other": "{n} certificates",
    "certs.view": "View certificate",
    "certs.all": "All certificates ({n})",
    "certs.viewFor": "for {title}",

    "detail.back": "All projects",
    "detail.notFound": "Project not found",
    "detail.notFoundBody": "There's no project at this address. It may have been renamed or removed.",
    "detail.open": "Open the project",
    "detail.stack": "Tech stack",
    "detail.about": "About the project",
    "detail.role": "My role",
    "detail.csr": "Challenge, solution, result",
    "detail.challenge": "Challenge",
    "detail.solution": "Solution",
    "detail.result": "Result",
    "detail.more": "More projects",
    "detail.prev": "Previous project",
    "detail.next": "Next project",

    "gallery.open": "Open image {i} of {n} full size",
    "gallery.prev": "Previous image",
    "gallery.next": "Next image",
    "gallery.all": "All images",
    "gallery.show": "Show image {i}",
    "gallery.alt": "{title}, image {i}",
    "lightbox.label": "{title}, image {i} of {n}",
    "lightbox.close": "Close",

    "notFound.title": "Page not found",
    "notFound.body": "This address doesn't match any page.",
    "notFound.home": "Back to home",
  },

  id: {
    "meta.title": "Gheryyan Washesya Syagara · Perangkat Lunak & Keamanan",
    "skip": "Langsung ke konten",
    "newTab": "(membuka tab baru)",

    "nav.label": "Utama",
    "nav.projects": "Proyek",
    "nav.skills": "Keahlian",
    "nav.certificates": "Sertifikat",
    "nav.contact": "Kontak",
    "nav.menu": "Menu",
    "nav.close": "Tutup",
    "theme.light": "Mode terang",
    "theme.dark": "Mode gelap",
    "theme.switchTo": "Ganti ke tema {theme}",
    "theme.name.light": "terang",
    "theme.name.dark": "gelap",
    "lang.switch": "Read in English",

    "hero.status": "Terbuka untuk bekerja · Bogor, Indonesia",
    "hero.tagline": "Membangun aplikasi web. Berlatih keamanan siber.",
    "hero.intro": "Lulusan Ilmu Komputer yang membangun aplikasi web dengan Laravel dan React, serta berlatih keamanan lewat lab praktik. Mencari peran web developer atau junior security.",
    "hero.portraitAlt": "Foto {name}",
    "cta.viewProjects": "Lihat proyek",
    "cta.contact": "Hubungi saya",
    "cta.cv": "Unduh CV",

    "featured.title": "Proyek pilihan",
    "featured.all": "Semua proyek ({n})",
    "featured.empty": "Proyek akan tampil di sini setelah dipublikasikan.",
    "skills.title": "Keahlian dan alat",
    "skills.tools": "Tools {label}",
    "contact.title": "Punya lowongan atau proyek?",
    "contact.lede": "Saat ini saya terbuka untuk peluang di bidang pengembangan web dan keamanan siber.",
    "contact.whatsapp": "Kirim pesan",
    "contact.copy": "Salin",
    "contact.allOptions": "Semua opsi kontak",
    "contact.copied": "Tersalin",
    "contact.copiedLong": "Alamat email disalin",
    "contact.empty": "Detail kontak belum ditambahkan.",

    "state.loading": "Memuat {what}…",
    "state.error": "Gagal memuat {what}. Server mungkin sedang offline atau tidak dapat dijangkau.",
    "state.retry": "Coba lagi",
    "what.projects": "proyek",
    "what.project": "proyek ini",
    "what.certificates": "sertifikat",
    "what.contact": "detail kontak",

    "projects.title": "Proyek",
    "projects.empty": "Belum ada proyek yang dipublikasikan.",
    "count.projects.one": "{n} proyek",
    "count.projects.other": "{n} proyek",
    "card.dev": "Pengembangan",
    "card.sec": "Keamanan",
    "card.noImage": "Tidak ada gambar pratinjau",
    "card.view": "Lihat proyek",

    "certs.title": "Sertifikat",
    "certs.empty": "Belum ada sertifikat yang ditambahkan.",
    "count.certs.one": "{n} sertifikat",
    "count.certs.other": "{n} sertifikat",
    "certs.view": "Lihat sertifikat",
    "certs.all": "Semua sertifikat ({n})",
    "certs.viewFor": "untuk {title}",

    "detail.back": "Semua proyek",
    "detail.notFound": "Proyek tidak ditemukan",
    "detail.notFoundBody": "Tidak ada proyek di alamat ini. Mungkin sudah diganti nama atau dihapus.",
    "detail.open": "Buka proyek",
    "detail.stack": "Teknologi",
    "detail.about": "Tentang proyek",
    "detail.role": "Peran saya",
    "detail.csr": "Tantangan, solusi, hasil",
    "detail.challenge": "Tantangan",
    "detail.solution": "Solusi",
    "detail.result": "Hasil",
    "detail.more": "Proyek lainnya",
    "detail.prev": "Proyek sebelumnya",
    "detail.next": "Proyek berikutnya",

    "gallery.open": "Buka gambar {i} dari {n} dalam ukuran penuh",
    "gallery.prev": "Gambar sebelumnya",
    "gallery.next": "Gambar berikutnya",
    "gallery.all": "Semua gambar",
    "gallery.show": "Tampilkan gambar {i}",
    "gallery.alt": "{title}, gambar {i}",
    "lightbox.label": "{title}, gambar {i} dari {n}",
    "lightbox.close": "Tutup",

    "notFound.title": "Halaman tidak ditemukan",
    "notFound.body": "Alamat ini tidak cocok dengan halaman mana pun.",
    "notFound.home": "Kembali ke beranda",
  },
};

export const LANGS = ["en", "id"];

export function initialLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
  } catch {
    // storage blocked: fall back to the browser language
  }
  return navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
}

export function translate(lang, key, vars) {
  let s = DICT[lang]?.[key] ?? DICT.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

export const LangContext = createContext({ lang: "en", setLang: () => {} });

export const useLang = () => useContext(LangContext);

export function useT() {
  const { lang } = useLang();
  return (key, vars) => translate(lang, key, vars);
}

// For API content: when Indonesian is active and the backend sends a
// `<field>_id` value (e.g. summary_id), use it; otherwise the original field.
export function useLocalized() {
  const { lang } = useLang();
  return (obj, field) => (lang === "id" && obj?.[`${field}_id`]) || obj?.[field];
}
