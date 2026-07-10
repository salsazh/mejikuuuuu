"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useProfile } from "@/app/hook/useProfile";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";

import {
  dashboardProducts,
  PRODUCTS_STORAGE_KEY,
} from "@/data/dashboard/dashboardProducts";

const WHATSAPP_PHONE = "6285866430270";
const GIFT_QUIZ_STORAGE_KEY = "mejiku-gift-quiz-result-v1";

const ageOptions = [
  {
    id: "3-4",
    label: "3 - 4 Tahun",
    shortLabel: "3 – 4 Tahun",
    icon: "🐣",
    iconBg: "#FFFBE8",
    activeBg: "#EAF4FF",
    title: "Awal eksplorasi warna, bentuk, dan cerita sederhana.",
  },
  {
    id: "5-7",
    label: "5 - 7 Tahun",
    shortLabel: "5 – 7 Tahun",
    icon: "🎒",
    iconBg: "#EAF4FF",
    activeBg: "#EAF4FF",
    title: "Masa persiapan sekolah & rasa ingin tahu tinggi.",
  },
  {
    id: "8+",
    label: "8+ Tahun",
    shortLabel: "8+ Tahun",
    icon: "🔭",
    iconBg: "#FFF1E8",
    activeBg: "#EAF4FF",
    title: "Masa pendalaman minat, logika, dan strategi.",
  },
];

const formatOptions = [
  {
    id: "story",
    icon: "📚",
    title: "Membaca & Bercerita",
    desc: "Buku cerita dan ensiklopedia interaktif.",
    result: "Membaca & Bercerita",
  },
  {
    id: "interactive",
    icon: "🎲",
    title: "Bermain Interaktif",
    desc: "Permainan papan yang seru dimainkan bersama.",
    result: "Bermain Interaktif",
  },
  {
    id: "worksheet",
    icon: "✏️",
    title: "Mencoret & Mengisi",
    desc: "Lembar aktivitas untuk melatih motorik dan fokus.",
    result: "Mencoret & Mengisi",
  },
];

const skillOptions = [
  {
    id: "c1",
    code: "C1",
    icon: "🧠",
    title: "Mengenal & Mengingat",
    desc: "Fokus: Pengetahuan umum & literasi dasar.",
    color: "#1D9BF0",
    bg: "#EEF7FF",
  },
  {
    id: "c2",
    code: "C2",
    icon: "💡",
    title: "Memahami Konsep",
    desc: "Fokus: Mengerti sains dasar & nilai agama.",
    color: "#FAB800",
    bg: "#FFF8DD",
  },
  {
    id: "c3",
    code: "C3",
    icon: "✋",
    title: "Praktek Langsung",
    desc: "Fokus: Berhitung, numerasi & motorik halus.",
    color: "#22C55E",
    bg: "#ECFFF4",
  },
  {
    id: "c4",
    code: "C4",
    icon: "🧩",
    title: "Pemecahan Masalah",
    desc: "Fokus: Logika, geometri, & strategi.",
    color: "#FF7900",
    bg: "#FFF2E8",
  },
  {
    id: "c5",
    code: "C5",
    icon: "⚖️",
    title: "Mengambil Keputusan",
    desc: "Fokus: Berpikir kritis & nilai kehidupan.",
    color: "#A855F7",
    bg: "#F7EEFF",
  },
  {
    id: "c6",
    code: "C6",
    icon: "🚀",
    title: "Berkreasi & Berimajinasi",
    desc: "Fokus: Membangun ide baru & kreativitas tanpa batas.",
    color: "#EC4899",
    bg: "#FFF0F7",
  },
];

const formatKeywords = {
  story: [
    "buku",
    "cerita",
    "ensiklopedia",
    "majalah",
    "membaca",
    "bercerita",
    "literasi",
  ],
  interactive: [
    "edugame",
    "game",
    "permainan",
    "board",
    "papan",
    "interaktif",
    "strategi",
  ],
  worksheet: [
    "worksheet",
    "printable",
    "lembar",
    "aktivitas",
    "mencoret",
    "mengisi",
    "latihan",
  ],
};

