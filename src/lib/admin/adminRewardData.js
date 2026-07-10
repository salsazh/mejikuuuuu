import { readAdminData, writeAdminData } from "@/lib/admin/adminData";

export const ADMIN_REWARD_STORAGE_KEY = "mejiku-admin-rewards-v1";

export const defaultAdminRewards = [
  {
    id: "reward-1",
    name: "Voucher Diskon 15%",
    description: "Potongan 15% untuk semua produk Mejiku.",
    type: "Voucher",
    quantityUnit: "1 voucher per penukaran",
    terms: "Berlaku untuk semua produk Mejiku.",
    cost: 200,
    exchanged: 245,
    stock: 150,
    unlimitedStock: false,
    minLevel: "Tunas",
    expiryDate: "31 Desember 2026",
    noExpiry: false,
    status: "Aktif",
    themeColor: "#1EA0FF",
    themeBg: "#EEF7FF",
    imageData: "",
    imageKind: "discount",
  },
  {
    id: "reward-2",
    name: "Gratis Ongkos Kirim",
    description: "Voucher gratis ongkos kirim untuk semua pembelian.",
    type: "Voucher",
    quantityUnit: "1 voucher per penukaran",
    terms: "Berlaku untuk pengiriman reguler.",
    cost: 400,
    exchanged: 180,
    stock: 80,
    unlimitedStock: false,
    minLevel: "Bintang Cilik",
    expiryDate: "31 Desember 2026",
    noExpiry: false,
    status: "Aktif",
    themeColor: "#FF6B00",
    themeBg: "#FFF7EF",
    imageData: "",
    imageKind: "shipping",
  },
  {
    id: "reward-3",
    name: "Merchandise Eksklusif",
    description: "Merchandise resmi Mejiku untuk member aktif.",
    type: "Fisik",
    quantityUnit: "1 produk per penukaran",
    terms: "Stok terbatas sesuai ketersediaan produk.",
    cost: 3000,
    exchanged: 78,
    stock: 0,
    unlimitedStock: true,
    minLevel: "Penjelajah",
    expiryDate: "",
    noExpiry: true,
    status: "Aktif",
    themeColor: "#FFC328",
    themeBg: "#FFFBEB",
    imageData: "",
    imageKind: "merch",
  },
  {
    id: "reward-4",
    name: "File Print & Play",
    description: "File digital aktivitas belajar Mejiku.",
    type: "Digital",
    quantityUnit: "1 set file digital",
    terms: "File dapat diunduh setelah penukaran berhasil.",
    cost: 150,
    exchanged: 34,
    stock: 0,
    unlimitedStock: true,
    minLevel: "Tunas",
    expiryDate: "",
    noExpiry: true,
    status: "Aktif",
    themeColor: "#10B981",
    themeBg: "#ECFDF5",
    imageData: "",
    imageKind: "digital",
  },
  {
    id: "reward-5",
    name: "Voucher Bonus Bintang",
    description: "Voucher bonus bintang untuk aktivitas tertentu.",
    type: "Voucher",
    quantityUnit: "1 voucher per akun",
    terms: "Hanya berlaku untuk akun aktif.",
    cost: 500,
    exchanged: 22,
    stock: 45,
    unlimitedStock: false,
    minLevel: "Penjelajah Sejati",
    expiryDate: "30 November 2026",
    noExpiry: false,
    status: "Aktif",
    themeColor: "#8B5CF6",
    themeBg: "#F5F3FF",
    imageData: "",
    imageKind: "bonus",
  },
  {
    id: "reward-6",
    name: "Stiker Mejiku",
    description: "Stiker eksklusif untuk koleksi member.",
    type: "Fisik",
    quantityUnit: "1 paket stiker",
    terms: "Dikirim mengikuti jadwal operasional.",
    cost: 700,
    exchanged: 0,
    stock: 20,
    unlimitedStock: false,
    minLevel: "Bintang Cilik",
    expiryDate: "31 Oktober 2026",
    noExpiry: false,
    status: "Nonaktif",
    themeColor: "#EC4899",
    themeBg: "#FDF2F8",
    imageData: "",
    imageKind: "merch",
  },
];

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

