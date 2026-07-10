import {
  addAdminLevel,
  deleteAdminLevel,
  getAdminLevelsWithStats,
  updateAdminLevel,
} from "@/lib/admin/adminLevelData";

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
    throw new Error("Request admin level gagal.");
  }

  return response.json();
}

export async function getAdminLevels() {
  if (BASE_URL) {
    return requestApi("/admin/membership-levels");
  }

  return getAdminLevelsWithStats();
}

export async function createAdminLevel(payload) {
  if (BASE_URL) {
    return requestApi("/admin/membership-levels", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  return addAdminLevel(payload);
}

export async function editAdminLevel(levelId, payload) {
  if (BASE_URL) {
    return requestApi(`/admin/membership-levels/${levelId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  }

  return updateAdminLevel(levelId, payload);
}

export async function removeAdminLevel(levelId) {
  if (BASE_URL) {
    return requestApi(`/admin/membership-levels/${levelId}`, {
      method: "DELETE",
    });
  }

  return deleteAdminLevel(levelId);
}