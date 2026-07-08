import Container from "./Container";

const menuItems = [
  {
    label: "Beranda",
    href: "#",
  },
  {
    label: "Edugame",
    href: "register",
  },
  {
    label: "Buku",
    href: "register",
  },
  {
    label: "Berlangganan",
    href: "register",
  },
];

const contacts = [
  {
    label: "mejiku.global@gmail.com",
    href: "mailto:mejiku.global@gmail.com",
    icon: "/icons/email.png",
    alt: "Email",
  },
  {
    label: "0858-6643-0270",
    href: "https://wa.me/6285866430270",
    icon: "/icons/whatsapp.png",
    alt: "WhatsApp",
  },
  {
    label: "Jl. Bakungan No.10B, Kab. Sleman, Yogyakarta",
    href: "https://maps.app.goo.gl/GvhRfX7kj83NfyCu6",
    icon: "/icons/location.png",
    alt: "Lokasi",
  },
];

const socialLinks = [
  {
    href: "https://instagram.com/kids.mejiku",
    icon: "/icons/instagram.png",
    alt: "Instagram",
  },
  {
    href: "https://www.threads.net/@kids.mejiku",
    icon: "/icons/Threads.png",
    alt: "Threads",
  },
  {
    href: "https://www.tiktok.com/@kids.mejiku",
    icon: "/icons/Tiktok.png",
    alt: "TikTok",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#009EFF] text-white">
      <Container className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.2fr_1fr] lg:py-12">
        
        {/* LOGO */}
        <div>
          <img src="/favicon.png" alt="Mejiku" className="h-14 w-auto" />

          <p className="mt-4 max-w-xs font-body text-[14px] leading-7 text-white/90">
            Platform belajar kreatif untuk anak melalui cerita, permainan,
            aktivitas edukatif, dan imajinasi yang menyenangkan.
          </p>
        </div>

        {/* MENU */}
        <div>
          <h4 className="font-heading text-[17px] font-bold">
            Tentang
          </h4>

          <ul className="mt-4 grid grid-cols-2 gap-2 font-body text-[14px] text-white/90 sm:block sm:space-y-2">
            {menuItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="transition hover:text-white hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-heading text-[17px] font-bold">
            Kontak Kami
          </h4>

          <ul className="mt-4 space-y-3 font-body text-[14px] text-white/90">
            {contacts.map((item) => (
              <li key={`${item.alt}-${item.label}`}>
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="flex items-center gap-3 transition hover:text-white hover:underline"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
                    <img
                      src={item.icon}
                      alt={item.alt}
                      className="h-4 w-4"
                    />
                  </span>

                  <span className="leading-6">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h4 className="font-heading text-[17px] font-bold">
            Ikuti Kami
          </h4>

          <div className="mt-4 flex flex-wrap gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.alt}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.alt}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white transition hover:scale-105 hover:shadow-md"
              >
                <img
                  src={item.icon}
                  alt={item.alt}
                  className="h-5 w-5"
                />
              </a>
            ))}
          </div>
        </div>
      </Container>

      {/* BOTTOM */}
      <div className="border-t border-white/20 py-4">
        <Container className="flex flex-col items-center gap-3 text-center font-body text-xs text-white/80 md:flex-row md:justify-between">
          
          <p>© 2026 MEJIKU. Hak Cipta Dilindungi.</p>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <a
              href="#"
              className="transition hover:text-white hover:underline"
            >
              Kebijakan Privasi
            </a>

            <a
              href="#"
              className="transition hover:text-white hover:underline"
            >
              Syarat & Ketentuan
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}