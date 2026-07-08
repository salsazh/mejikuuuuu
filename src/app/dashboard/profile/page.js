"use client";

import { useEffect, useRef, useState } from "react";
import { useProfile } from "@/app/hook/useProfile";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";

const PROFILE_STORAGE_KEY = "mejiku-profile-v2";

const defaultProfile = {
  nama: "Admin MEJIKU",
  email: "admin@mejiku.com",
  phone: "08123456789",
  kota: "Bantul, Yogyakarta",
  role: "Orang Tua",
  childAge: "5 - 6 Tahun",
  bio: "Ibu dari 2 anak yang senang belajar. Bergabung di Mejiku.id untuk menemukan konten edukasi terbaik untuk buah hati tersayang.",
  level: "Pahlawan Cilik",
  joined: "Bergabung Januari 2026",
  avatar: "/dashboard/profile/avatar.png",
};

const securityItems = [
  {
    title: "Ganti Password",
    desc: "Perbarui password akun untuk keamanan lebih",
    icon: "/dashboard/profil/security-shield.png",
    circleBg: "bg-[#FFF1E6]",
    circleBorder: "border-[#FFB36B]",
  },
  {
    title: "Verifikasi Nomor HP",
    desc: "HP terverifikasi untuk pemulihan akun",
    icon: "/dashboard/profil/security-phone.png",
    circleBg: "bg-[#E7FFF5]",
    circleBorder: "border-[#4ADE80]",
  },
  {
    title: "Verifikasi Email",
    desc: "Email terverifikasi memastikan keamanan akun",
    icon: "/dashboard/profil/security-email.png",
    circleBg: "bg-[#EAF7FF]",
    circleBorder: "border-[#38BDF8]",
  },
  {
    title: "Sesi Login Aktif",
    desc: "Lihat dan kelola semua perangkat yang login",
    icon: "/dashboard/profil/security-globe.png",
    circleBg: "bg-[#F4ECFF]",
    circleBorder: "border-[#A78BFA]",
  },
];

function Icon({ src, alt, className = "h-5 w-5" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`${className} shrink-0 object-contain`}
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}

function ProfileBadge({ icon, text, className, large = false }) {
  return (
    <span
      className={`
        inline-flex shrink-0 items-center rounded-full font-black text-white
        ${
          large
            ? "h-[34px] gap-2 px-5 text-[12px] sm:h-[38px] sm:px-6 sm:text-[14px]"
            : "h-[27px] gap-1.5 px-3 text-[10px] sm:h-[30px] sm:px-3.5 sm:text-[12px]"
        }
        ${className}
      `}
    >
      <Icon
        src={icon}
        alt={text}
        className={
          large ? "h-4 w-4 sm:h-5 sm:w-5" : "h-3.5 w-3.5 sm:h-4 sm:w-4"
        }
      />
      <span className="whitespace-nowrap leading-none">{text}</span>
    </span>
  );
}

