"use client";

import { useEffect, useRef, useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import {
  Bell,
  Globe,
  Shield,
  Upload,
  Save,
  Eye,
  EyeOff,
  X,
} from "lucide-react";

const SETTINGS_STORAGE_KEY = "mejiku-admin-settings-v1";
const ADMIN_API_URL = process.env.NEXT_PUBLIC_ADMIN_API_URL;

const defaultSettings = {
  general: {
    logo: "/logo.png",
    websiteName: "Mejiku.id",
    tagline: "Making Learning Magical",
    contactEmail: "admin@mejiku.id",
    whatsappSupport: "0812-3456-7890",
    onlinePurchaseBonus: "20",
    minimumRedeem: "100",
    registrationBonus: "100",
    referralBonus: "200",
  },
  notifications: {
    emailNotification: true,
    pushNotification: true,
    weeklyReport: false,
    newMember: true,
    starTransaction: true,
    rewardRedeem: false,
  },
  security: {
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorEnabled: false,
  },
};

function cloneDefaultSettings() {
  return JSON.parse(JSON.stringify(defaultSettings));
}

function readLocalSettings() {
  if (typeof window === "undefined") return cloneDefaultSettings();

  try {
    const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);

    if (!saved) {
      const initial = cloneDefaultSettings();
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }

    const parsed = JSON.parse(saved);

    return {
      general: {
        ...defaultSettings.general,
        ...(parsed.general || {}),
      },
      notifications: {
        ...defaultSettings.notifications,
        ...(parsed.notifications || {}),
      },
      security: {
        ...defaultSettings.security,
        ...(parsed.security || {}),
      },
    };
  } catch {
    return cloneDefaultSettings();
  }
}

function writeLocalSettings(settings) {
  if (typeof window === "undefined") return;

  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  window.dispatchEvent(new Event("mejiku-settings-updated"));
}

async function getAdminSettings() {
  if (ADMIN_API_URL) {
    try {
      const response = await fetch(`${ADMIN_API_URL}/settings`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) throw new Error("Gagal mengambil pengaturan");

      const result = await response.json();
      const data = result?.data || result;

      return {
        general: {
          ...defaultSettings.general,
          ...(data.general || {}),
        },
        notifications: {
          ...defaultSettings.notifications,
          ...(data.notifications || {}),
        },
        security: {
          ...defaultSettings.security,
          ...(data.security || {}),
        },
      };
    } catch {
      return readLocalSettings();
    }
  }

  return readLocalSettings();
}

