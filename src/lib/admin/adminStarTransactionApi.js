import {
  addAdminStarTransaction,
  deleteAdminStarTransaction,
  readAdminStarTransactions,
  updateAdminStarTransaction,
} from "@/lib/admin/adminStarTransactionData";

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
    throw new Error("Request admin transaksi bintang gagal.");
  }

  return response.json();
}

export async function getAdminStarTransactions() {
  if (BASE_URL) {
    return requestApi("/admin/star-transactions");
  }

  return readAdminStarTransactions();
}

export async function createAdminStarTransaction(payload) {
  if (BASE_URL) {
    return requestApi("/admin/star-transactions", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  return addAdminStarTransaction(payload);
}

export async function editAdminStarTransaction(transactionId, payload) {
  if (BASE_URL) {
    return requestApi(`/admin/star-transactions/${transactionId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  }

  return updateAdminStarTransaction(transactionId, payload);
}

export async function removeAdminStarTransaction(transactionId) {
  if (BASE_URL) {
    return requestApi(`/admin/star-transactions/${transactionId}`, {
      method: "DELETE",
    });
  }

  return deleteAdminStarTransaction(transactionId);
}