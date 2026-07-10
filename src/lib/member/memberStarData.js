export const MEMBER_STAR_STORAGE_KEY = "mejiku-member-stars-v1";

const defaultMemberStar = {
  totalStars: 1240,
  claimedCodes: [],
  transactions: [],
};

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

function todayText() {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

export function resolveMemberId(user = {}) {
  return (
    user.id ||
    user.memberId ||
    user.email ||
    user.phone ||
    user.name ||
    "member-demo"
  );
}

function readAllMemberStars() {
  if (typeof window === "undefined") return {};

  try {
    const saved = localStorage.getItem(MEMBER_STAR_STORAGE_KEY);

    if (!saved) return {};

    const parsed = JSON.parse(saved);

    if (!parsed || typeof parsed !== "object") return {};

    return parsed;
  } catch {
    return {};
  }
}

function writeAllMemberStars(data) {
  if (typeof window === "undefined") return data;

  localStorage.setItem(MEMBER_STAR_STORAGE_KEY, JSON.stringify(data));

  window.dispatchEvent(new Event("mejiku-member-stars-updated"));

  return data;
}

export function readMemberStarBalance(memberId = "member-demo") {
  const allData = readAllMemberStars();

  if (!allData[memberId]) {
    const nextData = {
      ...allData,
      [memberId]: cloneData(defaultMemberStar),
    };

    writeAllMemberStars(nextData);

    return nextData[memberId];
  }

  return {
    ...cloneData(defaultMemberStar),
    ...allData[memberId],
    claimedCodes: Array.isArray(allData[memberId].claimedCodes)
      ? allData[memberId].claimedCodes
      : [],
    transactions: Array.isArray(allData[memberId].transactions)
      ? allData[memberId].transactions
      : [],
  };
}

export function addMemberStars(memberId = "member-demo", payload = {}) {
  const allData = readAllMemberStars();
  const current = readMemberStarBalance(memberId);

  const amount = Number(payload.amount || 0);
  const code = String(payload.code || "").trim();

  const alreadyClaimed =
    code && current.claimedCodes.some((item) => item === code);

  if (alreadyClaimed) {
    throw new Error("Kode ini sudah pernah diklaim oleh akun ini.");
  }

  const transaction = {
    id: `TRX-${Date.now()}`,
    type: "Klaim Offline",
    source: payload.source || "Kode Klaim Offline",
    code,
    amount,
    bonusStars: Number(payload.bonusStars || 0),
    baseStars: Number(payload.baseStars || 0),
    date: payload.date || todayText(),
    status: "Berhasil",
  };

  const nextMemberData = {
    ...current,
    totalStars: Number(current.totalStars || 0) + amount,
    claimedCodes: code ? [code, ...current.claimedCodes] : current.claimedCodes,
    transactions: [transaction, ...current.transactions],
  };

  const nextData = {
    ...allData,
    [memberId]: nextMemberData,
  };

  writeAllMemberStars(nextData);

  return nextMemberData;
}

export function formatStars(value) {
  return new Intl.NumberFormat("id-ID").format(Number(value || 0));
}