export const ADMIN_OFFLINE_CLAIM_STORAGE_KEY =
  "mejiku-admin-offline-claims-v1";

export const defaultAdminOfflineClaims = [
  {
    id: "KO-2026-001",
    code: "123456",
    storeName: "Toko Buku Gramedia Depok",
    stars: 500,
    bonusPercent: 20,
    bonusStars: 100,
    validUntil: "30 Jun 2026",
    status: "Belum Diklaim",
    date: "10 Jun 2026",
    claimedBy: "",
    claimedByEmail: "",
    claimedAt: "",
  },
  {
    id: "KO-2026-002",
    code: "456789",
    storeName: "Toko Pintar Bandung",
    stars: 300,
    bonusPercent: 20,
    bonusStars: 60,
    validUntil: "30 Jun 2026",
    status: "Belum Diklaim",
    date: "09 Jun 2026",
    claimedBy: "",
    claimedByEmail: "",
    claimedAt: "",
  },
  {
    id: "KO-2026-003",
    code: "778899",
    storeName: "Gramedia Surabaya",
    stars: 400,
    bonusPercent: 20,
    bonusStars: 80,
    validUntil: "30 Jun 2026",
    status: "Diklaim",
    date: "08 Jun 2026",
    claimedBy: "Bunda Sari",
    claimedByEmail: "bundasari@email.com",
    claimedAt: "08 Jun 2026",
  },
  {
    id: "KO-2026-004",
    code: "120345",
    storeName: "Toko Edukids Jakarta",
    stars: 200,
    bonusPercent: 20,
    bonusStars: 40,
    validUntil: "07 Jun 2026",
    status: "Kadaluarsa",
    date: "07 Jun 2026",
    claimedBy: "",
    claimedByEmail: "",
    claimedAt: "",
  },
];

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

function createClaimId(number) {
  const safeNumber = String(number || 1).padStart(3, "0");
  return `KO-2026-${safeNumber}`;
}

function normalizeCode(value) {
  return String(value || "").replace(/\D/g, "");
}

function dispatchClaimUpdate() {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new Event("mejiku-admin-offline-claims-updated"));
  window.dispatchEvent(new Event("mejiku-member-stars-updated"));
}

export function readAdminOfflineClaims() {
  if (typeof window === "undefined") {
    return cloneData(defaultAdminOfflineClaims);
  }

  try {
    const saved = localStorage.getItem(ADMIN_OFFLINE_CLAIM_STORAGE_KEY);

    if (!saved) {
      const freshData = cloneData(defaultAdminOfflineClaims);

      localStorage.setItem(
        ADMIN_OFFLINE_CLAIM_STORAGE_KEY,
        JSON.stringify(freshData)
      );

      return freshData;
    }

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return cloneData(defaultAdminOfflineClaims);
    }

    return parsed;
  } catch {
    return cloneData(defaultAdminOfflineClaims);
  }
}

export function writeAdminOfflineClaims(claims) {
  if (typeof window === "undefined") return claims;

  localStorage.setItem(
    ADMIN_OFFLINE_CLAIM_STORAGE_KEY,
    JSON.stringify(claims)
  );

  dispatchClaimUpdate();

  return claims;
}

export function addAdminOfflineClaim(payload = {}) {
  const claims = readAdminOfflineClaims();

  const stars = Number(payload.stars || 0);
  const bonusPercent = Number(payload.bonusPercent || 0);
  const bonusStars = Math.round((stars * bonusPercent) / 100);
  const cleanCode = normalizeCode(payload.code);

  const isDuplicate = claims.some((item) => item.code === cleanCode);

  if (!cleanCode) {
    throw new Error("Kode wajib diisi.");
  }

  if (isDuplicate) {
    throw new Error("Kode sudah digunakan.");
  }

  const newClaim = {
    id: payload.id || createClaimId(claims.length + 1),
    code: cleanCode,
    storeName: payload.storeName || "Toko Baru",
    stars,
    bonusPercent,
    bonusStars,
    validUntil: payload.validUntil || "30 Jun 2026",
    status: payload.status || "Belum Diklaim",
    date: payload.date || todayText(),
    claimedBy: "",
    claimedByEmail: "",
    claimedAt: "",
  };

  return writeAdminOfflineClaims([newClaim, ...claims]);
}

export function updateAdminOfflineClaim(claimId, payload = {}) {
  const claims = readAdminOfflineClaims();

  const updated = claims.map((claim) => {
    if (claim.id !== claimId) return claim;

    const stars = Number(payload.stars ?? claim.stars ?? 0);
    const bonusPercent = Number(payload.bonusPercent ?? claim.bonusPercent ?? 0);

    return {
      ...claim,
      ...payload,
      code: payload.code ? normalizeCode(payload.code) : claim.code,
      stars,
      bonusPercent,
      bonusStars: Math.round((stars * bonusPercent) / 100),
    };
  });

  return writeAdminOfflineClaims(updated);
}

export function deleteAdminOfflineClaim(claimId) {
  const claims = readAdminOfflineClaims();

  return writeAdminOfflineClaims(
    claims.filter((claim) => claim.id !== claimId)
  );
}

export function redeemAdminOfflineClaimCode(code, member = {}) {
  const cleanCode = normalizeCode(code);
  const claims = readAdminOfflineClaims();

  if (!cleanCode) {
    throw new Error("Kode klaim belum diisi.");
  }

  const targetClaim = claims.find((item) => item.code === cleanCode);

  if (!targetClaim) {
    throw new Error("Kode klaim tidak ditemukan.");
  }

  if (targetClaim.status === "Diklaim") {
    throw new Error("Kode ini sudah pernah diklaim.");
  }

  if (targetClaim.status === "Kadaluarsa") {
    throw new Error("Kode ini sudah kadaluarsa.");
  }

  const totalStars =
    Number(targetClaim.stars || 0) + Number(targetClaim.bonusStars || 0);

  const updatedClaims = claims.map((claim) => {
    if (claim.id !== targetClaim.id) return claim;

    return {
      ...claim,
      status: "Diklaim",
      claimedBy: member.name || member.fullName || "Member Mejiku",
      claimedByEmail: member.email || "",
      claimedAt: todayText(),
    };
  });

  writeAdminOfflineClaims(updatedClaims);

  return {
    ...targetClaim,
    status: "Diklaim",
    claimedBy: member.name || member.fullName || "Member Mejiku",
    claimedByEmail: member.email || "",
    claimedAt: todayText(),
    totalStars,
  };
}

export function getOfflineClaimStats(claims = []) {
  return {
    totalGenerated: claims.length || 0,
    claimed: claims.filter((item) => item.status === "Diklaim").length || 0,
    unclaimed:
      claims.filter((item) => item.status === "Belum Diklaim").length || 0,
    expired:
      claims.filter((item) => item.status === "Kadaluarsa").length || 0,
  };
}

export function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(Number(value || 0));
}