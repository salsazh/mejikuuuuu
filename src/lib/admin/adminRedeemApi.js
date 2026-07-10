import {
  addAdminRedeem,
  deleteAdminRedeem,
  readAdminRedeems,
  updateAdminRedeem,
} from "@/lib/admin/adminRedeemData";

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
    throw new Error("Request admin redeem gagal.");
  }

  return response.json();
}

export async function getAdminRedeems() {
  if (BASE_URL) {
    return requestApi("/admin/redeems");
  }

  return readAdminRedeems();
}

export async function createAdminRedeem(payload) {
  if (BASE_URL) {
    return requestApi("/admin/redeems", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  return addAdminRedeem(payload);
}

export async function editAdminRedeem(redeemId, payload) {
  if (BASE_URL) {
    return requestApi(`/admin/redeems/${redeemId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  }

  return updateAdminRedeem(redeemId, payload);
}

export async function removeAdminRedeem(redeemId) {
  if (BASE_URL) {
    return requestApi(`/admin/redeems/${redeemId}`, {
      method: "DELETE",
    });
  }

  return deleteAdminRedeem(redeemId);
}