function syncRewardStatsToDashboard(rewards) {
  if (typeof window === "undefined") return;

  try {
    const dashboardData = readAdminData();
    const exchangedTotal = rewards.reduce(
      (sum, item) => sum + Number(item.exchanged || 0),
      0
    );

    const updated = {
      ...dashboardData,
      overview: {
        ...dashboardData.overview,
        redeemedRewards: exchangedTotal,
      },
    };

    writeAdminData(updated);
    window.dispatchEvent(new Event("mejiku-admin-dashboard-updated"));
  } catch {
    // dashboard sync tidak wajib untuk tampilan reward
  }
}

export function readAdminRewards() {
  if (typeof window === "undefined") {
    return cloneData(defaultAdminRewards);
  }

  try {
    const saved = localStorage.getItem(ADMIN_REWARD_STORAGE_KEY);

    if (!saved) {
      const freshData = cloneData(defaultAdminRewards);
      localStorage.setItem(ADMIN_REWARD_STORAGE_KEY, JSON.stringify(freshData));
      syncRewardStatsToDashboard(freshData);
      return freshData;
    }

    return JSON.parse(saved);
  } catch {
    return cloneData(defaultAdminRewards);
  }
}

export function writeAdminRewards(rewards) {
  if (typeof window === "undefined") return rewards;

  localStorage.setItem(ADMIN_REWARD_STORAGE_KEY, JSON.stringify(rewards));
  syncRewardStatsToDashboard(rewards);
  window.dispatchEvent(new Event("mejiku-admin-rewards-updated"));

  return rewards;
}

export function addAdminReward(payload = {}) {
  const rewards = readAdminRewards();

  const newReward = {
    id: `reward-${Date.now()}`,
    name: payload.name || "Reward Baru",
    description: payload.description || "Deskripsi reward baru.",
    type: payload.type || "Voucher",
    quantityUnit: payload.quantityUnit || "1 voucher per penukaran",
    terms: payload.terms || "",
    cost: Number(payload.cost || 0),
    exchanged: Number(payload.exchanged || 0),
    stock: Number(payload.stock || 0),
    unlimitedStock: Boolean(payload.unlimitedStock),
    minLevel: payload.minLevel || "Tunas",
    expiryDate: payload.expiryDate || "",
    noExpiry: Boolean(payload.noExpiry),
    status: payload.status || "Aktif",
    themeColor: payload.themeColor || "#1EA0FF",
    themeBg: payload.themeBg || "#EEF7FF",
    imageData: payload.imageData || "",
    imageKind: payload.imageKind || "discount",
  };

  return writeAdminRewards([newReward, ...rewards]);
}

export function updateAdminReward(rewardId, payload = {}) {
  const rewards = readAdminRewards();

  const updated = rewards.map((reward) => {
    if (reward.id !== rewardId) return reward;

    return {
      ...reward,
      ...payload,
      cost: Number(payload.cost || 0),
      exchanged: Number(payload.exchanged || reward.exchanged || 0),
      stock: Number(payload.stock || 0),
      unlimitedStock: Boolean(payload.unlimitedStock),
      noExpiry: Boolean(payload.noExpiry),
    };
  });

  return writeAdminRewards(updated);
}

export function deleteAdminReward(rewardId) {
  const rewards = readAdminRewards();
  return writeAdminRewards(rewards.filter((reward) => reward.id !== rewardId));
}

export function getRewardStats(rewards = []) {
  return {
    totalReward: rewards.length,
    totalExchanged: rewards.reduce(
      (sum, item) => sum + Number(item.exchanged || 0),
      0
    ),
    activeReward: rewards.filter((item) => item.status === "Aktif").length,
    lowStock: rewards.filter(
      (item) =>
        item.status === "Aktif" &&
        !item.unlimitedStock &&
        Number(item.stock || 0) <= 100
    ).length,
  };
}

export function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(Number(value || 0));
}