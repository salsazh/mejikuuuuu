"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/app/hook/useProfile";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";

import {
  rewardCategories,
  rewardItems,
  collectWays,
} from "@/data/dashboard/rewardItems";

import { claimReward, getUserStars } from "@/lib/commerce/voucherStorage";

export default function RewardsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("semua");
  const [selectedReward, setSelectedReward] = useState(null);
  const [claimMessage, setClaimMessage] = useState("");
  const [stars, setStars] = useState(0);

  const router = useRouter();
  const profileResult = useProfile();

  const user =
    profileResult?.profile ||
    profileResult?.user ||
    profileResult?.data ||
    {};

  useEffect(() => {
    setStars(getUserStars(user));
  }, [user]);

  const filteredRewards = useMemo(() => {
    if (activeCategory === "semua") return rewardItems;
    return rewardItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const getRewardTypeColor = (reward) => {
    if (reward.typeColor) return reward.typeColor;
    if (reward.theme === "book") return "text-[#009EFF]";
    return "text-[#FF7900]";
  };

  const handleOpenClaim = (reward) => {
    setSelectedReward(reward);
    setClaimMessage("");
  };

  const handleConfirmClaim = () => {
    const result = claimReward(selectedReward, user);
    setStars(result.stars);
    setClaimMessage(result.message);

    if (!result.success) return;

    router.push("/dashboard/voucher?claimed=1");
  };

  return (
    <div className="min-h-screen bg-[#FFFCF7]">
      <DashboardSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={user}
      />

      <DashboardTopbar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={user}
      />

      <main className="min-h-screen pt-[62px] lg:pl-[270px] lg:pt-[66px]">
        <div className="mx-auto w-full max-w-[1180px] px-4 pb-10 pt-3 sm:px-6 lg:px-8">
          <section className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <img
                  src="/dashboard/rewards/gift.png"
                  alt="Tukar Reward"
                  className="h-8 w-8 shrink-0 object-contain sm:h-10 sm:w-10"
                  onError={(e) => {
                    e.currentTarget.src = "/dashboard/icons/rewards.png";
                  }}
                />

                <h1 className="text-[25px] font-black leading-tight text-[#111827] sm:text-[32px]">
                  Tukar Reward
                </h1>
              </div>

              <p className="mt-1.5 text-[13px] font-semibold text-[#9CA3AF] sm:text-[15px]">
                Tukarkan bintangmu dengan hadiah-hadiah seru.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#FFE5A3] bg-white px-4 py-2 shadow-sm">
              <img
                src="/dashboard/icons/bintang.png"
                alt="Bintang"
                className="h-4 w-4 object-contain"
              />
              <span className="text-[13px] font-black text-[#F2B400]">
                {stars.toLocaleString("id-ID")} Bintang
              </span>
            </div>
          </section>

          <section className="mb-5 overflow-x-auto overscroll-x-contain pb-2 pr-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max items-center gap-2.5">
              {rewardCategories.map((category) => {
                const isActive = activeCategory === category.value;

                return (
                  <button
                    key={category.value}
                    type="button"
                    onClick={() => setActiveCategory(category.value)}
                    className={
                      isActive
                        ? "h-10 shrink-0 rounded-full border border-[#8EDFFF] bg-[#DDF5FF] px-5 text-[12px] font-black text-[#0077C8] shadow-[0_8px_18px_rgba(24,168,255,0.16)] transition active:scale-[0.98] sm:h-11 sm:px-6 sm:text-[13px]"
                        : "h-10 shrink-0 rounded-full border border-[#E5E7EB] bg-white px-5 text-[12px] font-black text-[#6B7280] shadow-[0_4px_10px_rgba(17,24,39,0.04)] transition hover:bg-[#F9FAFB] active:scale-[0.98] sm:h-11 sm:px-6 sm:text-[13px]"
                    }
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredRewards.map((reward) => (
              <article
                key={reward.id}
                className="overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div
                  className={`relative h-[180px] overflow-hidden border-b border-[#F1E4D8] ${reward.topBg || "bg-[#FFF2EA]"} sm:h-[200px] lg:h-[210px]`}
                >
                  <RewardImage src={reward.image} alt={reward.title} />

                  {reward.popular && (
                    <span className="absolute right-4 top-4 rounded-full bg-[#FFF1C7] px-3 py-1.5 text-[11px] font-black text-[#FF7900] shadow-sm">
                      Populer
                    </span>
                  )}
                </div>

                <div className="p-4 sm:p-5">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p
                      className={`text-[11px] font-black uppercase ${getRewardTypeColor(
                        reward
                      )}`}
                    >
                      {reward.typeLabel}
                    </p>

                    <span className="inline-flex h-8 min-w-[70px] items-center justify-center gap-1 rounded-full border border-[#FFE5A3] bg-white px-3 text-[12px] font-black text-[#F2B400] shadow-sm">
                      <img
                        src="/dashboard/icons/bintang.png"
                        alt="Bintang"
                        className="h-4 w-4 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                      {reward.points}
                    </span>
                  </div>

                  <h3 className="line-clamp-1 text-[17px] font-black leading-tight text-[#111827]">
                    {reward.title}
                  </h3>

                  <p className="mt-2 min-h-[42px] text-[13px] font-medium leading-[1.5] text-[#1F2937]">
                    {reward.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-[12px] font-black text-[#111827]">
                    <img
                      src="/dashboard/rewards/clock.png"
                      alt="Durasi"
                      className="h-4 w-4 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span>{reward.duration}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenClaim(reward)}
                    className="mt-5 flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF7900] via-[#FF9E1B] to-[#FFC400] text-[13px] font-black text-white shadow-[0_10px_20px_rgba(255,121,0,0.22)] transition hover:brightness-105 active:scale-[0.98] sm:text-[14px]"
                  >
                    <img
                      src="/dashboard/rewards/gift-white.png"
                      alt="Tukar"
                      className="h-4 w-4 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    Tukar Sekarang
                  </button>
                </div>
              </article>
            ))}
          </section>

          <section className="mt-7 rounded-[24px] border border-[#F3DCC8] bg-[#FFF4E3] p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center gap-2">
              <img
                src="/dashboard/rewards/star.png"
                alt="Bintang"
                className="h-6 w-6 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <h2 className="text-[18px] font-black leading-tight text-[#111827] sm:text-[21px]">
                Cara Kumpulkan Lebih Banyak Bintang
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {collectWays.map((item) => (
                <div
                  key={item.id}
                  className="flex min-h-[86px] items-center gap-3 rounded-[20px] border border-[#F1D5B8] bg-[#FFF8EA] px-4 py-3 text-left shadow-[0_4px_12px_rgba(0,0,0,0.035)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-7 w-7 object-contain"
                      onError={(e) => {
                        e.currentTarget.src = "/dashboard/rewards/star.png";
                      }}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[13px] font-black leading-tight text-[#111827]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[12px] font-black text-[#F2A800]">
                      {item.point}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <ClaimRewardModal
        reward={selectedReward}
        stars={stars}
        message={claimMessage}
        onClose={() => setSelectedReward(null)}
        onConfirm={handleConfirmClaim}
      />
    </div>
  );
}

function RewardImage({ src, alt }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#FFF2EA]">
        <span className="text-[12px] font-black text-[#FF7900]">
          Gambar belum ditemukan
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setError(true)}
      className="h-full w-full object-cover"
    />
  );
}

function ClaimRewardModal({ reward, stars, message, onClose, onConfirm }) {
  if (!reward) return null;

  const enoughStars = stars >= Number(reward.points || 0);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/35 px-4">
      <div className="w-full max-w-[390px] rounded-[26px] bg-white p-5 text-center shadow-[0_24px_70px_rgba(15,23,42,0.25)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF1C7]">
          <img
            src="/dashboard/rewards/gift.png"
            alt="Klaim Reward"
            className="h-8 w-8 object-contain"
          />
        </div>

        <h2 className="mt-4 text-[20px] font-black text-[#111827]">
          Klaim Reward?
        </h2>

        <p className="mt-2 text-[13px] font-semibold leading-relaxed text-[#6B7280]">
          Kamu akan menukar{" "}
          <span className="font-black text-[#F2B400]">
            {reward.points} bintang
          </span>{" "}
          dengan <span className="font-black text-[#111827]">{reward.title}</span>.
        </p>

        <div className="mt-4 rounded-[18px] bg-[#FFF8EA] px-4 py-3 text-left">
          <p className="text-[12px] font-bold text-[#9CA3AF]">
            Bintang kamu sekarang
          </p>
          <p className="mt-1 text-[18px] font-black text-[#F2B400]">
            {stars.toLocaleString("id-ID")} Bintang
          </p>
        </div>

        {message ? (
          <p
            className={`mt-3 text-[12px] font-black ${
              enoughStars ? "text-[#22C55E]" : "text-[#EF4444]"
            }`}
          >
            {message}
          </p>
        ) : null}

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-full border border-[#E5E7EB] bg-white text-[13px] font-black text-[#6B7280] transition active:scale-[0.98]"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="h-11 rounded-full bg-[#FF7900] text-[13px] font-black text-white shadow-[0_10px_20px_rgba(255,121,0,0.22)] transition active:scale-[0.98]"
          >
            Klaim
          </button>
        </div>
      </div>
    </div>
  );
}