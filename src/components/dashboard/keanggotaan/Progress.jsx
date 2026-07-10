"use client";

import { useEffect, useMemo, useState } from "react";
import {
  formatStars,
  readMemberStarBalance,
  resolveMemberId,
} from "@/lib/member/memberStarData";

const levels = [
  {
    name: "Tunas",
    minStars: 0,
  },
  {
    name: "Bintang Cilik",
    minStars: 500,
  },
  {
    name: "Penjelajah",
    minStars: 1000,
  },
  {
    name: "Penjelajah Sejati",
    minStars: 2000,
  },
  {
    name: "Penjelajah Ajaib",
    minStars: 3000,
  },
  {
    name: "Legenda Cilik",
    minStars: 5000,
  },
];

export default function Progress({ user = {} }) {
  const memberId = resolveMemberId(user);
  const [totalStars, setTotalStars] = useState(1240);

  const loadStars = () => {
    const balance = readMemberStarBalance(memberId);
    setTotalStars(Number(balance.totalStars || 0));
  };

  useEffect(() => {
    loadStars();

    window.addEventListener("storage", loadStars);
    window.addEventListener("mejiku-member-stars-updated", loadStars);

    return () => {
      window.removeEventListener("storage", loadStars);
      window.removeEventListener("mejiku-member-stars-updated", loadStars);
    };
  }, [memberId]);

  const levelInfo = useMemo(() => {
    const currentIndex = levels.reduce((result, level, index) => {
      if (totalStars >= level.minStars) return index;
      return result;
    }, 0);

    const currentLevel = levels[currentIndex];
    const nextLevel = levels[currentIndex + 1] || levels[currentIndex];

    const currentMin = currentLevel.minStars;
    const nextMin = nextLevel.minStars;
    const range = Math.max(nextMin - currentMin, 1);
    const progressValue = Math.min(
      Math.max(((totalStars - currentMin) / range) * 100, 0),
      100
    );

    const remaining = Math.max(nextMin - totalStars, 0);

    return {
      currentLevel,
      nextLevel,
      progressValue,
      remaining,
    };
  }, [totalStars]);

  return (
    <section
      className="
        rounded-[18px] border border-[#E5EAF1] bg-white p-4 shadow-sm
        sm:rounded-[22px] sm:p-5
      "
    >
      <h2 className="text-[16px] font-black text-[#171C26] sm:text-[18px]">
        Progres Level
      </h2>

      <div className="mt-3 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FF7900]">
          <img
            src={user?.avatar || "/dashboard/avatar/avatar-1.png"}
            alt="Avatar"
            className="h-full w-full object-cover"
            onError={(event) => {
              event.currentTarget.src = "/dashboard/avatar/avatar-1.png";
            }}
          />
        </div>

        <div className="min-w-0">
          <p className="truncate text-[14px] font-black text-[#171C26] sm:text-[16px]">
            {levelInfo.currentLevel.name}
          </p>

          <p className="text-[11px] font-semibold text-[#64748B] sm:text-[12px]">
            {formatStars(totalStars)} Bintang
          </p>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="text-[10px] font-semibold text-[#64748B] sm:text-[11px]">
            Proses ke {levelInfo.nextLevel.name}
          </p>

          <p className="text-[10px] font-black text-[#009EFF] sm:text-[11px]">
            {Math.round(levelInfo.progressValue)}%
          </p>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5EAF1]">
          <div
            className="h-full rounded-full bg-[#009EFF] transition-all duration-500"
            style={{
              width: `${levelInfo.progressValue}%`,
            }}
          />
        </div>

        <p className="mt-2 text-[10px] font-semibold text-[#64748B] sm:text-[11px]">
          Butuh{" "}
          <span className="font-black text-[#FF7900]">
            {formatStars(levelInfo.remaining)} bintang
          </span>{" "}
          lagi untuk naik level
        </p>
      </div>
    </section>
  );
}