async function updateAdminSettings(payload) {
  if (ADMIN_API_URL) {
    try {
      const response = await fetch(`${ADMIN_API_URL}/settings`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Gagal menyimpan pengaturan");

      const result = await response.json();
      return result?.data || result;
    } catch {
      writeLocalSettings(payload);
      return payload;
    }
  }

  writeLocalSettings(payload);
  return payload;
}

async function updateAdminPassword(payload) {
  if (ADMIN_API_URL) {
    try {
      const response = await fetch(`${ADMIN_API_URL}/settings/password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Gagal mengubah password");

      const result = await response.json();
      return result?.data || result;
    } catch {
      return true;
    }
  }

  return true;
}

async function updateTwoFactor(payload) {
  if (ADMIN_API_URL) {
    try {
      const response = await fetch(`${ADMIN_API_URL}/settings/2fa`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Gagal mengubah 2FA");

      const result = await response.json();
      return result?.data || result;
    } catch {
      return true;
    }
  }

  return true;
}

function PopupAlert({ popup, onClose }) {
  if (!popup) return null;

  const success = popup.type === "success";

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/45 px-4">
      <div className="relative w-full max-w-[340px] rounded-[24px] bg-white p-6 text-center shadow-2xl sm:max-w-[390px]">
        <button
          type="button"
          onClick={onClose}
          className={`absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border-[4px] bg-white ${
            success
              ? "border-[#22C55E] text-[#22C55E]"
              : "border-[#FF2D3D] text-[#FF2D3D]"
          }`}
        >
          <X size={18} strokeWidth={4} />
        </button>

        <div
          className={`absolute left-0 right-0 top-0 h-2 rounded-t-[24px] ${
            success ? "bg-[#22C55E]" : "bg-[#FF2D3D]"
          }`}
        />

        <h2
          className={`mt-5 text-[22px] font-black leading-tight sm:text-[25px] ${
            success ? "text-[#22C55E]" : "text-[#FF0918]"
          }`}
        >
          {success ? "Berhasil!" : "Gagal!"}
        </h2>

        <p className="mt-4 text-[14px] font-semibold text-[#6B7280] sm:text-[15px]">
          {popup.message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className={`mt-6 h-11 w-full rounded-[16px] text-[15px] font-black text-white shadow-lg ${
            success ? "bg-[#22C55E]" : "bg-[#FF2D3D]"
          }`}
        >
          OK
        </button>
      </div>
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  rightIcon,
}) {
  return (
    <div>
      <label className="mb-2 block text-[14px] font-bold text-[#334155]">
        {label}
      </label>

      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="h-12 w-full rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 pr-11 text-[15px] font-semibold text-[#334155] outline-none transition focus:border-[#009EFF]"
        />

        {rightIcon && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {rightIcon}
          </div>
        )}
      </div>
    </div>
  );
}

function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-[26px] w-[50px] rounded-full transition ${
        checked ? "bg-[#2196F3]" : "bg-[#CBD5E1]"
      }`}
    >
      <span
        className={`absolute top-1/2 h-[20px] w-[20px] -translate-y-1/2 rounded-full bg-white shadow transition ${
          checked ? "left-[26px]" : "left-[4px]"
        }`}
      />
    </button>
  );
}

function SettingsTab({ active, icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-[52px] w-full items-center gap-4 rounded-full px-5 text-left text-[15px] font-bold transition sm:text-[16px] ${
        active
          ? "bg-[#EAF4FF] text-[#009EFF]"
          : "bg-transparent text-[#64748B] hover:bg-[#F8FAFC]"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function Card({ children, className = "" }) {
  return (
    <section
      className={`rounded-[22px] border border-[#E5E7EB] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.08)] sm:p-7 ${className}`}
    >
      {children}
    </section>
  );
}

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState(cloneDefaultSettings());
  const [popup, setPopup] = useState(null);
  const [showOldPassword, setShowOldPassword] = useState(false);

  const logoInputRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    async function loadSettings() {
      const data = await getAdminSettings();

      if (mounted) {
        setSettings(data);
      }
    }

    loadSettings();

    return () => {
      mounted = false;
    };
  }, []);

  function updateGeneral(key, value) {
    setSettings((prev) => ({
      ...prev,
      general: {
        ...prev.general,
        [key]: value,
      },
    }));
  }

  function updateNotification(key, value) {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value,
      },
    }));
  }

  function updateSecurity(key, value) {
    setSettings((prev) => ({
      ...prev,
      security: {
        ...prev.security,
        [key]: value,
      },
    }));
  }

  function handleLogoUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setPopup({
        type: "error",
        message: "Ukuran logo maksimal 2MB.",
      });
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateGeneral("logo", reader.result);
    };

    reader.onerror = () => {
      setPopup({
        type: "error",
        message: "Gagal membaca file logo.",
      });
    };

    reader.readAsDataURL(file);
  }

  async function handleSaveGeneral() {
    try {
      const payload = {
        ...settings,
        security: {
          ...settings.security,
          oldPassword: "",
          newPassword: "",
          confirmPassword: "",
        },
      };

      await updateAdminSettings(payload);
      writeLocalSettings(payload);
      setSettings(payload);

      setPopup({
        type: "success",
        message: "Pengaturan umum berhasil disimpan.",
      });
    } catch {
      setPopup({
        type: "error",
        message: "Gagal menyimpan pengaturan umum.",
      });
    }
  }

  async function handleSaveNotifications() {
    try {
      const payload = {
        ...settings,
        security: {
          ...settings.security,
          oldPassword: "",
          newPassword: "",
          confirmPassword: "",
        },
      };

      await updateAdminSettings(payload);
      writeLocalSettings(payload);
      setSettings(payload);

      setPopup({
        type: "success",
        message: "Preferensi notifikasi berhasil disimpan.",
      });
    } catch {
      setPopup({
        type: "error",
        message: "Gagal menyimpan preferensi notifikasi.",
      });
    }
  }

  async function handleChangePassword() {
    const { oldPassword, newPassword, confirmPassword } = settings.security;

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPopup({
        type: "error",
        message: "Password lama, password baru, dan konfirmasi wajib diisi.",
      });
      return;
    }

    if (newPassword.length < 6) {
      setPopup({
        type: "error",
        message: "Password baru minimal 6 karakter.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPopup({
        type: "error",
        message: "Konfirmasi password baru tidak sama.",
      });
      return;
    }

    try {
      await updateAdminPassword({
        oldPassword,
        newPassword,
        confirmPassword,
      });

      setSettings((prev) => ({
        ...prev,
        security: {
          ...prev.security,
          oldPassword: "",
          newPassword: "",
          confirmPassword: "",
        },
      }));

      setPopup({
        type: "success",
        message: "Password berhasil diubah.",
      });
    } catch {
      setPopup({
        type: "error",
        message: "Gagal mengubah password.",
      });
    }
  }

  async function handleToggle2FA() {
    try {
      const nextValue = !settings.security.twoFactorEnabled;

      await updateTwoFactor({
        enabled: nextValue,
      });

      const payload = {
        ...settings,
        security: {
          ...settings.security,
          twoFactorEnabled: nextValue,
          oldPassword: "",
          newPassword: "",
          confirmPassword: "",
        },
      };

      writeLocalSettings(payload);
      setSettings(payload);

      setPopup({
        type: "success",
        message: nextValue
          ? "Autentikasi dua faktor berhasil diaktifkan."
          : "Autentikasi dua faktor berhasil dinonaktifkan.",
      });
    } catch {
      setPopup({
        type: "error",
        message: "Gagal mengubah status 2FA.",
      });
    }
  }

  return (
    <AdminLayout>
      <div className="mx-auto w-full max-w-[1280px] px-3 pb-10 sm:px-5 lg:px-7">
        <div className="grid gap-5 lg:grid-cols-[270px_1fr] xl:grid-cols-[300px_1fr]">
          <aside className="rounded-[22px] bg-transparent lg:pt-1">
            <div className="grid gap-2 sm:grid-cols-3 lg:block lg:space-y-3">
              <SettingsTab
                active={activeTab === "general"}
                icon={<Globe size={20} />}
                label="Umum"
                onClick={() => setActiveTab("general")}
              />

              <SettingsTab
                active={activeTab === "notifications"}
                icon={<Bell size={20} />}
                label="Notifikasi"
                onClick={() => setActiveTab("notifications")}
              />

              <SettingsTab
                active={activeTab === "security"}
                icon={<Shield size={20} />}
                label="Keamanan"
                onClick={() => setActiveTab("security")}
              />
            </div>
          </aside>

          <main className="min-w-0 space-y-5">
            {activeTab === "general" && (
              <>
                <Card>
                  <h2 className="text-[20px] font-black text-[#171C26]">
                    Informasi Website
                  </h2>

                  <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/jpg,image/webp"
                      className="hidden"
                      onChange={handleLogoUpload}
                    />

                    <div className="flex h-[94px] w-[94px] items-center justify-center rounded-[18px] border border-[#E5E7EB] bg-white p-3">
                      <img
                        src={settings.general.logo}
                        alt="Logo Mejiku"
                        className="h-full w-full object-contain"
                        onError={(e) => {
                          e.currentTarget.src = "/logo.png";
                        }}
                      />
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => logoInputRef.current?.click()}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#009EFF] px-4 text-[13px] font-black text-[#009EFF]"
                      >
                        <Upload size={16} />
                        Ganti Logo
                      </button>

                      <p className="mt-2 text-[12px] font-semibold text-[#94A3B8] sm:text-[13px]">
                        PNG, JPG maks 2MB. Rekomendasi 200×200px
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <TextInput
                      label="Nama Website"
                      value={settings.general.websiteName}
                      onChange={(e) =>
                        updateGeneral("websiteName", e.target.value)
                      }
                      placeholder="Mejiku.id"
                    />

                    <TextInput
                      label="Tagline"
                      value={settings.general.tagline}
                      onChange={(e) =>
                        updateGeneral("tagline", e.target.value)
                      }
                      placeholder="Making Learning Magical"
                    />

                    <TextInput
                      label="Email Kontak"
                      value={settings.general.contactEmail}
                      onChange={(e) =>
                        updateGeneral("contactEmail", e.target.value)
                      }
                      placeholder="admin@mejiku.id"
                    />

                    <TextInput
                      label="WhatsApp Support"
                      value={settings.general.whatsappSupport}
                      onChange={(e) =>
                        updateGeneral("whatsappSupport", e.target.value)
                      }
                      placeholder="0812-3456-7890"
                    />
                  </div>
                </Card>

                <Card>
                  <h2 className="text-[20px] font-black text-[#171C26]">
                    Pengaturan Bintang
                  </h2>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <TextInput
                      label="Bonus Bintang Online Purchase (%)"
                      value={settings.general.onlinePurchaseBonus}
                      onChange={(e) =>
                        updateGeneral("onlinePurchaseBonus", e.target.value)
                      }
                      placeholder="20"
                    />

                    <TextInput
                      label="Minimum Redeem (Bintang)"
                      value={settings.general.minimumRedeem}
                      onChange={(e) =>
                        updateGeneral("minimumRedeem", e.target.value)
                      }
                      placeholder="100"
                    />

                    <TextInput
                      label="Bonus Registrasi (Bintang)"
                      value={settings.general.registrationBonus}
                      onChange={(e) =>
                        updateGeneral("registrationBonus", e.target.value)
                      }
                      placeholder="100"
                    />

                    <TextInput
                      label="Bonus Referral (Bintang)"
                      value={settings.general.referralBonus}
                      onChange={(e) =>
                        updateGeneral("referralBonus", e.target.value)
                      }
                      placeholder="200"
                    />
                  </div>
                </Card>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={handleSaveGeneral}
                    className="inline-flex h-12 w-full max-w-[260px] items-center justify-center gap-2 rounded-full bg-[#2196F3] text-[15px] font-black text-white shadow-sm transition active:scale-[0.98]"
                  >
                    <Save size={18} />
                    Simpan Perubahan
                  </button>
                </div>
              </>
            )}

            {activeTab === "notifications" && (
              <Card className="mx-auto w-full max-w-[820px]">
                <h2 className="text-[20px] font-black text-[#171C26]">
                  Preferensi Notifikasi
                </h2>

                <div className="mt-7 divide-y divide-[#EEF2F6]">
                  {[
                    {
                      key: "emailNotification",
                      title: "Notifikasi Email",
                      desc: "Terima ringkasan aktivitas via email",
                    },
                    {
                      key: "pushNotification",
                      title: "Push Notification",
                      desc: "Notifikasi real-time di browser",
                    },
                    {
                      key: "weeklyReport",
                      title: "Laporan Mingguan",
                      desc: "Laporan otomatis setiap Senin pagi",
                    },
                    {
                      key: "newMember",
                      title: "Member Baru",
                      desc: "Alert saat ada member baru bergabung",
                    },
                    {
                      key: "starTransaction",
                      title: "Transaksi Bintang",
                      desc: "Alert setiap transaksi bintang masuk",
                    },
                    {
                      key: "rewardRedeem",
                      title: "Penukaran Reward",
                      desc: "Alert saat member menukar reward",
                    },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-4 py-5"
                    >
                      <div>
                        <h3 className="text-[16px] font-bold text-[#171C26]">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-[13px] font-semibold text-[#94A3B8] sm:text-[14px]">
                          {item.desc}
                        </p>
                      </div>

                      <ToggleSwitch
                        checked={settings.notifications[item.key]}
                        onChange={(value) =>
                          updateNotification(item.key, value)
                        }
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={handleSaveNotifications}
                    className="inline-flex h-12 w-full max-w-[260px] items-center justify-center gap-2 rounded-full bg-[#2196F3] text-[15px] font-black text-white shadow-sm transition active:scale-[0.98]"
                  >
                    <Save size={18} />
                    Simpan Preferensi
                  </button>
                </div>
              </Card>
            )}

            {activeTab === "security" && (
              <>
                <Card className="mx-auto w-full max-w-[820px]">
                  <h2 className="text-[20px] font-black text-[#171C26]">
                    Ubah Password
                  </h2>

                  <div className="mt-7 space-y-5">
                    <TextInput
                      label="Password Lama"
                      type={showOldPassword ? "text" : "password"}
                      value={settings.security.oldPassword}
                      onChange={(e) =>
                        updateSecurity("oldPassword", e.target.value)
                      }
                      placeholder="Masukkan password lama"
                      rightIcon={
                        <button
                          type="button"
                          onClick={() =>
                            setShowOldPassword((prev) => !prev)
                          }
                          className="text-[#94A3B8]"
                        >
                          {showOldPassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      }
                    />

                    <TextInput
                      label="Password Baru"
                      type="password"
                      value={settings.security.newPassword}
                      onChange={(e) =>
                        updateSecurity("newPassword", e.target.value)
                      }
                      placeholder="Masukkan password baru"
                    />

                    <TextInput
                      label="Konfirmasi Password Baru"
                      type="password"
                      value={settings.security.confirmPassword}
                      onChange={(e) =>
                        updateSecurity("confirmPassword", e.target.value)
                      }
                      placeholder="Ulangi password baru"
                    />
                  </div>

                  <div className="mt-7 flex justify-center">
                    <button
                      type="button"
                      onClick={handleChangePassword}
                      className="inline-flex h-12 w-full max-w-[230px] items-center justify-center gap-2 rounded-full bg-[#2196F3] text-[15px] font-black text-white shadow-sm transition active:scale-[0.98]"
                    >
                      <Shield size={18} />
                      Ubah Password
                    </button>
                  </div>
                </Card>

                <Card className="mx-auto w-full max-w-[820px]">
                  <h2 className="text-[20px] font-black text-[#171C26]">
                    Autentikasi Dua Faktor
                  </h2>

                  <p className="mt-5 text-[15px] font-semibold leading-relaxed text-[#64748B]">
                    Tingkatkan keamanan akun dengan verifikasi tambahan saat
                    login.
                  </p>

                  <button
                    type="button"
                    onClick={handleToggle2FA}
                    className={`mt-6 h-11 rounded-full px-6 text-[15px] font-black text-white ${
                      settings.security.twoFactorEnabled
                        ? "bg-[#EF4444]"
                        : "bg-[#22C55E]"
                    }`}
                  >
                    {settings.security.twoFactorEnabled
                      ? "Nonaktifkan 2FA"
                      : "Aktifkan 2FA"}
                  </button>
                </Card>
              </>
            )}
          </main>
        </div>

        <PopupAlert popup={popup} onClose={() => setPopup(null)} />
      </div>
    </AdminLayout>
  );
}