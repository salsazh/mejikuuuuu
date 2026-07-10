import {
  addAdminRecord,
  readAdminData,
  resetAdminData,
  writeAdminData,
} from "@/lib/admin/adminData";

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
    throw new Error("Request admin API gagal.");
  }

  return response.json();
}

export async function getAdminDashboardData() {
  if (BASE_URL) {
    return requestApi("/admin/dashboard");
  }

  return readAdminData();
}

export async function createAdminData(collection, payload) {
  if (BASE_URL) {
    return requestApi(`/admin/${collection}`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  return addAdminRecord(collection, payload);
}

export async function updateAdminDashboardData(payload) {
  if (BASE_URL) {
    return requestApi("/admin/dashboard", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  }

  return writeAdminData(payload);
}

export async function resetAdminDashboardData() {
  if (BASE_URL) {
    return requestApi("/admin/dashboard/reset", {
      method: "POST",
    });
  }

  return resetAdminData();
}