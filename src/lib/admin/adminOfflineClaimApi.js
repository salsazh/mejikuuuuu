import {
  addAdminOfflineClaim,
  deleteAdminOfflineClaim,
  readAdminOfflineClaims,
  redeemAdminOfflineClaimCode,
  updateAdminOfflineClaim,
} from "@/lib/admin/adminOfflineClaimData";

const BASE_URL = process.env.NEXT_PUBLIC_ADMIN_API_URL;

async function requestApi(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error("Request admin klaim offline gagal.");
  }

  return response.json();
}

export async function getAdminOfflineClaims() {
  if (BASE_URL) {
    const result = await requestApi("/admin/offline-claims");
    return result?.data || result;
  }

  return readAdminOfflineClaims();
}

export async function createAdminOfflineClaim(payload) {
  if (BASE_URL) {
    const result = await requestApi("/admin/offline-claims", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return result?.data || result;
  }

  return addAdminOfflineClaim(payload);
}

export async function editAdminOfflineClaim(claimId, payload) {
  if (BASE_URL) {
    const result = await requestApi(`/admin/offline-claims/${claimId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });

    return result?.data || result;
  }

  return updateAdminOfflineClaim(claimId, payload);
}

export async function removeAdminOfflineClaim(claimId) {
  if (BASE_URL) {
    const result = await requestApi(`/admin/offline-claims/${claimId}`, {
      method: "DELETE",
    });

    return result?.data || result;
  }

  return deleteAdminOfflineClaim(claimId);
}

export async function claimAdminOfflineClaimCode(payload = {}) {
  if (BASE_URL) {
    const result = await requestApi("/member/offline-claims/redeem", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return result?.data || result;
  }

  return redeemAdminOfflineClaimCode(payload.code, payload.member);
}