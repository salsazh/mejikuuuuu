"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import {
  createAdminReward,
  editAdminReward,
  getAdminRewards,
  removeAdminReward,
} from "@/lib/admin/adminRewardApi";
import {
  formatNumber,
  getRewardStats,
} from "@/lib/admin/adminRewardData";
import {
  ArrowLeft,
  CheckSquare,
  Edit3,
  Gift,
  ImageUp,
  Package,
  Plus,
  RefreshCcw,
  Save,
  Star,
  Trash2,
  X,
} from "lucide-react";

const filterTabs = ["Semua", "Voucher", "Digital", "Fisik"];

const rewardTypes = [
  { value: "Voucher", icon: "🎟️" },
  { value: "Digital", icon: "💻" },
  { value: "Fisik", icon: "📦" },
];

const levelOptions = [
  { value: "Tunas", color: "#0EA5F5", bg: "#EEF7FF" },
  { value: "Bintang Cilik", color: "#D97706", bg: "#FFFBEA" },
  { value: "Penjelajah", color: "#FF6B00", bg: "#FFF7EF" },
  { value: "Penjelajah Sejati", color: "#16A34A", bg: "#F0FDF4" },
  { value: "Penjelajah Ajaib", color: "#8B3BEA", bg: "#FAF5FF" },
];

const themeOptions = [
  { color: "#1EA0FF", bg: "#EEF7FF" },
  { color: "#FF6B00", bg: "#FFF7EF" },
  { color: "#FFC328", bg: "#FFFBEB" },
  { color: "#22C55E", bg: "#ECFDF5" },
  { color: "#A855F7", bg: "#FAF5FF" },
  { color: "#EC4899", bg: "#FDF2F8" },
  { color: "#0EA5F5", bg: "#ECF8FF" },
  { color: "#64748B", bg: "#F8FAFC" },
];

const emptyForm = {
  name: "",
  description: "",
  type: "Voucher",
  quantityUnit: "",
  terms: "",
  cost: "",
  stock: "",
  unlimitedStock: false,
  minLevel: "",
  expiryDate: "",
  noExpiry: false,
  status: "Aktif",
  themeColor: "#1EA0FF",
  themeBg: "#EEF7FF",
  imageData: "",
  imageKind: "discount",
};

