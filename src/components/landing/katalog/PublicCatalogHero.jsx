export default function PublicCatalogHero() {
  return (
    <section className="relative h-[245px] overflow-hidden bg-[#FFF8E9] sm:h-[285px] md:h-[320px] lg:h-[350px] xl:h-[370px]">
      {/* Gelombang kuning diturunkan dan dibuat full sampai ujung layar */}
      <div className="absolute bottom-0 left-1/2 z-0 h-[175px] w-screen -translate-x-1/2 sm:h-[205px] md:h-[230px] lg:h-[255px] xl:h-[275px]">
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,95 C220,150 430,148 650,92 C850,38 1015,42 1210,78 C1325,100 1390,102 1440,88 L1440,220 L0,220 Z"
            fill="#FFC83D"
          />
        </svg>
      </div>

      {/* Area content */}
      <div className="relative z-10 mx-auto h-full w-full max-w-[1180px] px-4 sm:px-6 lg:px-6">
        {/* Text kiri, dinaikkan dekat navbar */}
        <div className="absolute left-4 top-10 max-w-[560px] sm:left-6 sm:top-6 md:top-7 lg:left-[-24px] lg:top-8 xl:left-[-70px] xl:top-8 2xl:left-[-90px]">
          <h1 className="font-heading text-[30px] font-black leading-tight text-[#FF6B00] sm:text-[36px] md:text-[42px] lg:text-[46px]">
            Katalog Produk
          </h1>

          <p className="mt-3 font-body text-[12px] font-normal leading-relaxed text-[#1F2937] sm:text-[15px] md:text-[16px] lg:text-[17px]">
            <span className="block whitespace-nowrap">
              Temukan berbagai media edukatif Mejiku untuk
            </span>
            <span className="block whitespace-nowrap">
              mendukung petualangan belajar si kecil.
            </span>
          </p>
        </div>
      </div>

      {/* Image kanan, hidden di mobile */}
      <div className="pointer-events-none absolute inset-0 z-[50] hidden sm:block">
        <div className="relative mx-auto h-full w-full max-w-[1180px]">
          <img
            src="/katalog/katalog-hero.png"
            alt="Katalog Produk Mejiku"
            className="absolute right-4 top-[108px] h-auto w-[68px] object-contain sm:right-8 sm:top-[86px] sm:w-[155px] md:right-10 md:top-[78px] md:w-[215px] lg:right-8 lg:top-[52px] lg:w-[330px] xl:right-12 xl:top-[48px] xl:w-[390px] 2xl:right-16 2xl:w-[410px]"
            style={{
              maxHeight: "410px",
            }}
          />
        </div>
      </div>
    </section>
  );
}