const skillKeywords = {
  c1: [
    "mengenal",
    "mengingat",
    "pengetahuan",
    "literasi",
    "angka",
    "bilangan",
    "dasar",
  ],
  c2: [
    "memahami",
    "konsep",
    "sains",
    "nilai",
    "agama",
    "ramadhan",
    "ensiklopedia",
    "bangun ruang",
  ],
  c3: [
    "praktek",
    "praktik",
    "langsung",
    "berhitung",
    "numerasi",
    "motorik",
    "count",
    "menghitung",
  ],
  c4: [
    "pemecahan",
    "masalah",
    "logika",
    "geometri",
    "strategi",
    "geometry",
    "pola",
  ],
  c5: [
    "keputusan",
    "memilih",
    "kritis",
    "nilai kehidupan",
    "akibat",
    "pilihan",
  ],
  c6: [
    "kreasi",
    "berkreasi",
    "imajinasi",
    "kreativitas",
    "robot",
    "dinosaurus",
    "luar angkasa",
    "transportasi",
  ],
};

const ageRanges = {
  "3-4": [3, 4],
  "5-7": [5, 7],
  "8+": [8, 99],
};

function getProfileUser(profileResult) {
  return (
    profileResult?.profile ||
    profileResult?.user ||
    profileResult?.data ||
    {}
  );
}

function safeText(value) {
  return String(value || "").toLowerCase();
}

function safeNumber(value, fallback = 0) {
  const number = Number(String(value || "").replace(/[^\d]/g, ""));
  return Number.isFinite(number) ? number : fallback;
}

function isVisibleProduct(product = {}) {
  const status = safeText(product.status);

  return (
    !status.includes("hapus") &&
    !status.includes("deleted") &&
    !status.includes("draft") &&
    !status.includes("arsip") &&
    !status.includes("nonaktif") &&
    !status.includes("tidak aktif")
  );
}

function getProductAgeText(product = {}) {
  if (product.age) return product.age;

  const minAge = product.minAge || product.ageMin;
  const maxAge = product.maxAge || product.ageMax;

  if (minAge && maxAge) return `Usia ${minAge}-${maxAge} Tahun`;
  if (minAge) return `Usia ${minAge}+ Tahun`;

  return "Usia 4-8 Tahun";
}

function getProductAgeRange(product = {}) {
  if (product.minAge || product.maxAge || product.ageMin || product.ageMax) {
    const minAge = product.minAge || product.ageMin || 4;
    const maxAge = product.maxAge || product.ageMax || minAge || 8;

    return [safeNumber(minAge, 4), safeNumber(maxAge, 8)];
  }

  const ageText = getProductAgeText(product);
  const numbers = ageText.match(/\d+/g)?.map(Number) || [];

  if (numbers.length >= 2) return [numbers[0], numbers[1]];
  if (numbers.length === 1) return [numbers[0], 99];

  return [4, 8];
}

function isAgeMatch(product = {}, selectedAge) {
  const target = ageRanges[selectedAge];

  if (!target) return true;

  const [targetMin, targetMax] = target;
  const [productMin, productMax] = getProductAgeRange(product);

  return productMin <= targetMax && productMax >= targetMin;
}

