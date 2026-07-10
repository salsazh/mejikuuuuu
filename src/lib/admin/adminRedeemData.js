import { readAdminData, writeAdminData } from "@/lib/admin/adminData";

export const ADMIN_REDEEM_STORAGE_KEY = "mejiku-admin-redeems-v1";

export const defaultAdminRedeems = [
  {
    id: "RDM-001",
    memberName: "Bunda Sari",
    memberEmail: "bundasari@email.com",
    memberInitial: "BS",
    avatarColor: "#1EA0FF",
    rewardName: "Voucher Diskon 20%",
    starsUsed: 400,
    date: "10 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "RDM-002",
    memberName: "Nabila Putri",
    memberEmail: "nabila@email.com",
    memberInitial: "NP",
    avatarColor: "#22C55E",
    rewardName: "Activity Kit Digital",
    starsUsed: 500,
    date: "09 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "RDM-003",
    memberName: "Deni Raharjo",
    memberEmail: "deni@email.com",
    memberInitial: "DR",
    avatarColor: "#A855F7",
    rewardName: "Board Game Gratis",
    starsUsed: 2000,
    date: "08 Jun 2026",
    status: "Diproses",
  },
  {
    id: "RDM-004",
    memberName: "Rina Kartika",
    memberEmail: "rina@email.com",
    memberInitial: "RK",
    avatarColor: "#FFC328",
    rewardName: "Printable Eksklusif",
    starsUsed: 300,
    date: "07 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "RDM-005",
    memberName: "Ahmad Fauzan",
    memberEmail: "ahmad@email.com",
    memberInitial: "AF",
    avatarColor: "#FF6B00",
    rewardName: "Voucher Diskon 10%",
    starsUsed: 200,
    date: "06 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "RDM-006",
    memberName: "Siti Aminah",
    memberEmail: "siti@email.com",
    memberInitial: "SA",
    avatarColor: "#64748B",
    rewardName: "Voucher Diskon 10%",
    starsUsed: 200,
    date: "05 Jun 2026",
    status: "Dibatalkan",
  },
  {
    id: "RDM-007",
    memberName: "Lestari Wulan",
    memberEmail: "lestari@email.com",
    memberInitial: "LW",
    avatarColor: "#FF6B00",
    rewardName: "Voucher Diskon 20%",
    starsUsed: 400,
    date: "04 Jun 2026",
    status: "Berhasil",
  },
  {
    id: "RDM-008",
    memberName: "Budi Santoso",
    memberEmail: "budi@email.com",
    memberInitial: "BS",
    avatarColor: "#1EA0FF",
    rewardName: "Activity Kit Digital",
    starsUsed: 500,
    date: "03 Jun 2026",
    status: "Berhasil",
  },
];

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

function syncRedeemStatsToDashboard(redeems) {
  if (typeof window === "undefined") return;

  try {
    const dashboardData = readAdminData();

    const successTotal = redeems.filter(
      (item) => item.status === "Berhasil"
    ).length;

    const updated = {
      ...dashboardData,
      overview: {
        ...dashboardData.overview,
        redeemedRewards: successTotal,
      },
    };

    writeAdminData(updated);
    window.dispatchEvent(new Event("mejiku-admin-dashboard-updated"));
  } catch {
    // sync tidak wajib untuk halaman ini
  }
}

export function readAdminRedeems() {
  if (typeof window === "undefined") {
    return cloneData(defaultAdminRedeems);
  }

  try {
    const saved = localStorage.getItem(ADMIN_REDEEM_STORAGE_KEY);

    if (!saved) {
      const freshData = cloneData(defaultAdminRedeems);
      localStorage.setItem(ADMIN_REDEEM_STORAGE_KEY, JSON.stringify(freshData));
      syncRedeemStatsToDashboard(freshData);
      return freshData;
    }

    return JSON.parse(saved);
  } catch {
    return cloneData(defaultAdminRedeems);
  }
}

export function writeAdminRedeems(redeems) {
  if (typeof window === "undefined") return redeems;

  localStorage.setItem(ADMIN_REDEEM_STORAGE_KEY, JSON.stringify(redeems));
  syncRedeemStatsToDashboard(redeems);
  window.dispatchEvent(new Event("mejiku-admin-redeems-updated"));

  return redeems;
}

export function addAdminRedeem(payload = {}) {
  const redeems = readAdminRedeems();

  const newRedeem = {
    id: payload.id || `RDM-${Date.now()}`,
    memberName: payload.memberName || "Member Baru",
    memberEmail: payload.memberEmail || "member@email.com",
    memberInitial: payload.memberInitial || getInitial(payload.memberName),
    avatarColor: payload.avatarColor || "#1EA0FF",
    rewardName: payload.rewardName || "Reward Baru",
    starsUsed: Number(payload.starsUsed || 0),
    date: payload.date || "Hari ini",
    status: payload.status || "Diproses",
  };

  return writeAdminRedeems([newRedeem, ...redeems]);
}

export function updateAdminRedeem(redeemId, payload = {}) {
  const redeems = readAdminRedeems();

  const updated = redeems.map((item) => {
    if (item.id !== redeemId) return item;

    return {
      ...item,
      ...payload,
      starsUsed: Number(payload.starsUsed || item.starsUsed || 0),
    };
  });

  return writeAdminRedeems(updated);
}

export function deleteAdminRedeem(redeemId) {
  const redeems = readAdminRedeems();
  return writeAdminRedeems(redeems.filter((item) => item.id !== redeemId));
}

export function getRedeemStats(redeems = []) {
  return {
    totalRedeem: redeems.length || 548,
    success: redeems.filter((item) => item.status === "Berhasil").length || 512,
    process: redeems.filter((item) => item.status === "Diproses").length || 24,
    cancelled:
      redeems.filter((item) => item.status === "Dibatalkan").length || 12,
  };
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