export default function AdminRewardPage() {
  const [rewards, setRewards] = useState([]);
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingReward, setEditingReward] = useState(null);
  const [popup, setPopup] = useState(null);

  const loadRewards = async () => {
    setLoading(true);
    const result = await getAdminRewards();
    setRewards(result);
    setLoading(false);
  };

  useEffect(() => {
    loadRewards();

    const syncRewards = () => {
      loadRewards();
    };

    window.addEventListener("storage", syncRewards);
    window.addEventListener("mejiku-admin-rewards-updated", syncRewards);

    return () => {
      window.removeEventListener("storage", syncRewards);
      window.removeEventListener("mejiku-admin-rewards-updated", syncRewards);
    };
  }, []);

  const stats = useMemo(() => getRewardStats(rewards), [rewards]);

  const filteredRewards = useMemo(() => {
    if (activeFilter === "Semua") return rewards;
    return rewards.filter((reward) => reward.type === activeFilter);
  }, [activeFilter, rewards]);

  const handleOpenCreate = () => {
    setEditingReward(null);
    setShowForm(true);
  };

  const handleOpenEdit = (reward) => {
    setEditingReward(reward);
    setShowForm(true);
  };

  const handleDelete = async (rewardId) => {
    const confirmDelete = window.confirm("Hapus reward ini?");

    if (!confirmDelete) return;

    try {
      await removeAdminReward(rewardId);
      await loadRewards();

      setPopup({
        type: "success",
        title: "Berhasil menyimpan Data!",
        message: "Data reward berhasil dihapus.",
      });
    } catch {
      setPopup({
        type: "error",
        title: "Gagal Menyimpan Data!",
        message: "Terjadi kesalahan saat menghapus data.",
      });
    }
  };

  const handleSaveReward = async (payload) => {
    try {
      if (editingReward) {
        await editAdminReward(editingReward.id, payload);
      } else {
        await createAdminReward(payload);
      }

      await loadRewards();
      setShowForm(false);
      setEditingReward(null);

      setPopup({
        type: "success",
        title: "Berhasil menyimpan Data!",
        message: editingReward
          ? "Berhasil menyimpan perubahan reward."
          : "Berhasil menyimpan reward baru.",
      });
    } catch {
      setPopup({
        type: "error",
        title: "Gagal Menyimpan Data!",
        message: "Terjadi kesalahan saat menyimpan data.",
      });
    }
  };

  return (
    <AdminLayout>
      <div className="mx-auto w-full max-w-[1280px] space-y-5 sm:space-y-6">
        <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <SummaryCard
            icon="🎁"
            title="Total Reward"
            value={formatNumber(stats.totalReward)}
            color="orange"
          />

          <SummaryCard
            icon={<RefreshCcw size={24} />}
            title="Total Ditukar"
            value={formatNumber(stats.totalExchanged)}
            color="blue"
          />

          <SummaryCard
            icon={<CheckSquare size={24} />}
            title="Reward Aktif"
            value={formatNumber(stats.activeReward)}
            color="green"
          />

          <SummaryCard
            icon="⚠️"
            title="Stok Hampir Habis"
            value={formatNumber(stats.lowStock)}
            color="red"
          />
        </section>

        <section className="overflow-hidden rounded-[22px] border border-[#E5EAF1] bg-white shadow-sm sm:rounded-[24px]">
          <div className="flex flex-col gap-4 border-b border-[#EEF2F6] px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <h2 className="text-[20px] font-black text-[#171C26] sm:text-[22px]">
              Daftar Reward
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {filterTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`h-9 rounded-full px-4 text-[13px] font-black transition active:scale-[0.98] sm:text-[14px] ${
                      activeFilter === tab
                        ? "bg-[#0EA5F5] text-white"
                        : "bg-[#F6F9FC] text-[#64748B]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleOpenCreate}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-5 text-[14px] font-black text-white shadow-sm transition active:scale-[0.98]"
              >
                <Plus size={18} />
                Tambah Reward
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-8">
            {loading ? (
              <div className="py-10 text-center text-[14px] font-bold text-[#64748B]">
                Memuat reward...
              </div>
            ) : null}

            {!loading && filteredRewards.length === 0 ? (
              <div className="py-10 text-center text-[14px] font-bold text-[#64748B]">
                Data reward tidak ditemukan.
              </div>
            ) : null}

            {!loading && filteredRewards.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredRewards.map((reward) => (
                  <RewardCard
                    key={reward.id}
                    reward={reward}
                    onEdit={() => handleOpenEdit(reward)}
                    onDelete={() => handleDelete(reward.id)}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {showForm ? (
          <RewardFormModal
            reward={editingReward}
            onClose={() => {
              setShowForm(false);
              setEditingReward(null);
            }}
            onSubmit={handleSaveReward}
            onError={() =>
              setPopup({
                type: "error",
                title: "Gagal Menyimpan Data!",
                message: "Lengkapi semua data wajib terlebih dahulu.",
              })
            }
          />
        ) : null}

        {popup ? (
          <SavePopup
            type={popup.type}
            title={popup.title}
            message={popup.message}
            onClose={() => setPopup(null)}
          />
        ) : null}
      </div>
    </AdminLayout>
  );
}

function SummaryCard({ icon, title, value, color }) {
  const styleMap = {
    orange: {
      icon: "bg-[#FFF0E5] text-[#FF6B00]",
      badge: "bg-[#FFF0E5] text-[#FF6B00]",
    },
    blue: {
      icon: "bg-[#E4F5FF] text-[#0EA5F5]",
      badge: "bg-[#E4F5FF] text-[#0EA5F5]",
    },
    green: {
      icon: "bg-[#EAFBF1] text-[#16A34A]",
      badge: "bg-[#EAFBF1] text-[#16A34A]",
    },
    red: {
      icon: "bg-[#FFF5D6] text-[#F59E0B]",
      badge: "bg-[#FEECEC] text-[#EF4444]",
    },
  };

  return (
    <article className="rounded-[18px] border border-[#E5EAF1] bg-white p-4 shadow-sm sm:rounded-[20px] sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl text-[22px] sm:h-11 sm:w-11 ${
            styleMap[color].icon
          }`}
        >
          {icon}
        </span>

        <span
          className={`rounded-full px-3 py-2 text-[11px] font-black leading-none sm:px-4 sm:text-[13px] ${
            styleMap[color].badge
          }`}
        >
          {title}
        </span>
      </div>

      <p className="text-[26px] font-black leading-none text-[#171C26] sm:text-[30px]">
        {value}
      </p>
    </article>
  );
}

