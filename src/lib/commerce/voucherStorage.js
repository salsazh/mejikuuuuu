import { defaultVouchers, VOUCHER_STORAGE_KEY } from "@/data/dashboard/vouchers";

export const STAR_STORAGE_KEY = "mejiku_reward_stars";
export const SELECTED_CHECKOUT_VOUCHER_KEY =
  "mejiku_selected_checkout_voucher";

const isBrowser = () => typeof window !== "undefined";

function readJson(key, fallbackValue) {
  if (!isBrowser()) return fallbackValue;

  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallbackValue;
  } catch (error) {
    console.error(`Gagal membaca ${key}`, error);
    return fallbackValue;
  }
}

function writeJson(key, value) {
  if (!isBrowser()) return value;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Gagal menyimpan ${key}`, error);
  }

  return value;
}

function formatDateFromNow(days = 30) {
  const date = new Date();
  date.setDate(date.getDate() + Number(days || 30));

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function parseDurationToDays(duration) {
  const text = String(duration || "").toLowerCase();
  const number = Number(text.match(/\d+/)?.[0] || 30);

  if (text.includes("bulan")) return number * 30;
  if (text.includes("minggu")) return number * 7;

  return number;
}

function getIconName(voucher) {
  if (voucher.iconName) return voucher.iconName;
  if (voucher.icon) return String(voucher.icon).split("/").pop();

  return "icon-coupon.png";
}

function normalizeStatus(status) {
  const value = String(status || "active").toLowerCase();

  if (["used", "digunakan"].includes(value)) return "used";
  if (["expired", "kadaluarsa", "kedaluwarsa"].includes(value)) {
    return "expired";
  }

  return "active";
}

function inferVoucherRule(voucher = {}) {
  const text = `${voucher.title || ""} ${voucher.code || ""}`.toLowerCase();

  if (text.includes("ongkir") || text.includes("ongkos kirim")) {
    return {
      discountType: "fixed",
      discountValue: 30000,
      maxDiscount: 30000,
      minPurchase: 75000,
    };
  }

  if (text.includes("15%") || text.includes("15")) {
    return {
      discountType: "percent",
      discountValue: 15,
      maxDiscount: 75000,
      minPurchase: 50000,
    };
  }

  if (text.includes("welcome") || text.includes("selamat datang")) {
    return {
      discountType: "fixed",
      discountValue: 25000,
      maxDiscount: 25000,
      minPurchase: 100000,
    };
  }

  return {
    discountType: "fixed",
    discountValue: 10000,
    maxDiscount: 10000,
    minPurchase: 0,
  };
}

export const normalizeVoucher = (voucher = {}) => {
  const rule = inferVoucherRule(voucher);

  return {
    id:
      voucher.id ||
      `voucher-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    rewardId: voucher.rewardId || "",
    title: voucher.title || "Voucher Baru",
    highlight: voucher.highlight || "Voucher",
    description: voucher.description || "Syarat dan ketentuan berlaku.",
    status: normalizeStatus(voucher.status),
    category: voucher.category || "voucher",
    code: voucher.code || "MEJIKU",
    source: voucher.source || "Reward Ditukar",
    validUntil: voucher.validUntil || voucher.expiredDate || formatDateFromNow(30),
    usedDate: voucher.usedDate || "",
    expiredDate: voucher.expiredDate || voucher.validUntil || "",
    savings: Number(voucher.savings || 0),
    endingSoon: Boolean(voucher.endingSoon),
    iconName: getIconName(voucher),
    fallbackIcon: voucher.fallbackIcon || "",
    accentColor: voucher.accentColor || "#FF7900",
    discountType: voucher.discountType || rule.discountType,
    discountValue: Number(voucher.discountValue || rule.discountValue || 0),
    maxDiscount: Number(voucher.maxDiscount || rule.maxDiscount || 0),
    minPurchase: Number(voucher.minPurchase || rule.minPurchase || 0),
  };
};

