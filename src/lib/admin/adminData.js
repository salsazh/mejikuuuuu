export const ADMIN_STORAGE_KEY = "mejiku-admin-dashboard-v2";

export const defaultAdminData = {
  overview: {
    totalMembers: 2483,
    totalMemberGrowth: 35,

    activeMembers: 2063,
    activeRate: 83,

    activeStars: 1240560,
    activeStarsGrowth: 2400,

    redeemedRewards: 548,
    redeemedRewardsGrowth: 12,

    activeProducts: 126,
    activeProductsGrowth: 5,
  },

  membershipDistribution: [
    {
      id: "tunas",
      name: "Tunas",
      count: 420,
      color: "#1EA0FF",
    },
    {
      id: "bintang-cilik",
      name: "Bintang Cilik",
      count: 610,
      color: "#FFC328",
    },
    {
      id: "penjelajah",
      name: "Penjelajah",
      count: 740,
      color: "#FF6B00",
    },
    {
      id: "penjelajah-sejati",
      name: "Penjelajah Sejati",
      count: 500,
      color: "#22C55E",
    },
    {
      id: "penjelajah-ajaib",
      name: "Penjelajah Ajaib",
      count: 213,
      color: "#A855F7",
    },
  ],

  memberGrowth: [
    { month: "Jan", value: 1800 },
    { month: "Feb", value: 1950 },
    { month: "Mar", value: 2080 },
    { month: "Apr", value: 2230 },
    { month: "Mei", value: 2410 },
    { month: "Jun", value: 2600 },
  ],

  redeemGrowth: [
    { month: "Jan", value: 60 },
    { month: "Feb", value: 74 },
    { month: "Mar", value: 88 },
    { month: "Apr", value: 103 },
    { month: "Mei", value: 123 },
    { month: "Jun", value: 108 },
  ],

  products: [
    {
      id: "p-1",
      name: "Geometry Treasure",
      sales: 340,
      status: "active",
    },
    {
      id: "p-2",
      name: "Mystery Number",
      sales: 305,
      status: "active",
    },
    {
      id: "p-3",
      name: "Animal Adventure",
      sales: 225,
      status: "active",
    },
    {
      id: "p-4",
      name: "Word Builder",
      sales: 170,
      status: "active",
    },
    {
      id: "p-5",
      name: "Color Quest",
      sales: 120,
      status: "active",
    },
  ],

  starTransactions: [
    {
      id: "trx-1",
      memberName: "Bunda Sari",
      source: "Online Purchase",
      stars: 400,
      bonus: 80,
      date: "10 Juni 2026",
      status: "Berhasil",
    },
    {
      id: "trx-2",
      memberName: "Ahmad Fauzan",
      source: "Bonus Registrasi",
      stars: 100,
      bonus: 0,
      date: "09 Juni 2026",
      status: "Berhasil",
    },
    {
      id: "trx-3",
      memberName: "Rina Kartika",
      source: "Redeem Reward",
      stars: -500,
      bonus: 0,
      date: "08 Juni 2026",
      status: "Selesai",
    },
    {
      id: "trx-4",
      memberName: "Nabila Putri",
      source: "Online Purchase",
      stars: 1200,
      bonus: 240,
      date: "07 Juni 2026",
      status: "Berhasil",
    },
  ],
};

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

export function readAdminData() {
  if (typeof window === "undefined") {
    return cloneData(defaultAdminData);
  }

  try {
    const saved = localStorage.getItem(ADMIN_STORAGE_KEY);

    if (!saved) {
      const freshData = cloneData(defaultAdminData);
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(freshData));
      return freshData;
    }

    return JSON.parse(saved);
  } catch {
    return cloneData(defaultAdminData);
  }
}

export function writeAdminData(data) {
  if (typeof window === "undefined") return data;

  localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(data));
  return data;
}

export function resetAdminData() {
  const freshData = cloneData(defaultAdminData);
  return writeAdminData(freshData);
}

export function addAdminRecord(collection, payload = {}) {
  const data = readAdminData();
  const id = `${collection}-${Date.now()}`;

  if (collection === "products") {
    data.products.unshift({
      id,
      name: payload.name || "Produk Baru",
      sales: Number(payload.sales || 0),
      status: "active",
    });

    data.overview.activeProducts += 1;
    data.overview.activeProductsGrowth += 1;
  }

  if (collection === "members") {
    const level = data.membershipDistribution.find(
      (item) => item.id === "tunas"
    );

    if (level) {
      level.count += 1;
    }

    data.overview.totalMembers += 1;
    data.overview.activeMembers += 1;
    data.overview.totalMemberGrowth += 1;
  }

  if (collection === "rewards") {
    data.overview.redeemedRewards += 1;
    data.overview.redeemedRewardsGrowth += 1;
  }

  if (collection === "transactions") {
    const stars = Number(payload.stars || 100);
    const bonus = Number(payload.bonus || 0);

    data.starTransactions.unshift({
      id,
      memberName: payload.memberName || "Member Demo",
      source: payload.source || "Admin Adjustment",
      stars,
      bonus,
      date: payload.date || "Hari ini",
      status: payload.status || "Berhasil",
    });

    data.overview.activeStars += stars + bonus;
  }

  return writeAdminData(data);
}

export function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(Number(value || 0));
}