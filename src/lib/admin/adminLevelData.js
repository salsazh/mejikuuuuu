import { readAdminMembers } from "@/lib/admin/adminMemberData";

export const ADMIN_LEVEL_STORAGE_KEY = "mejiku-admin-levels-v1";

export const defaultAdminLevels = [
  {
    id: "level-1",
    name: "Tunas",
    description: "Level awal untuk member baru bergabung",
    level: 1,
    minStars: 0,
    maxStars: 499,
    icon: "🌱",
    color: "#0EA5F5",
    bg: "#EEF7FF",
  },
  {
    id: "level-2",
    name: "Bintang Cilik",
    description: "Member aktif dengan koleksi bintang yang berkembang",
    level: 2,
    minStars: 500,
    maxStars: 1499,
    icon: "⭐",
    color: "#D97706",
    bg: "#FFFBEA",
  },
  {
    id: "level-3",
    name: "Penjelajah",
    description: "Member berpengalaman dengan privilese lebih banyak",
    level: 3,
    minStars: 1500,
    maxStars: 3999,
    icon: "🧭",
    color: "#FF6B00",
    bg: "#FFF7EF",
  },
  {
    id: "level-4",
    name: "Penjelajah Sejati",
    description: "Member setia dengan keistimewaan tingkat tinggi",
    level: 4,
    minStars: 4000,
    maxStars: 9999,
    icon: "🏆",
    color: "#16A34A",
    bg: "#F0FDF4",
  },
  {
    id: "level-5",
    name: "Penjelajah Ajaib",
    description: "Level tertinggi dengan pengalaman tak tertandingi",
    level: 5,
    minStars: 10000,
    maxStars: null,
    icon: "✨",
    color: "#8B3BEA",
    bg: "#FAF5FF",
  },
];

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

export function readAdminLevels() {
  if (typeof window === "undefined") {
    return cloneData(defaultAdminLevels);
  }

  try {
    const saved = localStorage.getItem(ADMIN_LEVEL_STORAGE_KEY);

    if (!saved) {
      const freshData = cloneData(defaultAdminLevels);
      localStorage.setItem(ADMIN_LEVEL_STORAGE_KEY, JSON.stringify(freshData));
      return freshData;
    }

    return JSON.parse(saved);
  } catch {
    return cloneData(defaultAdminLevels);
  }
}

export function writeAdminLevels(levels) {
  if (typeof window === "undefined") return levels;

  localStorage.setItem(ADMIN_LEVEL_STORAGE_KEY, JSON.stringify(levels));
  window.dispatchEvent(new Event("mejiku-admin-levels-updated"));

  return levels;
}

export function getAdminLevelsWithStats() {
  const levels = readAdminLevels();
  const members = readAdminMembers();

  const totalMembers = members.length || 1;

  return levels
    .map((level) => {
      const memberCount = members.filter(
        (member) => member.membership === level.name
      ).length;

      return {
        ...level,
        memberCount,
        proportion: Math.round((memberCount / totalMembers) * 100),
      };
    })
    .sort((a, b) => a.level - b.level);
}

export function addAdminLevel(payload = {}) {
  const levels = readAdminLevels();

  const newLevel = {
    id: `level-${Date.now()}`,
    name: payload.name || "Level Baru",
    description: payload.description || "Deskripsi level membership",
    level: Number(payload.level || levels.length + 1),
    minStars: Number(payload.minStars || 0),
    maxStars:
      payload.maxStars === "" || payload.maxStars === null
        ? null
        : Number(payload.maxStars || 0),
    icon: payload.icon || "⭐",
    color: payload.color || "#FF6B00",
    bg: payload.bg || "#FFF7EF",
  };

  return writeAdminLevels([newLevel, ...levels]);
}

export function updateAdminLevel(levelId, payload = {}) {
  const levels = readAdminLevels();

  const updated = levels.map((level) => {
    if (level.id !== levelId) return level;

    return {
      ...level,
      name: payload.name,
      description: payload.description,
      level: Number(payload.level || 1),
      minStars: Number(payload.minStars || 0),
      maxStars:
        payload.maxStars === "" || payload.maxStars === null
          ? null
          : Number(payload.maxStars || 0),
      icon: payload.icon,
      color: payload.color,
      bg: payload.bg,
    };
  });

  return writeAdminLevels(updated);
}

export function deleteAdminLevel(levelId) {
  const levels = readAdminLevels();
  return writeAdminLevels(levels.filter((level) => level.id !== levelId));
}

export function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(Number(value || 0));
}