function RewardCard({ reward, onEdit, onDelete }) {
  const typeStyle = getTypeStyle(reward.type);
  const minLevelStyle = getLevelStyle(reward.minLevel);

  return (
    <article className="overflow-hidden rounded-[24px] border border-[#E5EAF1] bg-white shadow-sm">
      <RewardImage reward={reward} />

      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-[18px] font-black leading-tight text-[#171C26]">
            {reward.name}
          </h3>

          <span
            className="mt-2 inline-flex rounded-full px-3 py-1 text-[13px] font-black"
            style={{
              backgroundColor: typeStyle.bg,
              color: typeStyle.color,
            }}
          >
            {reward.type}
          </span>
        </div>

        <div className="space-y-2 text-[14px] font-semibold text-[#64748B]">
          <InfoLine
            label="Biaya Tukar"
            value={
              <span className="inline-flex items-center gap-1 font-black text-[#171C26]">
                <Star size={15} fill="#FFC328" className="text-[#FFC328]" />
                {formatNumber(reward.cost)}
              </span>
            }
          />

          <InfoLine
            label="Sudah ditukar"
            value={`${formatNumber(reward.exchanged)}×`}
          />

          <InfoLine
            label="Stok"
            value={reward.unlimitedStock ? "Unlimited" : formatNumber(reward.stock)}
          />

          <InfoLine
            label="Min. Level"
            value={
              <span
                className="font-black"
                style={{
                  color: minLevelStyle.color,
                }}
              >
                {reward.minLevel}
              </span>
            }
          />
        </div>

        <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#E5EAF1] text-[14px] font-black text-[#64748B]"
          >
            <Edit3 size={16} />
            Edit
          </button>

          <button
            type="button"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full text-[14px] font-black text-white"
            style={{
              backgroundColor: reward.themeColor,
            }}
          >
            <Gift size={16} />
            Detail
          </button>

          <button
            type="button"
            onClick={onDelete}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAF1] text-[#94A3B8]"
            title="Hapus"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

function RewardImage({ reward }) {
  if (reward.imageData) {
    return (
      <div
        className="flex aspect-[1.24/1] items-center justify-center p-5"
        style={{ backgroundColor: reward.themeBg }}
      >
        <img
          src={reward.imageData}
          alt={reward.name}
          className="h-full w-full rounded-[20px] object-cover"
        />
      </div>
    );
  }

  const labelMap = {
    discount: {
      title: "15%",
      subtitle: "Voucher Diskon",
      icon: "🎟️",
    },
    shipping: {
      title: "Gratis Ongkir",
      subtitle: "Voucher Pengiriman",
      icon: "🚚",
    },
    merch: {
      title: "Merchandise",
      subtitle: "Eksklusif Mejiku",
      icon: "👕",
    },
    digital: {
      title: "Digital",
      subtitle: "Print & Play",
      icon: "💻",
    },
    bonus: {
      title: "Bonus",
      subtitle: "Bintang Member",
      icon: "⭐",
    },
  };

  const data = labelMap[reward.imageKind] || labelMap.discount;

  return (
    <div
      className="flex aspect-[1.24/1] items-center justify-center p-5"
      style={{ backgroundColor: reward.themeBg }}
    >
      <div
        className="flex h-full w-full flex-col items-center justify-center rounded-[20px] border border-white/70 px-5 text-center shadow-sm"
        style={{
          background: `linear-gradient(135deg, ${reward.themeColor}, #FF9A3D)`,
        }}
      >
        <p className="text-[34px] font-black leading-none text-white">
          {data.icon}
        </p>

        <p className="mt-3 text-[28px] font-black leading-tight text-white">
          {data.title}
        </p>

        <p className="mt-2 rounded-full bg-white px-4 py-1 text-[13px] font-black uppercase tracking-wide"
          style={{ color: reward.themeColor }}
        >
          {data.subtitle}
        </p>

        <p className="mt-4 text-[12px] font-black text-white/90">
          Kode: MJK-XXXXXXX
        </p>
      </div>
    </div>
  );
}

function InfoLine({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span>{label}</span>
      <span className="font-black text-[#171C26]">{value}</span>
    </div>
  );
}

function RewardFormModal({ reward, onClose, onSubmit, onError }) {
  const isEdit = Boolean(reward);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    ...emptyForm,
    ...(reward || {}),
    name: reward?.name || "",
    description: reward?.description || "",
    type: reward?.type || "Voucher",
    quantityUnit: reward?.quantityUnit || "",
    terms: reward?.terms || "",
    cost: reward?.cost ?? "",
    stock: reward?.stock ?? "",
    unlimitedStock: reward?.unlimitedStock || false,
    minLevel: reward?.minLevel || "",
    expiryDate: reward?.expiryDate || "",
    noExpiry: reward?.noExpiry || false,
    status: reward?.status || "Aktif",
    themeColor: reward?.themeColor || "#1EA0FF",
    themeBg: reward?.themeBg || "#EEF7FF",
    imageData: reward?.imageData || "",
    imageKind: reward?.imageKind || "discount",
  });

  const [levelOpen, setLevelOpen] = useState(false);

  const selectedLevel = getLevelStyle(form.minLevel);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleThemeSelect = (item) => {
    setForm((prev) => ({
      ...prev,
      themeColor: item.color,
      themeBg: item.bg,
    }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      onError();
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      handleChange("imageData", String(reader.result || ""));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.type ||
      !form.cost ||
      !form.minLevel ||
      (!form.unlimitedStock && form.stock === "") ||
      (!form.noExpiry && !form.expiryDate.trim())
    ) {
      onError();
      return;
    }

    onSubmit({
      ...form,
      cost: Number(form.cost || 0),
      stock: form.unlimitedStock ? 0 : Number(form.stock || 0),
      exchanged: Number(form.exchanged || 0),
      quantityUnit:
        form.quantityUnit ||
        (form.type === "Fisik"
          ? "1 produk per penukaran"
          : form.type === "Digital"
            ? "1 set file digital"
            : "1 voucher per penukaran"),
      status: form.status || "Aktif",
    });
  };

  return (
    <div className="fixed inset-0 z-[1400] overflow-y-auto bg-black/80 px-3 py-4 sm:px-5">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={onClose}
              className="mt-1 text-[#94A3B8]"
              title="Kembali"
            >
              <ArrowLeft size={22} />
            </button>

            <div>
              <h2 className="text-[22px] font-black leading-tight text-white sm:text-[28px]">
                {isEdit ? `Edit Reward - ${reward.name}` : "Tambah Reward Baru"}
              </h2>

              <p className="mt-1 text-[14px] font-bold text-[#94A3B8] sm:text-[16px]">
                {isEdit
                  ? "Perbarui informasi reward yang sudah ada"
                  : "Isi informasi reward yang akan ditambahkan"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white px-5 text-[14px] font-black text-white"
            >
              <X size={17} />
              Batal
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-5 text-[14px] font-black text-white"
            >
              <Save size={17} />
              {isEdit ? "Simpan Perubahan" : "Simpan Reward"}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_330px]">
          <div className="space-y-5">
            <FormCard title="Informasi Dasar">
              <FormInput
                label="Nama Reward"
                required
                value={form.name}
                placeholder="contoh: Voucher Diskon 10%"
                onChange={(value) => handleChange("name", value)}
              />

              <FormTextarea
                label="Deskripsi Reward"
                required
                value={form.description}
                placeholder="Jelaskan keuntungan reward ini bagi member..."
                onChange={(value) => handleChange("description", value)}
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <FormLabel required>Tipe Reward</FormLabel>

                  <div className="flex flex-wrap gap-2">
                    {rewardTypes.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => handleChange("type", item.value)}
                        className={`h-10 rounded-full border px-4 text-[14px] font-black ${
                          form.type === item.value
                            ? "border-[#0EA5F5] bg-[#EAF6FF] text-[#0EA5F5]"
                            : "border-[#E5EAF1] bg-white text-[#64748B]"
                        }`}
                      >
                        {item.icon} {item.value}
                      </button>
                    ))}
                  </div>
                </div>

                <FormInput
                  label="Kuantitas / Satuan"
                  value={form.quantityUnit}
                  placeholder="1 voucher per penukaran"
                  helper="contoh: 1 voucher, 1 set file, 1 produk"
                  onChange={(value) => handleChange("quantityUnit", value)}
                />
              </div>

              <FormTextarea
                label="Syarat & Ketentuan"
                value={form.terms}
                placeholder="Tuliskan syarat dan ketentuan penggunaan reward..."
                onChange={(value) => handleChange("terms", value)}
              />
            </FormCard>

            <FormCard title="Biaya & Ketersediaan">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <StarNumberInput
                  label="Biaya Tukar (Bintang)"
                  required
                  value={form.cost}
                  onChange={(value) => handleChange("cost", value)}
                />

                <div>
                  <StarNumberInput
                    label="Stok Reward"
                    required
                    value={form.stock}
                    disabled={form.unlimitedStock}
                    onChange={(value) => handleChange("stock", value)}
                  />

                  <label className="mt-3 flex items-center gap-3 text-[14px] font-bold text-[#64748B]">
                    <input
                      type="checkbox"
                      checked={form.unlimitedStock}
                      onChange={(event) =>
                        handleChange("unlimitedStock", event.target.checked)
                      }
                      className="h-4 w-4"
                    />
                    Stok tidak terbatas (reward digital)
                  </label>
                </div>

                <div className="relative">
                  <FormLabel required>Minimum Level Member</FormLabel>

                  <button
                    type="button"
                    onClick={() => setLevelOpen((prev) => !prev)}
                    className="flex h-[50px] w-full items-center justify-between rounded-[18px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 text-left text-[15px] font-black text-[#94A3B8]"
                    style={{
                      backgroundColor: form.minLevel ? selectedLevel.bg : "#F8FAFC",
                      color: form.minLevel ? selectedLevel.color : "#94A3B8",
                    }}
                  >
                    <span className="truncate">
                      {form.minLevel || "Pilih Minimum Level Member"}
                    </span>
                    <span>⌄</span>
                  </button>

                  {levelOpen ? (
                    <div className="absolute left-0 right-0 top-[78px] z-[1500] space-y-2 rounded-[18px] border border-[#E5EAF1] bg-white p-3 shadow-2xl">
                      {levelOptions.map((level) => (
                        <button
                          key={level.value}
                          type="button"
                          onClick={() => {
                            handleChange("minLevel", level.value);
                            setLevelOpen(false);
                          }}
                          className="flex h-11 w-full items-center rounded-[14px] border border-[#E5EAF1] px-4 text-left text-[15px] font-black"
                          style={{
                            color: level.color,
                            backgroundColor: level.bg,
                          }}
                        >
                          {level.value}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div>
                  <FormInput
                    label="Tanggal Kadaluarsa"
                    required
                    value={form.expiryDate}
                    disabled={form.noExpiry}
                    placeholder="31 Desember 2026"
                    onChange={(value) => handleChange("expiryDate", value)}
                  />

                  <label className="mt-3 flex items-center gap-3 text-[14px] font-bold text-[#64748B]">
                    <input
                      type="checkbox"
                      checked={form.noExpiry}
                      onChange={(event) =>
                        handleChange("noExpiry", event.target.checked)
                      }
                      className="h-4 w-4"
                    />
                    Tidak ada tanggal kadaluarsa
                  </label>
                </div>
              </div>
            </FormCard>

            <FormCard title="Gambar Reward">
              <div className="rounded-[22px] border-2 border-dashed border-[#E1E7EF] px-5 py-10 text-center">
                {form.imageData ? (
                  <img
                    src={form.imageData}
                    alt="Preview Reward"
                    className="mx-auto mb-5 max-h-[220px] rounded-[18px] object-contain"
                  />
                ) : (
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#FFF3E8] text-[#FF6B00]">
                    <ImageUp size={30} />
                  </div>
                )}

                <h3 className="text-[17px] font-black text-[#171C26]">
                  Upload Gambar Reward
                </h3>

                <p className="mt-2 text-[14px] font-semibold text-[#94A3B8]">
                  PNG, JPG, WebP · Maks 2MB · Rekomendasi 600×600px
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-5 rounded-full border border-[#FF6B00] px-5 py-2 text-[14px] font-black text-[#FF6B00]"
                >
                  Pilih File
                </button>
              </div>
            </FormCard>
          </div>

          <aside className="space-y-5">
            <FormCard title="Warna Tema">
              <p className="mb-5 text-[14px] font-semibold text-[#94A3B8]">
                Warna kartu reward di dashboard
              </p>

              <div className="grid grid-cols-4 gap-4">
                {themeOptions.map((item) => (
                  <button
                    key={`${item.color}-${item.bg}`}
                    type="button"
                    onClick={() => handleThemeSelect(item)}
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      form.themeColor === item.color
                        ? "border-[4px] border-[#173B75]"
                        : "border-[4px] border-transparent"
                    }`}
                    style={{ backgroundColor: item.bg }}
                  >
                    <span
                      className="h-6 w-6 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </button>
                ))}
              </div>
            </FormCard>

            <div className="space-y-2 lg:sticky lg:top-24">
              {levelOptions.map((level) => (
                <button
                  key={level.value}
                  type="button"
                  onClick={() => handleChange("minLevel", level.value)}
                  className="flex h-14 w-full items-center rounded-[16px] border border-[#E5EAF1] px-5 text-left text-[17px] font-black shadow-sm"
                  style={{
                    backgroundColor: level.bg,
                    color: level.color,
                  }}
                >
                  {level.value}
                </button>
              ))}
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}

function FormCard({ title, children }) {
  return (
    <section className="rounded-[24px] bg-white p-5 shadow-2xl sm:p-7">
      <h3 className="border-b border-[#EEF2F6] pb-4 text-[19px] font-black text-[#171C26]">
        {title}
      </h3>

      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function FormLabel({ children, required }) {
  return (
    <p className="mb-2 text-[14px] font-black text-[#334155]">
      {children} {required ? <span className="text-[#EF4444]">*</span> : null}
    </p>
  );
}

function FormInput({
  label,
  required,
  value,
  placeholder,
  helper,
  onChange,
  disabled,
}) {
  return (
    <label className="block">
      <FormLabel required={required}>{label}</FormLabel>

      <input
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-[50px] w-full rounded-[18px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 text-[15px] font-medium text-[#171C26] outline-none placeholder:text-[#94A3B8] focus:border-[#0EA5F5] disabled:opacity-60"
      />

      {helper ? (
        <p className="mt-2 text-[12px] font-semibold text-[#94A3B8]">
          {helper}
        </p>
      ) : null}
    </label>
  );
}

function FormTextarea({ label, required, value, placeholder, onChange }) {
  return (
    <label className="block">
      <FormLabel required={required}>{label}</FormLabel>

      <textarea
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-[92px] w-full resize-none rounded-[18px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 py-4 text-[15px] font-medium text-[#171C26] outline-none placeholder:text-[#94A3B8] focus:border-[#0EA5F5]"
      />
    </label>
  );
}

function StarNumberInput({ label, required, value, onChange, disabled }) {
  return (
    <label className="block">
      <FormLabel required={required}>{label}</FormLabel>

      <div className="flex h-[50px] items-center gap-3 rounded-[18px] border border-[#E1E7EF] bg-[#F8FAFC] px-4">
        <Star size={20} fill="#FFC328" className="shrink-0 text-[#FFC328]" />

        <input
          type="number"
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className="h-full w-full min-w-0 bg-transparent text-[16px] font-black text-[#171C26] outline-none disabled:opacity-60"
        />
      </div>
    </label>
  );
}

function SavePopup({ type, title, message, onClose }) {
  const success = type === "success";

  return (
    <div className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/50 px-4">
      <div className="relative w-full max-w-[430px] rounded-[24px] bg-white px-6 py-8 text-center shadow-2xl sm:max-w-[520px] sm:px-8 sm:py-10">
        <button
          type="button"
          onClick={onClose}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border-[4px] bg-white sm:h-11 sm:w-11 ${
            success
              ? "border-[#22C55E] text-[#22C55E]"
              : "border-[#FF2E3E] text-[#FF2E3E]"
          }`}
        >
          <X size={22} strokeWidth={4} />
        </button>

        <div
          className={`absolute left-0 right-0 top-0 h-3 rounded-t-[24px] ${
            success ? "bg-[#22C55E]" : "bg-[#FF2E3E]"
          }`}
        />

        <h2
          className={`mt-8 pr-10 text-[24px] font-black leading-tight sm:text-[30px] ${
            success ? "text-[#22C55E]" : "text-[#F50719]"
          }`}
        >
          {title}
        </h2>

        <p className="mt-7 text-[17px] font-medium leading-7 text-[#7B8494] sm:text-[21px]">
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className={`mt-8 h-[52px] w-full rounded-[18px] text-[18px] font-black text-white shadow-xl sm:h-[58px] sm:text-[20px] ${
            success
              ? "bg-[#22C55E] shadow-green-100"
              : "bg-[#FF2E3E] shadow-red-100"
          }`}
        >
          OK
        </button>
      </div>
    </div>
  );
}

function getTypeStyle(type) {
  if (type === "Voucher") return { color: "#0EA5F5", bg: "#EAF6FF" };
  if (type === "Digital") return { color: "#64748B", bg: "#F8FAFC" };
  if (type === "Fisik") return { color: "#D97706", bg: "#FFF7D6" };

  return { color: "#64748B", bg: "#F8FAFC" };
}

function getLevelStyle(level) {
  return (
    levelOptions.find((item) => item.value === level) || {
      color: "#64748B",
      bg: "#F8FAFC",
    }
  );
}