export function getLocalVouchers() {
  if (!isBrowser()) return defaultVouchers.map(normalizeVoucher);

  try {
    const saved = window.localStorage.getItem(VOUCHER_STORAGE_KEY);

    if (!saved) {
      const initialData = defaultVouchers.map(normalizeVoucher);
      window.localStorage.setItem(
        VOUCHER_STORAGE_KEY,
        JSON.stringify(initialData)
      );
      return initialData;
    }

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return defaultVouchers.map(normalizeVoucher);

    return parsed.map(normalizeVoucher);
  } catch (error) {
    console.error("Gagal membaca voucher dari localStorage", error);
    return defaultVouchers.map(normalizeVoucher);
  }
}

export function saveLocalVouchers(vouchers) {
  if (!isBrowser()) return [];

  const normalized = (vouchers || []).map(normalizeVoucher);
  writeJson(VOUCHER_STORAGE_KEY, normalized);

  return normalized;
}

export async function loadVouchers() {
  const endpoint = process.env.NEXT_PUBLIC_VOUCHER_API_URL;

  if (endpoint) {
    try {
      const response = await fetch(endpoint, { cache: "no-store" });
      const payload = await response.json();
      const items = Array.isArray(payload) ? payload : payload?.data;

      if (Array.isArray(items)) return items.map(normalizeVoucher);
    } catch (error) {
      console.error("Gagal mengambil voucher dari backend", error);
    }
  }

  return getLocalVouchers();
}

export function getProfileStars(user) {
  const possibleValue =
    user?.poin ||
    user?.point ||
    user?.points ||
    user?.bintang ||
    user?.stars ||
    user?.rewardStars;

  const parsed = Number(possibleValue);

  if (Number.isFinite(parsed) && parsed >= 0) return parsed;

  return 500;
}

