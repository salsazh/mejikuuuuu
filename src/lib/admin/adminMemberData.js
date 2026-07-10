export const ADMIN_MEMBER_STORAGE_KEY = "mejiku-admin-members-v1";

export const defaultAdminMembers = [
  {
    id: "m-1",
    name: "Bunda Sari",
    email: "bundasari@email.com",
    phone: "0812-3456-7890",
    membership: "Penjelajah",
    activeStars: 1240,
    joinedAt: "12 Jan 2026",
    status: "Aktif",
    avatarColor: "#1EA0FF",
  },
  {
    id: "m-2",
    name: "Ahmad Fauzan",
    email: "ahmad@email.com",
    phone: "0856-7890-1234",
    membership: "Tunas",
    activeStars: 100,
    joinedAt: "20 Feb 2026",
    status: "Aktif",
    avatarColor: "#FF6B00",
  },
  {
    id: "m-3",
    name: "Rina Kartika",
    email: "rina@email.com",
    phone: "0878-2345-6789",
    membership: "Bintang Cilik",
    activeStars: 540,
    joinedAt: "05 Mar 2026",
    status: "Aktif",
    avatarColor: "#FFC328",
  },
  {
    id: "m-4",
    name: "Nabila Putri",
    email: "nabila@email.com",
    phone: "0821-9876-5432",
    membership: "Penjelajah Sejati",
    activeStars: 3920,
    joinedAt: "18 Mar 2026",
    status: "Aktif",
    avatarColor: "#22C55E",
  },
  {
    id: "m-5",
    name: "Deni Raharjo",
    email: "deni@email.com",
    phone: "0813-1122-3344",
    membership: "Penjelajah Ajaib",
    activeStars: 8750,
    joinedAt: "01 Apr 2026",
    status: "Aktif",
    avatarColor: "#A855F7",
  },
  {
    id: "m-6",
    name: "Siti Aminah",
    email: "siti@email.com",
    phone: "0857-5566-7788",
    membership: "Tunas",
    activeStars: 80,
    joinedAt: "15 Apr 2026",
    status: "Nonaktif",
    avatarColor: "#64748B",
  },
  {
    id: "m-7",
    name: "Budi Santoso",
    email: "budi@email.com",
    phone: "0822-9900-1122",
    membership: "Bintang Cilik",
    activeStars: 620,
    joinedAt: "22 Apr 2026",
    status: "Aktif",
    avatarColor: "#1EA0FF",
  },
  {
    id: "m-8",
    name: "Lestari Wulan",
    email: "lestari@email.com",
    phone: "0811-3344-5566",
    membership: "Penjelajah",
    activeStars: 1580,
    joinedAt: "03 Mei 2026",
    status: "Aktif",
    avatarColor: "#FF6B00",
  },
];

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

export function readAdminMembers() {
  if (typeof window === "undefined") {
    return cloneData(defaultAdminMembers);
  }

  try {
    const saved = localStorage.getItem(ADMIN_MEMBER_STORAGE_KEY);

    if (!saved) {
      const freshData = cloneData(defaultAdminMembers);
      localStorage.setItem(ADMIN_MEMBER_STORAGE_KEY, JSON.stringify(freshData));
      return freshData;
    }

    return JSON.parse(saved);
  } catch {
    return cloneData(defaultAdminMembers);
  }
}

export function writeAdminMembers(members) {
  if (typeof window === "undefined") return members;

  localStorage.setItem(ADMIN_MEMBER_STORAGE_KEY, JSON.stringify(members));
  window.dispatchEvent(new Event("mejiku-admin-members-updated"));

  return members;
}

export function addAdminMember(payload = {}) {
  const members = readAdminMembers();

  const newMember = {
    id: `m-${Date.now()}`,
    name: payload.name || "Member Baru",
    email: payload.email || "memberbaru@email.com",
    phone: payload.phone || "08xx-xxxx-xxxx",
    membership: payload.membership || "Tunas",
    activeStars: Number(payload.activeStars || 0),
    joinedAt: payload.joinedAt || "Hari ini",
    status: payload.status || "Aktif",
    avatarColor: payload.avatarColor || "#1EA0FF",
  };

  const updated = [newMember, ...members];

  return writeAdminMembers(updated);
}

export function updateAdminMember(memberId, payload = {}) {
  const members = readAdminMembers();

  const updated = members.map((member) => {
    if (member.id !== memberId) return member;

    return {
      ...member,
      ...payload,
    };
  });

  return writeAdminMembers(updated);
}

export function deleteAdminMember(memberId) {
  const members = readAdminMembers();
  const updated = members.filter((member) => member.id !== memberId);

  return writeAdminMembers(updated);
}

export function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(Number(value || 0));
}