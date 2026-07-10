import { readAdminData, writeAdminData } from "@/lib/admin/adminData";

export const ADMIN_STAR_TRANSACTION_STORAGE_KEY =
  "mejiku-admin-star-transactions-v1";

const BASE_ACTIVE_STARS = 1237280;

export const defaultAdminStarTransactions = [
  {
    id: "TRX-001",
    memberName: "Bunda Sari",
    memberEmail: "bundasari@email.com",
    memberInitial: "BS",
    avatarColor: "#1EA0FF",
    source: "Online Purchase",
    stars: 400,
    bonus: 80,
    date: "10 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "TRX-002",
    memberName: "Ahmad Fauzan",
    memberEmail: "ahmad@email.com",
    memberInitial: "AF",
    avatarColor: "#FF6B00",
    source: "Bonus Registrasi",
    stars: 100,
    bonus: 0,
    date: "09 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "TRX-003",
    memberName: "Rina Kartika",
    memberEmail: "rina@email.com",
    memberInitial: "RK",
    avatarColor: "#FFC328",
    source: "Redeem Reward",
    stars: -300,
    bonus: 0,
    date: "08 Jun 2026",
    status: "Selesai",
  },
  {
    id: "TRX-004",
    memberName: "Nabila Putri",
    memberEmail: "nabila@email.com",
    memberInitial: "NP",
    avatarColor: "#22C55E",
    source: "Online Purchase",
    stars: 1200,
    bonus: 240,
    date: "07 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "TRX-005",
    memberName: "Deni Raharjo",
    memberEmail: "deni@email.com",
    memberInitial: "DR",
    avatarColor: "#A855F7",
    source: "Klaim Offline",
    stars: 500,
    bonus: 100,
    date: "06 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "TRX-006",
    memberName: "Siti Aminah",
    memberEmail: "siti@email.com",
    memberInitial: "SA",
    avatarColor: "#64748B",
    source: "Redeem Reward",
    stars: -200,
    bonus: 0,
    date: "05 Jun 2026",
    status: "Gagal",
  },
  {
    id: "TRX-007",
    memberName: "Lestari Wulan",
    memberEmail: "lestari@email.com",
    memberInitial: "LW",
    avatarColor: "#FF6B00",
    source: "Online Purchase",
    stars: 800,
    bonus: 160,
    date: "04 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "TRX-008",
    memberName: "Budi Santoso",
    memberEmail: "budi@email.com",
    memberInitial: "BS",
    avatarColor: "#1EA0FF",
    source: "Bonus Referral",
    stars: 200,
    bonus: 0,
    date: "03 Jun 2026",
    status: "Berhasil",
  },
];

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

export function getStarTransactionStats(transactions = []) {
  const incomingStars = transactions.reduce((sum, item) => {
    const stars = Number(item.stars || 0);
    const bonus = Number(item.bonus || 0);

    if (stars > 0) {
      return sum + stars + bonus;
    }

    return sum;
  }, 0);

  const outgoingStars = transactions.reduce((sum, item) => {
    const stars = Number(item.stars || 0);

    if (stars < 0) {
      return sum + Math.abs(stars);
    }

    return sum;
  }, 0);

  return {
    totalActiveStars: BASE_ACTIVE_STARS + incomingStars - outgoingStars,
    incomingStars,
    outgoingStars,
    totalTransactions: transactions.length,
  };
}

function syncStarStatsToDashboard(transactions) {
  if (typeof window === "undefined") return;

  try {
    const dashboardData = readAdminData();
    const stats = getStarTransactionStats(transactions);

    const mappedTransactions = transactions.slice(0, 8).map((item) => ({
      id: item.id,
      memberName: item.memberName,
      source: item.source,
      stars: item.stars,
      bonus: item.bonus,
      date: item.date,
      status: item.status,
    }));

    const updated = {
      ...dashboardData,
      overview: {
        ...dashboardData.overview,
        activeStars: stats.totalActiveStars,
        activeStarsGrowth: stats.incomingStars,
      },
      starTransactions: mappedTransactions,
    };

    writeAdminData(updated);
    window.dispatchEvent(new Event("mejiku-admin-dashboard-updated"));
  } catch {
    // sync dashboard tidak wajib
  }
}

export function readAdminStarTransactions() {
  if (typeof window === "undefined") {
    return cloneData(defaultAdminStarTransactions);
  }

  try {
    const saved = localStorage.getItem(ADMIN_STAR_TRANSACTION_STORAGE_KEY);

    if (!saved) {
      const freshData = cloneData(defaultAdminStarTransactions);

      localStorage.setItem(
        ADMIN_STAR_TRANSACTION_STORAGE_KEY,
        JSON.stringify(freshData)
      );

      syncStarStatsToDashboard(freshData);

      return freshData;
    }

    return JSON.parse(saved);
  } catch {
    return cloneData(defaultAdminStarTransactions);
  }
}

export function writeAdminStarTransactions(transactions) {
  if (typeof window === "undefined") return transactions;

  localStorage.setItem(
    ADMIN_STAR_TRANSACTION_STORAGE_KEY,
    JSON.stringify(transactions)
  );

  syncStarStatsToDashboard(transactions);
  window.dispatchEvent(new Event("mejiku-admin-star-transactions-updated"));

  return transactions;
}

export function addAdminStarTransaction(payload = {}) {
  const transactions = readAdminStarTransactions();

  const newTransaction = {
    id: payload.id || `TRX-${Date.now()}`,
    memberName: payload.memberName || "Member Baru",
    memberEmail: payload.memberEmail || "member@email.com",
    memberInitial: payload.memberInitial || getInitial(payload.memberName),
    avatarColor: payload.avatarColor || "#1EA0FF",
    source: payload.source || "Admin Adjustment",
    stars: Number(payload.stars || 0),
    bonus: Number(payload.bonus || 0),
    date: payload.date || "Hari ini",
    status: payload.status || "Berhasil",
  };

  return writeAdminStarTransactions([newTransaction, ...transactions]);
}

export function updateAdminStarTransaction(transactionId, payload = {}) {
  const transactions = readAdminStarTransactions();

  const updated = transactions.map((item) => {
    if (item.id !== transactionId) return item;

    return {
      ...item,
      ...payload,
      stars: Number(payload.stars || item.stars || 0),
      bonus: Number(payload.bonus || item.bonus || 0),
    };
  });

  return writeAdminStarTransactions(updated);
}

export function deleteAdminStarTransaction(transactionId) {
  const transactions = readAdminStarTransactions();

  return writeAdminStarTransactions(
    transactions.filter((item) => item.id !== transactionId)
  );
}

export function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(Number(value || 0));
}

function getInitial(name) {
  return String(name || "MB")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}