function getProductText(product = {}) {
  const bullets = Array.isArray(product.bullets)
    ? product.bullets.join(" ")
    : "";

  return [
    product.title,
    product.detailName,
    product.description,
    product.detailText,
    product.category,
    product.tags,
    product.age,
    bullets,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function countKeywordMatches(text, keywords = []) {
  return keywords.reduce((total, keyword) => {
    return text.includes(keyword.toLowerCase()) ? total + 1 : total;
  }, 0);
}

function normalizeProduct(product = {}, index = 0) {
  const unitPrice = Number(product.unitPrice || product.harga || 0);
  const image =
    product.image || product.gambar || "/dashboard/products/product-1.png";

  return {
    ...product,
    id: product.id || product.slug || `PRD-${index + 1}`,
    slug: product.slug || `produk-${index + 1}`,
    title: product.title || product.name || product.nama || "Produk Mejiku",
    detailName:
      product.detailName || product.title || product.name || "Produk Mejiku",
    description:
      product.description ||
      product.deskripsi ||
      "Deskripsi produk belum tersedia.",
    detailText:
      product.detailText ||
      product.description ||
      product.deskripsi ||
      "Detail produk belum tersedia.",
    category: product.category || product.kategori || "Edugame",
    tags: product.tags || "",
    age: getProductAgeText(product),
    price:
      product.price ||
      (unitPrice <= 0
        ? "Gratis"
        : `Rp${unitPrice.toLocaleString("id-ID")}`),
    unitPrice,
    originalPrice: Number(product.originalPrice || unitPrice || 0),
    isFree:
      product.isFree === true ||
      unitPrice === 0 ||
      String(product.price || "").toLowerCase() === "gratis",
    stock:
      product.stock === "Unlimited" || product.unlimitedStock
        ? "Unlimited"
        : product.stock ?? 0,
    unlimitedStock:
      product.unlimitedStock === true || product.stock === "Unlimited",
    sold: Number(product.sold || 0),
    image,
    images:
      Array.isArray(product.images) && product.images.length > 0
        ? product.images
        : [image],
    downloadUrl: product.downloadUrl || "",
    status: product.status || "Tersedia",
    bullets: Array.isArray(product.bullets) ? product.bullets : [],
  };
}

function readProductsFromStorage() {
  if (typeof window === "undefined") {
    return dashboardProducts.map(normalizeProduct);
  }

  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);

    if (!saved) {
      const initialProducts = dashboardProducts.map(normalizeProduct);

      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(initialProducts));

      return initialProducts;
    }

    const parsed = JSON.parse(saved);

    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map(normalizeProduct);
    }

    return dashboardProducts.map(normalizeProduct);
  } catch {
    localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    return dashboardProducts.map(normalizeProduct);
  }
}

function scoreProduct(product, answers) {
  const text = getProductText(product);
  let score = 0;

  if (isAgeMatch(product, answers.ageId)) {
    score += 45;
  }

  const formatScore = countKeywordMatches(
    text,
    formatKeywords[answers.formatId] || []
  );

  score += formatScore * 18;

  const skillScore = countKeywordMatches(
    text,
    skillKeywords[answers.skillId] || []
  );

  score += skillScore * 16;

  const tags = safeText(product.tags);

  if (tags.includes(answers.ageId)) score += 15;
  if (tags.includes(answers.formatId)) score += 15;
  if (tags.includes(answers.skillId)) score += 15;

  if (Number(product.sold || 0) > 0) score += 3;

  return score;
}

