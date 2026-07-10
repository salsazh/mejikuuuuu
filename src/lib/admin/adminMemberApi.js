import {
  addAdminMember,
  deleteAdminMember,
  readAdminMembers,
  updateAdminMember,
} from "@/lib/admin/adminMemberData";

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
    throw new Error("Request admin member gagal.");
  }

  return response.json();
}

export async function getAdminMembers() {
  if (BASE_URL) {
    return requestApi("/admin/members");
  }

  return readAdminMembers();
}

export async function createAdminMember(payload) {
  if (BASE_URL) {
    return requestApi("/admin/members", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  return addAdminMember(payload);
}

export async function editAdminMember(memberId, payload) {
  if (BASE_URL) {
    return requestApi(`/admin/members/${memberId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  }

  return updateAdminMember(memberId, payload);
}

export async function removeAdminMember(memberId) {
  if (BASE_URL) {
    return requestApi(`/admin/members/${memberId}`, {
      method: "DELETE",
    });
  }

  return deleteAdminMember(memberId);
}