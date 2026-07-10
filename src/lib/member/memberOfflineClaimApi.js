import { claimAdminOfflineClaimCode } from "@/lib/admin/adminOfflineClaimApi";
import {
  addMemberStars,
  resolveMemberId,
} from "@/lib/member/memberStarData";

const BASE_URL = process.env.NEXT_PUBLIC_ADMIN_API_URL;

export async function redeemMemberOfflineCode({ code, user = {} }) {
  const memberId = resolveMemberId(user);

  if (BASE_URL) {
    const result = await claimAdminOfflineClaimCode({
      code,
      memberId,
      member: {
        id: memberId,
        name: user.name || user.fullName || "Member Mejiku",
        email: user.email || "",
      },
    });

    return result?.data || result;
  }

  const claim = await claimAdminOfflineClaimCode({
    code,
    member: {
      id: memberId,
      name: user.name || user.fullName || "Member Mejiku",
      email: user.email || "",
    },
  });

  const totalStars =
    Number(claim.totalStars || 0) ||
    Number(claim.stars || 0) + Number(claim.bonusStars || 0);

  addMemberStars(memberId, {
    code: claim.code,
    amount: totalStars,
    baseStars: Number(claim.stars || 0),
    bonusStars: Number(claim.bonusStars || 0),
    source: claim.storeName || "Kode Klaim Offline",
    date: claim.claimedAt,
  });

  return {
    success: true,
    code: claim.code,
    stars: Number(claim.stars || 0),
    bonusStars: Number(claim.bonusStars || 0),
    totalStars,
    message: `Berhasil mendapatkan ${totalStars} bintang.`,
  };
}