function recommendGiftProducts(products = [], answers = {}, limit = 3) {
  const visibleProducts = products.filter(isVisibleProduct);

  const scoredProducts = visibleProducts
    .map((product) => ({
      ...product,
      recommendationScore: scoreProduct(product, answers),
    }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore);

  const matchedProducts = scoredProducts.filter(
    (product) => product.recommendationScore > 0
  );

  const finalProducts =
    matchedProducts.length > 0 ? matchedProducts : scoredProducts;

  return finalProducts.slice(0, limit);
}

function formatProductPrice(product = {}) {
  const unitPrice = Number(product.unitPrice || 0);
  const priceText = String(product.price || "").toLowerCase();

  if (product.isFree === true || unitPrice === 0 || priceText === "gratis") {
    return "Gratis";
  }

  if (product.price) return product.price;

  return `Rp${unitPrice.toLocaleString("id-ID")}`;
}

function getProductStockText(product = {}) {
  if (product.stock === "Unlimited" || product.unlimitedStock) return "Digital";

  return product.stock || 0;
}

function whatsappHref(product) {
  const productName = product?.detailName || product?.title || "Produk Mejiku";
  const productPrice = formatProductPrice(product);

  const text = `Halo Mejiku, saya mau membeli produk:

Nama Produk: ${productName}
Harga: ${productPrice}

Saya menemukan produk ini dari fitur Cari Kado.`;

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}

export default function CariKadoPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedAge, setSelectedAge] = useState(null);
  const [selectedFormat, setSelectedFormat] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [products, setProducts] = useState(dashboardProducts.map(normalizeProduct));

  const profileResult = useProfile();
  const user = getProfileUser(profileResult);

  useEffect(() => {
    function loadProducts() {
      setProducts(readProductsFromStorage());
    }

    loadProducts();

    window.addEventListener("storage", loadProducts);
    window.addEventListener("mejiku-products-updated", loadProducts);
    window.addEventListener("mejiku-admin-products-updated", loadProducts);

    return () => {
      window.removeEventListener("storage", loadProducts);
      window.removeEventListener("mejiku-products-updated", loadProducts);
      window.removeEventListener("mejiku-admin-products-updated", loadProducts);
    };
  }, []);

  const selectedAgeData = useMemo(
    () => ageOptions.find((item) => item.id === selectedAge),
    [selectedAge]
  );

  const selectedFormatData = useMemo(
    () => formatOptions.find((item) => item.id === selectedFormat),
    [selectedFormat]
  );

  const selectedSkillData = useMemo(
    () => skillOptions.find((item) => item.id === selectedSkill),
    [selectedSkill]
  );

  const recommendedProducts = useMemo(() => {
    return recommendGiftProducts(
      products,
      {
        ageId: selectedAge,
        formatId: selectedFormat,
        skillId: selectedSkill,
      },
      3
    );
  }, [products, selectedAge, selectedFormat, selectedSkill]);

  const progress = showResult ? 100 : Math.min(step * 33, 99);

  const canContinue =
    (step === 1 && selectedAge) ||
    (step === 2 && selectedFormat) ||
    (step === 3 && selectedSkill);

  function handleNext() {
    if (step === 1 && !selectedAge) return;
    if (step === 2 && !selectedFormat) return;

    if (step < 3) {
      setStep((prev) => prev + 1);
    }
  }

  function handleBack() {
    if (showResult) {
      setShowResult(false);
      setStep(3);
      return;
    }

    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  }

  function handleSubmitResult() {
    if (!selectedSkill) return;

    if (typeof window !== "undefined") {
      localStorage.setItem(
        GIFT_QUIZ_STORAGE_KEY,
        JSON.stringify({
          ageId: selectedAge,
          formatId: selectedFormat,
          skillId: selectedSkill,
          savedAt: new Date().toISOString(),
        })
      );

      window.dispatchEvent(new Event("mejiku-gift-quiz-updated"));
    }

    setShowResult(true);
  }

  function resetQuiz() {
    setStep(1);
    setSelectedAge(null);
    setSelectedFormat(null);
    setSelectedSkill(null);
    setShowResult(false);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FFFCF7]">
      <DashboardSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={user}
      />

      <DashboardTopbar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={user}
      />

      <main
        className="
          min-h-screen w-full overflow-x-hidden
          pt-[58px] sm:pt-[62px]
          lg:pl-[270px] lg:pt-[64px]
        "
      >
        <div
          className="
            w-full max-w-[1180px]
            px-3 pb-10 pt-3
            sm:px-5 sm:pt-4
            lg:mx-0 lg:px-8 lg:pt-5
          "
        >
          <section className="mb-4 border-b border-[#E9EEF5] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="text-[24px] leading-none sm:text-[32px]">
                🎁
              </span>

              <div>
                <p className="text-[11px] font-black text-[#7B8AA5] sm:text-[12px]">
                  Cari Kado
                </p>

                <h1 className="text-[23px] font-black leading-tight text-[#111827] sm:text-[32px]">
                  Cari Kado Terbaik
                </h1>
              </div>
            </div>

            <p className="mt-2 max-w-[620px] text-[12px] font-semibold leading-relaxed text-[#9AA4B5] sm:text-[14px]">
              Jawab 3 pertanyaan singkat untuk menemukan rekomendasi produk
              Mejiku yang paling cocok untuk si kecil.
            </p>
          </section>

          {showResult ? (
            <ResultView
              selectedAgeData={selectedAgeData}
              selectedFormatData={selectedFormatData}
              selectedSkillData={selectedSkillData}
              products={recommendedProducts}
              onReset={resetQuiz}
            />
          ) : (
            <QuizView
              step={step}
              progress={progress}
              selectedAge={selectedAge}
              selectedFormat={selectedFormat}
              selectedSkill={selectedSkill}
              selectedAgeData={selectedAgeData}
              setSelectedAge={setSelectedAge}
              setSelectedFormat={setSelectedFormat}
              setSelectedSkill={setSelectedSkill}
              onBack={handleBack}
              onNext={handleNext}
              onSubmit={handleSubmitResult}
              canContinue={canContinue}
            />
          )}
        </div>
      </main>
    </div>
  );
}