function Field({
  label,
  field,
  icon,
  form,
  isEditing,
  onChange,
  type = "text",
  placeholder = "",
  textarea = false,
}) {
  return (
    <div className={textarea ? "sm:col-span-2" : ""}>
      <label className="mb-2 block text-[13px] font-black text-[#111827] sm:text-[15px]">
        {label}
      </label>

      <div
        className={`
          flex w-full gap-3 rounded-[16px] bg-[#F1F1F1]
          px-4 py-3 transition
          ${
            textarea
              ? "min-h-[150px] items-start"
              : "min-h-[52px] items-center"
          }
          ${isEditing ? "ring-2 ring-[#FF7900]/25" : ""}
        `}
      >
        <Icon
          src={icon}
          alt={label}
          className={textarea ? "mt-1 h-5 w-5" : "h-5 w-5"}
        />

        {textarea ? (
          <textarea
            value={form[field] || ""}
            disabled={!isEditing}
            placeholder={placeholder}
            onChange={(e) => onChange(field, e.target.value)}
            className="
              min-h-[125px] w-full resize-none bg-transparent
              text-[13px] font-medium leading-relaxed text-[#111827]
              outline-none placeholder:text-[#9CA3AF]
              disabled:cursor-default
              sm:text-[14px]
            "
          />
        ) : (
          <input
            type={type}
            value={form[field] || ""}
            disabled={!isEditing}
            placeholder={placeholder}
            onChange={(e) => onChange(field, e.target.value)}
            className="
              w-full bg-transparent
              text-[13px] font-medium text-[#111827]
              outline-none placeholder:text-[#9CA3AF]
              disabled:cursor-default
              sm:text-[14px]
            "
          />
        )}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("info");
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(defaultProfile);
  const [backupForm, setBackupForm] = useState(defaultProfile);

  const fileInputRef = useRef(null);

  const profileResult = useProfile();

  const user =
    profileResult?.profile ||
    profileResult?.user ||
    profileResult?.data ||
    {};

  useEffect(() => {
    const savedProfile =
      typeof window !== "undefined"
        ? localStorage.getItem(PROFILE_STORAGE_KEY)
        : null;

    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        const merged = { ...defaultProfile, ...parsed };
        setForm(merged);
        setBackupForm(merged);
        return;
      } catch {
        localStorage.removeItem(PROFILE_STORAGE_KEY);
      }
    }

    const userProfile = {
      nama: user?.nama || user?.name || user?.full_name || defaultProfile.nama,
      email: user?.email || defaultProfile.email,
      phone: user?.phone || user?.no_hp || defaultProfile.phone,
      kota: user?.kota || user?.city || defaultProfile.kota,
      role: user?.role || defaultProfile.role,
      childAge:
        user?.rentang_usia_anak || user?.childAge || defaultProfile.childAge,
      bio: user?.bio || defaultProfile.bio,
      level: user?.level || defaultProfile.level,
      joined: user?.joined || user?.tanggal_bergabung || defaultProfile.joined,
      avatar: user?.avatar_url || user?.avatar || defaultProfile.avatar,
    };

    setForm(userProfile);
    setBackupForm(userProfile);
  }, [user?.email, user?.nama, user?.name, user?.full_name]);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEdit = () => {
    setBackupForm(form);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setForm(backupForm);
    setIsEditing(false);
  };

  const handleSave = () => {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(form));
    window.dispatchEvent(
      new CustomEvent("mejiku-profile-updated", {
        detail: form,
      })
    );
    setBackupForm(form);
    setIsEditing(false);
  };

  const handlePickAvatar = () => {
    if (!isEditing) return;
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        avatar: reader.result,
        avatar_url: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const syncedUser = {
    ...user,
    ...form,
    avatar_url: form.avatar || form.avatar_url || user?.avatar_url,
  };

  return (
    <div className="min-h-screen bg-[#FFFCF7]">
      <DashboardSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={syncedUser}
      />

      <DashboardTopbar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={syncedUser}
      />

      <main
        className="
          min-h-screen
          pt-[58px] sm:pt-[62px]
          lg:pl-[270px] lg:pt-[64px]
        "
      >
        <div
          className="
            mx-auto w-full max-w-[1180px]
            px-3 pb-10 pt-0
            sm:px-6 sm:pt-1
            lg:px-8 lg:pt-1
          "
        >
          <section className="mb-4 sm:mb-5">
            <div className="flex items-center gap-3">
              <Icon
                src="/dashboard/profil/profile-title.png"
                alt="Profil"
                className="h-8 w-8 sm:h-10 sm:w-10"
              />

              <h1 className="text-[24px] font-black leading-tight text-[#111827] sm:text-[34px]">
                Profil Saya
              </h1>
            </div>

            <p className="mt-1 text-[13px] font-semibold text-[#9CA3AF] sm:text-[16px]">
              Kelola informasi akun dan preferensimu
            </p>
          </section>

          <section
            className="
              mb-5 rounded-[28px] border border-[#E5E7EB] bg-white
              px-4 py-5 shadow-sm
              sm:px-7 sm:py-6
              lg:min-h-[255px]
            "
          >
            <div
              className="
                flex flex-col gap-5
                md:flex-row md:items-start md:justify-between
              "
            >
              <div
                className="
                  flex min-w-0 flex-col items-center gap-4
                  sm:flex-row sm:items-start sm:gap-10
                "
              >
                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={handlePickAvatar}
                    className={`
                      relative block rounded-full
                      ${isEditing ? "cursor-pointer" : "cursor-default"}
                    `}
                    aria-label="Ganti foto profil"
                  >
                    <img
                      src={form.avatar || "/dashboard/profile/avatar.png"}
                      alt={form.nama}
                      className="
                        h-[120px] w-[120px] rounded-full
                        border-2 border-[#FFD7B8] object-cover shadow-sm
                        sm:h-[180px] sm:w-[180px]
                      "
                      onError={(e) => {
                        e.currentTarget.src = "/dashboard/profile/avatar.png";
                      }}
                    />

                    <span
                      className="
                        absolute bottom-[12px] right-[6px]
                        flex h-8 w-8 items-center justify-center
                        rounded-full bg-[#FF7900] shadow-md ring-4 ring-white
                        sm:bottom-[22px] sm:right-[10px] sm:h-10 sm:w-10
                      "
                    >
                      <img
                        src="/dashboard/profil/camera.png"
                        alt="Ganti Foto"
                        className="h-4 w-4 object-contain sm:h-5 sm:w-5"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </span>
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </div>

                <div
                  className="
                    flex min-w-0 flex-1 flex-col
                    items-center text-center
                    pt-2
                    sm:items-start sm:text-left
                    sm:pt-[48px]
                    md:pt-[52px]
                    lg:pt-[56px]
                  "
                >
                  <h2
                    className="
                      w-full truncate text-[21px] font-black leading-tight text-[#111827]
                      sm:text-[26px]
                    "
                  >
                    {form.nama}
                  </h2>

                  <p className="mt-1 w-full truncate text-[12px] font-semibold text-[#9CA3AF] sm:text-[14px]">
                    {form.email}
                  </p>

                  <div
                    className="
                      mt-4 flex w-full flex-wrap items-center justify-center gap-2
                      sm:justify-start
                    "
                  >
                    <ProfileBadge
                      icon="/dashboard/hero/cilik.png"
                      text="Pahlawan Cilik"
                      className="bg-[#FF7900]"
                      large
                    />
                  </div>
                </div>
              </div>

              <div
                className="
                  flex shrink-0 justify-center gap-2
                  md:self-start md:pt-[58px]
                  lg:pt-[64px]
                "
              >
                {isEditing ? (
                  <>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="
                        inline-flex h-11 items-center justify-center gap-2 rounded-full
                        border-2 border-[#E5E7EB] bg-white px-5
                        text-[13px] font-black text-[#6B7280]
                        transition active:scale-[0.98]
                        sm:h-12 sm:px-6 sm:text-[15px]
                      "
                    >
                      <Icon
                        src="/dashboard/profil/close.png"
                        alt="Batal"
                        className="h-4 w-4"
                      />
                      Batal
                    </button>

                    <button
                      type="button"
                      onClick={handleSave}
                      className="
                        inline-flex h-11 items-center justify-center gap-2 rounded-full
                        bg-[#FF7900] px-5
                        text-[13px] font-black text-white
                        shadow-sm transition active:scale-[0.98]
                        sm:h-12 sm:px-6 sm:text-[15px]
                      "
                    >
                      <Icon
                        src="/dashboard/profil/save.png"
                        alt="Simpan"
                        className="h-4 w-4"
                      />
                      Simpan
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleEdit}
                    className="
                      inline-flex h-11 min-w-[112px] items-center justify-center gap-2
                      rounded-full border-2 border-[#FFB067] bg-white px-6
                      text-[14px] font-black text-[#FF7900]
                      transition active:scale-[0.98]
                      sm:h-12 sm:min-w-[132px] sm:px-8 sm:text-[16px]
                    "
                  >
                    <Icon
                      src="/dashboard/profil/edit.png"
                      alt="Edit"
                      className="h-4 w-4"
                    />
                    Edit
                  </button>
                )}
              </div>
            </div>
          </section>

          <section
            className="
              overflow-hidden rounded-[26px] border border-[#E5E7EB]
              bg-white shadow-sm
            "
          >
            <div className="grid grid-cols-2 border-b border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => setActiveTab("info")}
                className={`
                  flex h-14 items-center justify-center gap-2
                  border-b-[3px] text-[13px] font-black transition
                  sm:text-[15px]
                  ${
                    activeTab === "info"
                      ? "border-[#FF7900] text-[#FF7900]"
                      : "border-transparent text-[#111827]"
                  }
                `}
              >
                <Icon
                  src="/dashboard/profil/user.png"
                  alt="Info Akun"
                  className="h-4 w-4"
                />
                Info Akun
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("security")}
                className={`
                  flex h-14 items-center justify-center gap-2
                  border-b-[3px] text-[13px] font-black transition
                  sm:text-[15px]
                  ${
                    activeTab === "security"
                      ? "border-[#FF7900] text-[#FF7900]"
                      : "border-transparent text-[#111827]"
                  }
                `}
              >
                <Icon
                  src="/dashboard/profil/lock.png"
                  alt="Keamanan"
                  className="h-4 w-4"
                />
                Keamanan
              </button>
            </div>

            {activeTab === "info" && (
              <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-6">
                <Field
                  label="Nama Lengkap"
                  field="nama"
                  icon="/dashboard/profil/user.png"
                  placeholder="Masukkan nama lengkap"
                  form={form}
                  isEditing={isEditing}
                  onChange={handleChange}
                />

                <Field
                  label="Email"
                  field="email"
                  icon="/dashboard/profil/email.png"
                  type="email"
                  placeholder="Masukkan email"
                  form={form}
                  isEditing={isEditing}
                  onChange={handleChange}
                />

                <Field
                  label="No.HP (WhatsApp)"
                  field="phone"
                  icon="/dashboard/profil/phone.png"
                  placeholder="Masukkan nomor WhatsApp"
                  form={form}
                  isEditing={isEditing}
                  onChange={handleChange}
                />

                <Field
                  label="Kota"
                  field="kota"
                  icon="/dashboard/profil/location.png"
                  placeholder="Masukkan kota"
                  form={form}
                  isEditing={isEditing}
                  onChange={handleChange}
                />

                <Field
                  label="Saya bergabung sebagai"
                  field="role"
                  icon="/dashboard/profil/role.png"
                  placeholder="Contoh: Orang Tua"
                  form={form}
                  isEditing={isEditing}
                  onChange={handleChange}
                />

                <Field
                  label="Rentang Usia Anak"
                  field="childAge"
                  icon="/dashboard/profil/age.png"
                  placeholder="Contoh: 5 - 6 Tahun"
                  form={form}
                  isEditing={isEditing}
                  onChange={handleChange}
                />

                <Field
                  label="Bio Singkat"
                  field="bio"
                  icon="/dashboard/profil/bio.png"
                  textarea
                  placeholder="Tulis bio singkat"
                  form={form}
                  isEditing={isEditing}
                  onChange={handleChange}
                />
              </div>
            )}

            {activeTab === "security" && (
              <div className="p-4 sm:p-6">
                <div className="space-y-4">
                  {securityItems.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      className="
                        flex w-full items-center gap-4 rounded-[24px]
                        border border-[#E5E7EB] bg-white
                        px-4 py-4 text-left transition
                        hover:border-[#FFD7B8] hover:bg-[#FFFCF7]
                        active:scale-[0.99]
                        sm:px-6 sm:py-5
                      "
                    >
                      <span
                        className={`
                          flex h-[54px] w-[54px] shrink-0 items-center justify-center
                          rounded-full border-2 shadow-sm
                          sm:h-[62px] sm:w-[62px]
                          ${item.circleBg}
                          ${item.circleBorder}
                        `}
                      >
                        <img
                          src={item.icon}
                          alt={item.title}
                          className="h-7 w-7 object-contain sm:h-8 sm:w-8"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-black text-[#111827] sm:text-[17px]">
                          {item.title}
                        </span>

                        <span className="mt-1 block text-[12px] font-semibold leading-relaxed text-[#B0B0B0] sm:text-[14px]">
                          {item.desc}
                        </span>
                      </span>

                      <span
                        className="
                          hidden h-9 w-9 shrink-0 items-center justify-center
                          rounded-full bg-[#F3F4F6] text-[18px] font-black text-[#9CA3AF]
                          sm:flex
                        "
                      >
                        ›
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-7 border-t border-[#E5E7EB] pt-5">
                  <p className="mb-4 text-[14px] font-bold text-[#F05B68] sm:text-[17px]">
                    Zona Berbahaya
                  </p>

                  <button
                    type="button"
                    className="
                      flex h-14 w-full items-center justify-center rounded-full
                      border-2 border-[#F05B68] bg-white
                      text-[16px] font-black text-[#F05B68]
                      transition active:scale-[0.98]
                      sm:h-16 sm:text-[21px]
                    "
                  >
                    Hapus Akun Saya
                  </button>

                  <p className="mt-3 text-center text-[13px] font-semibold text-[#B0B0B0] sm:text-[16px]">
                    Tindakan ini tidak dapat dibatalkan
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}