export function getUserStars(user) {
  const savedStars = readJson(STAR_STORAGE_KEY, null);

  if (savedStars !== null) {
    const parsed = Number(savedStars);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  const initialStars = getProfileStars(user);
  writeJson(STAR_STORAGE_KEY, initialStars);

  return initialStars;
}

export function saveUserStars(stars) {
  const safeStars = Math.max(0, Number(stars || 0));
  return writeJson(STAR_STORAGE_KEY, safeStars);
}

function buildRewardVoucherCode(reward) {
  const title = String(reward?.title || "").toLowerCase();

  if (title.includes("15")) return "MEJIKU15OFF";
  if (title.includes("ongkir") || title.includes("ongkos")) {
    return "ONGKIRGRATIS";
  }

  return `REWARD${reward?.id || Date.now()}`;
}

function buildRewardVoucher(reward) {
  const title = reward?.title || "Voucher Reward";
  const durationDays = parseDurationToDays(reward?.duration);
  const lowerTitle = title.toLowerCase();

  let voucher = {
    id: `reward-${reward?.id || Date.now()}-${Date.now()}`,
    rewardId: String(reward?.id || ""),
    title,
    highlight: "Voucher",
    description: reward?.description || "Voucher dari penukaran bintang.",
    status: "active",
    category: reward?.category || "voucher",
    code: buildRewardVoucherCode(reward),
    source: "Reward Ditukar",
    validUntil: formatDateFromNow(durationDays),
    iconName: "icon-coupon.png",
    accentColor: "#FF7900",
    discountType: "fixed",
    discountValue: 10000,
    maxDiscount: 10000,
    minPurchase: 0,
  };

  if (lowerTitle.includes("15")) {
    voucher = {
      ...voucher,
      title: "Diskon 15% Semua Produk",
      highlight: "15%",
      description: "Min. Rp 50.000, maks. hemat Rp 75.000.",
      code: "MEJIKU15OFF",
      discountType: "percent",
      discountValue: 15,
      maxDiscount: 75000,
      minPurchase: 50000,
    };
  }

  if (lowerTitle.includes("ongkir") || lowerTitle.includes("ongkos")) {
    voucher = {
      ...voucher,
      title: "Gratis Ongkos Kirim",
      highlight: "Gratis Ongkir",
      description: "Min. Rp 75.000, maks. hemat Rp 30.000.",
      code: "ONGKIRGRATIS",
      iconName: "icon-truck.png",
      accentColor: "#20C76C",
      discountType: "fixed",
      discountValue: 30000,
      maxDiscount: 30000,
      minPurchase: 75000,
    };
  }

  return normalizeVoucher(voucher);
}

export function claimReward(reward, user) {
  if (!reward) {
    return {
      success: false,
      message: "Reward tidak ditemukan.",
      stars: getUserStars(user),
    };
  }

  const currentStars = getUserStars(user);
  const neededStars = Number(reward.points || 0);

  if (currentStars < neededStars) {
    return {
      success: false,
      message: `Bintang tidak cukup. Kamu butuh ${neededStars} bintang untuk klaim reward ini.`,
      stars: currentStars,
    };
  }

  const vouchers = getLocalVouchers();
  const activeDuplicate = vouchers.find(
    (item) =>
      String(item.rewardId) === String(reward.id) && item.status === "active"
  );

  if (activeDuplicate) {
    return {
      success: true,
      alreadyClaimed: true,
      message: "Voucher ini sudah ada di Voucher Saya.",
      voucher: activeDuplicate,
      stars: currentStars,
    };
  }

  const newVoucher = buildRewardVoucher(reward);
  const nextStars = currentStars - neededStars;

  saveLocalVouchers([newVoucher, ...vouchers]);
  saveUserStars(nextStars);

  return {
    success: true,
    message: "Reward berhasil diklaim.",
    voucher: newVoucher,
    stars: nextStars,
  };
}

export function getSelectedCheckoutVoucher() {
  return readJson(SELECTED_CHECKOUT_VOUCHER_KEY, null);
}

export function saveSelectedCheckoutVoucher(voucher) {
  if (!voucher) return clearSelectedCheckoutVoucher();

  return writeJson(SELECTED_CHECKOUT_VOUCHER_KEY, normalizeVoucher(voucher));
}

export function clearSelectedCheckoutVoucher() {
  if (!isBrowser()) return null;

  window.localStorage.removeItem(SELECTED_CHECKOUT_VOUCHER_KEY);
  return null;
}

export function calculateVoucherDiscount(voucher, subtotal) {
  if (!voucher) {
    return {
      eligible: false,
      discount: 0,
      message: "Belum ada voucher dipilih.",
    };
  }

  const normalized = normalizeVoucher(voucher);
  const safeSubtotal = Number(subtotal || 0);

  if (normalized.status !== "active") {
    return {
      eligible: false,
      discount: 0,
      message: "Voucher ini sudah tidak aktif.",
    };
  }

  if (safeSubtotal < normalized.minPurchase) {
    return {
      eligible: false,
      discount: 0,
      message: `Minimal belanja Rp ${normalized.minPurchase.toLocaleString(
        "id-ID"
      )} untuk memakai voucher ini.`,
    };
  }

  let discount = 0;

  if (normalized.discountType === "percent") {
    discount = Math.floor((safeSubtotal * normalized.discountValue) / 100);

    if (normalized.maxDiscount > 0) {
      discount = Math.min(discount, normalized.maxDiscount);
    }
  } else {
    discount = normalized.discountValue;
  }

  discount = Math.max(0, Math.min(discount, safeSubtotal));

  return {
    eligible: discount > 0,
    discount,
    message:
      discount > 0
        ? `Voucher berhasil dipakai. Hemat Rp ${discount.toLocaleString(
            "id-ID"
          )}.`
        : "Voucher belum bisa digunakan.",
  };
}

export function markVoucherAsUsed(voucherId) {
  if (!voucherId) return;

  const today = new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const vouchers = getLocalVouchers();
  const nextVouchers = vouchers.map((voucher) => {
    if (String(voucher.id) !== String(voucherId)) return voucher;

    return normalizeVoucher({
      ...voucher,
      status: "used",
      usedDate: today,
      savings: voucher.savings || voucher.maxDiscount || voucher.discountValue,
    });
  });

  saveLocalVouchers(nextVouchers);
}