function QuizView({
  step,
  progress,
  selectedAge,
  selectedFormat,
  selectedSkill,
  selectedAgeData,
  setSelectedAge,
  setSelectedFormat,
  setSelectedSkill,
  onBack,
  onNext,
  onSubmit,
  canContinue,
}) {
  return (
    <section className="rounded-[24px] bg-white px-4 py-5 shadow-[0_15px_40px_rgba(15,23,42,0.06)] sm:rounded-[26px] sm:px-6 sm:py-7 lg:px-8">
      <StepProgress step={step} progress={progress} />

      {step === 1 ? (
        <StepOne selectedAge={selectedAge} setSelectedAge={setSelectedAge} />
      ) : null}

      {step === 2 ? (
        <StepTwo
          selectedAgeData={selectedAgeData}
          selectedFormat={selectedFormat}
          setSelectedFormat={setSelectedFormat}
        />
      ) : null}

      {step === 3 ? (
        <StepThree
          selectedSkill={selectedSkill}
          setSelectedSkill={setSelectedSkill}
        />
      ) : null}

      <div className="mt-7 flex items-center justify-between gap-3 sm:mt-9">
        <button
          type="button"
          onClick={onBack}
          disabled={step === 1}
          className="
            flex h-10 items-center justify-center rounded-full border-2
            border-[#D7DDE8] bg-white px-4 text-[12px] font-black
            text-[#64748B] transition active:scale-[0.98]
            disabled:cursor-not-allowed disabled:opacity-40
            sm:h-12 sm:px-7 sm:text-[15px]
          "
        >
          ← Kembali
        </button>

        {step < 3 ? (
          <button
            type="button"
            onClick={onNext}
            disabled={!canContinue}
            className="
              flex h-10 items-center justify-center rounded-full
              bg-[#FF7900] px-6 text-[13px] font-black text-white
              shadow-[0_12px_25px_rgba(255,121,0,0.24)]
              transition active:scale-[0.98] disabled:cursor-not-allowed
              disabled:opacity-45
              sm:h-12 sm:px-9 sm:text-[16px]
            "
          >
            Lanjut ›
          </button>
        ) : (
          <button
            type="button"
            onClick={onSubmit}
            disabled={!canContinue}
            className="
              flex h-10 items-center justify-center rounded-full
              bg-[#FFC72C] px-5 text-[12px] font-black text-[#111827]
              shadow-[0_12px_30px_rgba(255,199,44,0.35)]
              transition active:scale-[0.98] disabled:cursor-not-allowed
              disabled:opacity-45
              sm:h-12 sm:px-9 sm:text-[16px]
            "
          >
            🔍 Cari Kado Terbaik!
          </button>
        )}
      </div>
    </section>
  );
}

function StepProgress({ step, progress }) {
  return (
    <div className="mb-7 sm:mb-9">
      <div className="flex items-center gap-3">
        {[1, 2, 3].map((item) => {
          const done = item < step;
          const active = item === step;

          return (
            <div key={item} className="flex items-center gap-3">
              <div
                className={`
                  flex h-8 w-8 items-center justify-center rounded-full
                  text-[12px] font-black
                  sm:h-11 sm:w-11 sm:text-[15px]
                  ${
                    done
                      ? "bg-[#22C55E] text-white"
                      : active
                      ? "bg-[#1D9BF0] text-white shadow-[0_0_30px_rgba(29,155,240,0.35)]"
                      : "bg-[#D8DEE8] text-[#64748B]"
                  }
                `}
              >
                {done ? "✓" : item}
              </div>

              {item < 3 ? (
                <span
                  className={`hidden h-[3px] w-9 rounded-full sm:block ${
                    item < step ? "bg-[#22C55E]" : "bg-[#D8DEE8]"
                  }`}
                />
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#E5EAF1] sm:h-3">
          <div
            className="h-full rounded-full bg-[#1D9BF0] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="shrink-0 text-[11px] font-black text-[#64748B] sm:text-[14px]">
          Step {step} / 3 • {progress}%
        </span>
      </div>
    </div>
  );
}

function StepOne({ selectedAge, setSelectedAge }) {
  return (
    <>
      <div className="text-center">
        <span className="inline-flex rounded-full bg-[#FFF4E8] px-4 py-2 text-[11px] font-black text-[#FF7900] sm:px-5 sm:text-[14px]">
          👋 Mulai dari usia si kecil
        </span>

        <h2 className="mt-5 text-[21px] font-black leading-tight text-[#111827] sm:text-[32px]">
          Siapa jagoan kecil yang akan menerima kado ini?
        </h2>

        <p className="mt-2 text-[13px] font-semibold text-[#64748B] sm:text-[17px]">
          Pilih kelompok usia anak.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {ageOptions.map((item) => {
          const active = selectedAge === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedAge(item.id)}
              className={`
                min-h-[165px] rounded-[24px] border-2 p-5 text-center
                shadow-sm transition active:scale-[0.99]
                sm:min-h-[210px] sm:rounded-[26px] sm:p-6
                ${
                  active
                    ? "border-[#1D9BF0] bg-[#EAF4FF]"
                    : "border-[#D7DDE8] bg-white hover:border-[#94D4FF]"
                }
              `}
            >
              <div
                className="
                  mx-auto flex h-16 w-16 items-center justify-center
                  rounded-[20px] text-[34px]
                  sm:h-20 sm:w-20 sm:rounded-[24px] sm:text-[42px]
                "
                style={{
                  backgroundColor: active ? item.activeBg : item.iconBg,
                }}
              >
                {item.icon}
              </div>

              <h3 className="mt-4 text-[18px] font-black text-[#111827] sm:mt-5 sm:text-[22px]">
                {item.label}
              </h3>

              <p className="mx-auto mt-2 line-clamp-2 max-w-[240px] text-[12px] font-semibold leading-relaxed text-[#1D9BF0] sm:mt-3 sm:text-[14px]">
                {item.title}
              </p>

              {active ? (
                <p className="mt-3 text-[13px] font-black text-[#1D9BF0] sm:mt-4 sm:text-[14px]">
                  ✓ Dipilih
                </p>
              ) : null}
            </button>
          );
        })}
      </div>
    </>
  );
}

function StepTwo({ selectedAgeData, selectedFormat, setSelectedFormat }) {
  return (
    <>
      <div className="text-center">
        <span className="inline-flex rounded-full bg-[#FFF4E8] px-4 py-2 text-[11px] font-black text-[#FF7900] sm:px-5 sm:text-[14px]">
          🎒 Usia dipilih: {selectedAgeData?.shortLabel || "-"}
        </span>

        <h2 className="mt-5 text-[21px] font-black leading-tight text-[#111827] sm:text-[32px]">
          Bentuk aktivitas seperti apa yang paling disukainya?
        </h2>

        <p className="mt-2 text-[13px] font-semibold text-[#64748B] sm:text-[17px]">
          Pilih salah satu format media edukasi.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {formatOptions.map((item) => {
          const active = selectedFormat === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedFormat(item.id)}
              className={`
                min-h-[220px] rounded-[24px] border-2 p-5
                text-center shadow-sm transition active:scale-[0.99]
                sm:min-h-[280px] sm:rounded-[26px] sm:p-6
                ${
                  active
                    ? "border-[#FF7900] bg-[#FFF4E8]"
                    : "border-[#D7DDE8] bg-white hover:border-[#FFB26B]"
                }
              `}
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#EAF8FF] text-[34px] sm:h-20 sm:w-20 sm:rounded-[24px] sm:text-[42px]">
                {item.icon}
              </div>

              <h3 className="mt-6 text-[19px] font-black text-[#111827] sm:mt-7 sm:text-[22px]">
                {item.title}
              </h3>

              <p className="mx-auto mt-3 max-w-[250px] text-[13px] font-semibold leading-relaxed text-[#64748B] sm:mt-4 sm:text-[15px]">
                {item.desc}
              </p>

              {active ? (
                <p className="mt-4 text-[14px] font-black text-[#FF7900] sm:mt-5 sm:text-[15px]">
                  ✓ Dipilih
                </p>
              ) : null}
            </button>
          );
        })}
      </div>
    </>
  );
}

function StepThree({ selectedSkill, setSelectedSkill }) {
  return (
    <>
      <div className="text-center">
        <span className="inline-flex rounded-full bg-[#FFF4E8] px-4 py-2 text-[11px] font-black text-[#FF7900] sm:px-5 sm:text-[14px]">
          🧠 Hampir selesai! Satu pertanyaan lagi
        </span>

        <h2 className="mt-5 text-[21px] font-black leading-tight text-[#111827] sm:text-[32px]">
          Kemampuan utama apa yang ingin Ayah/Bunda asah?
        </h2>

        <p className="mt-2 text-[13px] font-semibold text-[#64748B] sm:text-[17px]">
          Dikembangkan berdasarkan standar edukasi kognitif.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {skillOptions.map((item) => {
          const active = selectedSkill === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedSkill(item.id)}
              className={`
                relative flex min-h-[104px] items-center gap-4 rounded-[22px]
                border-2 p-4 text-left shadow-sm transition active:scale-[0.99]
                sm:min-h-[130px] sm:rounded-[24px] sm:p-6
                ${
                  active
                    ? "border-[#22C55E] bg-[#ECFFF4]"
                    : "border-[#D7DDE8] bg-white hover:border-[#A7F3D0]"
                }
              `}
            >
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-[28px] sm:h-16 sm:w-16 sm:text-[32px]"
                style={{ background: item.bg }}
              >
                {item.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-black text-white sm:px-3 sm:text-[13px]"
                    style={{ background: item.color }}
                  >
                    {item.code}
                  </span>

                  <h3 className="line-clamp-1 text-[15px] font-black text-[#111827] sm:text-[20px]">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-2 text-[12px] font-semibold leading-relaxed text-[#64748B] sm:text-[15px]">
                  {item.desc}
                </p>
              </div>

              {active ? (
                <span className="absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full bg-[#22C55E] text-[11px] font-black text-white sm:right-5 sm:top-5 sm:h-6 sm:w-6 sm:text-[13px]">
                  ✓
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </>
  );
}

function ResultView({
  selectedAgeData,
  selectedFormatData,
  selectedSkillData,
  products,
  onReset,
}) {
  return (
    <section>
      <div className="relative overflow-hidden rounded-[26px] bg-[#1D9BF0] px-5 py-8 text-center text-white shadow-[0_15px_35px_rgba(29,155,240,0.20)] sm:rounded-[28px] sm:px-8 sm:py-10">
        <div className="absolute -left-12 bottom-[-70px] h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -right-12 top-[-70px] h-44 w-44 rounded-full bg-white/10" />

        <div className="relative">
          <p className="text-[30px] sm:text-[32px]">🎉</p>

          <h2 className="mt-3 text-[23px] font-black leading-tight sm:text-[34px]">
            Ketemu! Ini Rekomendasi Terbaik Untuknya
          </h2>

          <p className="mx-auto mt-3 max-w-[820px] text-[13px] font-semibold leading-relaxed text-white/90 sm:text-[18px]">
            Berdasarkan analisis usia{" "}
            <span className="font-black">{selectedAgeData?.shortLabel}</span>{" "}
            dan fokus kemampuan{" "}
            <span className="font-black">{selectedSkillData?.title}</span>.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <ResultPill icon="👶" text={selectedAgeData?.shortLabel} />
            <ResultPill icon="🎯" text={selectedFormatData?.result} />
            <ResultPill icon="🧠" text={selectedSkillData?.title} />
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 border-b border-[#D7DDE8] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-[18px] font-black text-[#111827] sm:text-[22px]">
          {products.length} produk ditemukan untuk si kecil
        </h3>

        <button
          type="button"
          onClick={onReset}
          className="w-fit rounded-full px-4 py-2 text-[13px] font-black text-[#009EFF] transition hover:bg-[#EAF8FF]"
        >
          ↻ Mulai Kuis Ulang
        </button>
      </div>

      {products.length === 0 ? (
        <div className="mt-5 rounded-[22px] border border-[#E5EAF1] bg-white p-8 text-center shadow-sm">
          <p className="text-[16px] font-black text-[#173B75]">
            Belum ada produk yang cocok
          </p>

          <p className="mt-2 text-[13px] font-semibold text-[#64748B]">
            Coba ubah jawaban kuis atau tambahkan produk baru dari dashboard
            admin.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <ProductResultCard
              key={product.id || product.slug}
              product={product}
              index={index}
            />
          ))}
        </div>
      )}

      <div className="mt-8 text-center">
        <p className="text-[15px] font-semibold text-[#64748B] sm:text-[18px]">
          Belum sesuai ekspektasi? Coba ubah preferensi kamu!
        </p>

        <button
          type="button"
          onClick={onReset}
          className="mt-4 rounded-full border-2 border-[#009EFF] px-7 py-3 text-[14px] font-black text-[#009EFF] transition hover:bg-[#EAF8FF]"
        >
          ↻ Mulai Kuis Ulang
        </button>
      </div>
    </section>
  );
}

function ResultPill({ icon, text }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-[13px] font-black text-white backdrop-blur sm:text-[15px]">
      <span>{icon}</span>
      <span>{text}</span>
    </span>
  );
}

function ProductResultCard({ product, index }) {
  const styles = [
    { bg: "#FFF8DD", border: "#FAB800" },
    { bg: "#FFF0E8", border: "#FF7900" },
    { bg: "#EAF8FF", border: "#009EFF" },
  ];

  const style = styles[index % styles.length];
  const detailHref = `/dashboard/katalog/${product.slug}`;
  const priceText = formatProductPrice(product);
  const ageText = getProductAgeText(product).replace("Usia ", "");
  const stockText = getProductStockText(product);

  return (
    <article
      className="flex min-w-0 flex-col rounded-[24px] border-2 p-4 shadow-sm"
      style={{
        background: style.bg,
        borderColor: style.border,
      }}
    >
      <div className="rounded-[20px] bg-white p-4">
        <img
          src={product.image || "/dashboard/products/product-1.png"}
          alt={product.title}
          className="h-[210px] w-full object-contain sm:h-[240px]"
          onError={(event) => {
            event.currentTarget.src = "/dashboard/products/product-1.png";
          }}
        />
      </div>

      <h3 className="mt-4 min-h-[48px] text-[17px] font-black leading-tight text-[#111827]">
        {product.title}
      </h3>

      <p className="mt-2 text-[13px] font-medium text-[#111827]">
        {Number(product.sold || 0).toLocaleString("id-ID")} terjual
      </p>

      <p className="mt-3 text-[20px] font-black text-[#009EFF]">
        {priceText}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-1 text-[13px] font-semibold text-[#64748B]">
        <span>Stok: {stockText}</span>

        <span>
          Usia: <b className="text-[#173B75]">{ageText}</b>
        </span>
      </div>

      {!product.isFree ? (
        <a
          href={whatsappHref(product)}
          target="_blank"
          rel="noreferrer"
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#22C55E] text-[15px] font-black text-white transition hover:bg-[#16A34A] active:scale-[0.98]"
        >
          💬 Beli via WhatsApp
        </a>
      ) : (
        <Link
          href={detailHref}
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#22C55E] text-[15px] font-black text-white transition hover:bg-[#16A34A] active:scale-[0.98]"
        >
          ⬇️ Unduh Gratis
        </Link>
      )}

      <Link
        href={detailHref}
        className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full border-2 border-[#009EFF] bg-white text-[14px] font-black text-[#009EFF] transition hover:bg-[#EAF8FF] active:scale-[0.98]"
      >
        › Lihat Detail Produk
      </Link>
    </article>
  );
}