import {
  addAdminReward,
  deleteAdminReward,
  readAdminRewards,
  updateAdminReward,
} from "@/lib/admin/adminRewardData";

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
    throw new Error("Request admin reward gagal.");
  }

  return response.json();
}

export async function getAdminRewards() {
  if (BASE_URL) {
    return requestApi("/admin/rewards");
  }

  return readAdminRewards();
}

export async function createAdminReward(payload) {
  if (BASE_URL) {
    return requestApi("/admin/rewards", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  return addAdminReward(payload);
}

export async function editAdminReward(rewardId, payload) {
  if (BASE_URL) {
    return requestApi(`/admin/rewards/${rewardId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  }

  return updateAdminReward(rewardId, payload);
}

export async function removeAdminReward(rewardId) {
  if (BASE_URL) {
    return requestApi(`/admin/rewards/${rewardId}`, {
      method: "DELETE",
    });
  }

  return deleteAdminReward(rewardId);
}