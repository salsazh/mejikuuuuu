"use client";

import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import {
  createAdminLevel,
  editAdminLevel,
  getAdminLevels,
  removeAdminLevel,
} from "@/lib/admin/adminLevelApi";
import { formatNumber } from "@/lib/admin/adminLevelData";
import {
  ChevronDown,
  Edit3,
  Plus,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";

const iconOptions = [
  "📖",
  "✨",
  "🏆",
  "🧭",
  "⭐",
  "🌱",
  "🔍",
  "📰",
  "📦",
  "🎯",
  "🎓",
  "🔬",
];

const colorOptions = [
  { color: "#FF6B00", bg: "#FFF7EF" },
  { color: "#3B82F6", bg: "#EEF7FF" },
  { color: "#10B981", bg: "#ECFDF5" },
  { color: "#EF4444", bg: "#FEF2F2" },
  { color: "#8B5CF6", bg: "#F5F3FF" },
  { color: "#F59E0B", bg: "#FFFBEB" },
  { color: "#EC4899", bg: "#FDF2F8" },
  { color: "#6B7280", bg: "#F8FAFC" },
];

const levelOptions = Array.from({ length: 10 }, (_, index) => index + 1);

const emptyForm = {
  icon: "📦",
  color: "#FF6B00",
  bg: "#FFF7EF",
  name: "",
  description: "",
  maxMembers: "",
  level: "",
  minStars: 0,
  maxStars: 0,
};

export default function AdminLevelMembershipPage() {
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingLevel, setEditingLevel] = useState(null);
  const [popup, setPopup] = useState(null);

  const loadLevels = async () => {
    setLoading(true);
    const result = await getAdminLevels();
    setLevels(result);
    setLoading(false);
  };

  useEffect(() => {
    loadLevels();

    const syncLevels = () => {
      loadLevels();
    };

    window.addEventListener("storage", syncLevels);
    window.addEventListener("mejiku-admin-levels-updated", syncLevels);
    window.addEventListener("mejiku-admin-members-updated", syncLevels);

    return () => {
      window.removeEventListener("storage", syncLevels);
      window.removeEventListener("mejiku-admin-levels-updated", syncLevels);
      window.removeEventListener("mejiku-admin-members-updated", syncLevels);
    };
  }, []);

  const summary = useMemo(() => {
    const totalMembers = levels.reduce(
      (sum, item) => sum + Number(item.memberCount || 0),
      0
    );

    return {
      totalLevels: levels.length,
      totalMembers: totalMembers || 2483,
    };
  }, [levels]);

  const handleOpenCreate = () => {
    setEditingLevel(null);
    setShowForm(true);
  };

  const handleOpenEdit = (level) => {
    setEditingLevel(level);
    setShowForm(true);
  };

  const handleDelete = async (levelId) => {
    const confirmDelete = window.confirm("Hapus level membership ini?");

    if (!confirmDelete) return;

    try {
      await removeAdminLevel(levelId);
      await loadLevels();

      setPopup({
        type: "success",
        title: "Berhasil menyimpan Data!",
        message: "Data level berhasil dihapus.",
      });
    } catch {
      setPopup({
        type: "error",
        title: "Gagal Menyimpan Data!",
        message: "Terjadi kesalahan saat menghapus data.",
      });
    }
  };

  const handleSaveLevel = async (payload) => {
    try {
      if (editingLevel) {
        await editAdminLevel(editingLevel.id, payload);
      } else {
        await createAdminLevel(payload);
      }

      await loadLevels();
      setShowForm(false);
      setEditingLevel(null);

      setPopup({
        type: "success",
        title: "Berhasil menyimpan Data!",
        message: editingLevel
          ? "Berhasil menyimpan perubahan data."
          : "Berhasil menyimpan data baru.",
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
      <div className="mx-auto w-full max-w-[1320px] space-y-5 sm:space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] font-semibold leading-6 text-[#5F7391] sm:text-[17px]">
            {summary.totalLevels} level membership aktif · Total{" "}
            {formatNumber(summary.totalMembers)} member terdistribusi
          </p>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-6 text-[15px] font-black text-white shadow-sm transition active:scale-[0.98] sm:w-auto"
          >
            <Plus size={19} />
            Tambah Level
          </button>
        </div>

        <section className="space-y-4 sm:space-y-5">
          {loading ? (
            <div className="rounded-[24px] border border-[#E5EAF1] bg-white p-8 text-center text-[14px] font-bold text-[#64748B] shadow-sm">
              Memuat level membership...
            </div>
          ) : null}

          {!loading && levels.length === 0 ? (
            <div className="rounded-[24px] border border-[#E5EAF1] bg-white p-8 text-center text-[14px] font-bold text-[#64748B] shadow-sm">
              Data level membership belum tersedia.
            </div>
          ) : null}

          {!loading &&
            levels.map((level) => (
              <LevelRow
                key={level.id}
                level={level}
                onEdit={() => handleOpenEdit(level)}
                onDelete={() => handleDelete(level.id)}
              />
            ))}
        </section>

        {showForm ? (
          <LevelFormModal
            level={editingLevel}
            onClose={() => {
              setShowForm(false);
              setEditingLevel(null);
            }}
            onSubmit={handleSaveLevel}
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

function LevelRow({ level, onEdit, onDelete }) {
  const maxLabel =
    level.maxStars === null || level.maxStars === undefined
      ? "∞"
      : formatNumber(level.maxStars);

  const proportion = Number(level.proportion || 0);

  return (
    <div className="w-full overflow-x-auto rounded-[22px] border border-[#E5EAF1] bg-white shadow-sm">
      <article className="grid min-w-[1180px] grid-cols-[70px_280px_210px_160px_270px_125px] items-center gap-5 px-6 py-6 sm:px-8 sm:py-7">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-[18px] text-[30px]"
          style={{ backgroundColor: level.bg }}
        >
          {level.icon}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <h3 className="whitespace-nowrap text-[20px] font-black leading-tight text-[#171C26]">
              {level.name}
            </h3>

            <span
              className="shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-black"
              style={{
                backgroundColor: level.bg,
                color: level.color,
              }}
            >
              Level {level.level}
            </span>
          </div>

          <p className="mt-2 max-w-[240px] text-[14px] font-semibold leading-5 text-[#5F7391]">
            {level.description}
          </p>
        </div>

        <InfoBlock
          color={level.color}
          icon={<Star size={18} fill="#FFC328" className="text-[#FFC328]" />}
          title={`${formatNumber(level.minStars)} - ${maxLabel}`}
          subtitle="Rentang Bintang"
        />

        <InfoBlock
          color={level.color}
          icon={<Users size={18} />}
          title={formatNumber(level.memberCount)}
          subtitle="Member"
        />

        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <p className="text-[13px] font-semibold text-[#94A3B8]">
              Proporsi
            </p>

            <p
              className="text-[13px] font-black"
              style={{ color: level.color }}
            >
              {proportion}%
            </p>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-[#EEF4FA]">
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(5, proportion)}%`,
                backgroundColor: level.color,
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-5 text-[#94A3B8]">
          <button type="button" onClick={onEdit} title="Edit">
            <Edit3 size={19} />
          </button>

          <button type="button" onClick={onDelete} title="Hapus">
            <Trash2 size={19} />
          </button>

          <button type="button" title="Detail">
            <ChevronDown size={19} />
          </button>
        </div>
      </article>
    </div>
  );
}

function InfoBlock({ icon, title, subtitle, color }) {
  return (
    <div className="border-l border-[#EEF2F6] pl-6">
      <div className="flex items-center gap-2">
        <span style={{ color }}>{icon}</span>

        <p className="whitespace-nowrap text-[17px] font-black text-[#171C26]">
          {title}
        </p>
      </div>

      <p className="mt-2 whitespace-nowrap text-[13px] font-semibold text-[#94A3B8]">
        {subtitle}
      </p>
    </div>
  );
}

function LevelFormModal({ level, onClose, onSubmit, onError }) {
  const isEdit = Boolean(level);

  const [form, setForm] = useState({
    ...emptyForm,
    ...(level || {}),
    icon: level?.icon || "📦",
    color: level?.color || "#FF6B00",
    bg: level?.bg || "#FFF7EF",
    name: level?.name || "",
    description: level?.description || "",
    maxMembers: level?.maxMembers || "",
    level: level?.level || "",
    minStars: level?.minStars ?? 0,
    maxStars: level?.maxStars ?? 0,
  });

  const [levelOpen, setLevelOpen] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleColorSelect = (item) => {
    setForm((prev) => ({
      ...prev,
      color: item.color,
      bg: item.bg,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!String(form.name).trim() || !form.level || form.minStars === "") {
      onError();
      return;
    }

    onSubmit({
      icon: form.icon,
      color: form.color,
      bg: form.bg,
      name: form.name,
      description: form.description || "Deskripsi level membership",
      maxMembers: form.maxMembers,
      level: Number(form.level),
      minStars: Number(form.minStars || 0),
      maxStars: form.maxStars === "" ? null : Number(form.maxStars),
    });
  };

  return (
    <div className="fixed inset-0 z-[1400] flex items-center justify-center bg-black/45 px-3 py-4 sm:px-4">
      <div className="max-h-[92vh] w-full max-w-[820px] overflow-hidden rounded-[22px] bg-white shadow-2xl sm:rounded-[24px]">
        <div className="bg-[#FF6B00] px-5 py-5 text-white sm:px-7 sm:py-6">
          <h3 className="text-[22px] font-black leading-tight sm:text-[30px]">
            {isEdit ? "Edit Level Membership" : "Tambah Level Membership"}
          </h3>

          <p className="mt-2 text-[14px] font-medium leading-6 text-white/90 sm:text-[18px]">
            Isi data level membership dengan lengkap dan benar
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-h-[calc(92vh-104px)] overflow-y-auto px-5 py-5 sm:px-7 sm:py-6"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1fr]">
            <div>
              <FormLabel>Ikon Level</FormLabel>

              <div className="grid grid-cols-6 gap-2 sm:gap-3">
                {iconOptions.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => handleChange("icon", icon)}
                    className={`flex h-11 w-11 items-center justify-center rounded-[14px] border-2 bg-white text-[24px] sm:h-12 sm:w-12 ${
                      form.icon === icon
                        ? "border-[#FF6B00]"
                        : "border-[#E5EAF1]"
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <FormLabel>Warna Label</FormLabel>

              <div className="flex flex-wrap gap-3">
                {colorOptions.map((item) => (
                  <button
                    key={item.color}
                    type="button"
                    onClick={() => handleColorSelect(item)}
                    className={`h-11 w-11 rounded-full border-[6px] sm:h-12 sm:w-12 ${
                      form.color === item.color
                        ? "border-[#173B75]"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: item.color }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            <FormInput
              label="Nama Kategori"
              required
              value={form.name}
              placeholder="Contoh: Legenda"
              onChange={(value) => handleChange("name", value)}
            />

            <FormInput
              label="Jumlah Member Maksimal"
              value={form.maxMembers}
              placeholder="Masukkan Jumlah Member Maksimal"
              onChange={(value) => handleChange("maxMembers", value)}
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_1fr]">
              <div className="relative">
                <FormLabel required>Level</FormLabel>

                <button
                  type="button"
                  onClick={() => setLevelOpen((prev) => !prev)}
                  className="flex h-[50px] w-full items-center justify-between rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 text-left text-[15px] font-black text-[#94A3B8] outline-none sm:h-[54px] sm:rounded-[18px] sm:px-5 sm:text-[17px]"
                >
                  <span>
                    {form.level ? `Level ${form.level}` : "Pilih Level"}
                  </span>

                  <ChevronDown size={22} className="text-[#64748B]" />
                </button>

                {levelOpen ? (
                  <div className="absolute left-0 right-0 top-[78px] z-[1500] max-h-[220px] overflow-y-auto rounded-[18px] border border-[#E5EAF1] bg-white p-2 shadow-2xl sm:top-[86px]">
                    {levelOptions.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          handleChange("level", item);
                          setLevelOpen(false);
                        }}
                        className="flex h-11 w-full items-center rounded-[14px] px-4 text-left text-[15px] font-black text-[#64748B] hover:bg-[#F8FAFC]"
                      >
                        Level {item}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div>
                <FormLabel required>Rentang Bintang</FormLabel>

                <div className="grid grid-cols-[1fr_24px_1fr] items-center gap-3">
                  <StarInput
                    value={form.minStars}
                    onChange={(value) => handleChange("minStars", value)}
                  />

                  <span className="text-center text-[22px] font-black text-[#171C26]">
                    -
                  </span>

                  <StarInput
                    value={form.maxStars}
                    onChange={(value) => handleChange("maxStars", value)}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:gap-5">
              <button
                type="button"
                onClick={onClose}
                className="h-[50px] rounded-[16px] border border-[#E1E7EF] bg-white text-[15px] font-black text-[#475569] sm:h-[56px] sm:rounded-[18px] sm:text-[18px]"
              >
                Batal
              </button>

              <button
                type="submit"
                className="h-[50px] rounded-[16px] bg-[#FF6B00] text-[15px] font-black text-white shadow-[0_12px_24px_rgba(255,107,0,0.22)] sm:h-[56px] sm:rounded-[18px] sm:text-[18px]"
              >
                Simpan Kategori
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormLabel({ children, required }) {
  return (
    <p className="mb-2 text-[15px] font-black text-[#334155] sm:text-[17px]">
      {children} {required ? <span className="text-[#EF4444]">*</span> : null}
    </p>
  );
}

function FormInput({ label, required, value, placeholder, onChange }) {
  return (
    <label className="block">
      <FormLabel required={required}>{label}</FormLabel>

      <input
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-[50px] w-full rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 text-[15px] font-medium text-[#171C26] outline-none placeholder:text-[#94A3B8] focus:border-[#0EA5F5] sm:h-[54px] sm:rounded-[18px] sm:px-5 sm:text-[17px]"
      />
    </label>
  );
}

function StarInput({ value, onChange }) {
  return (
    <div className="flex h-[50px] items-center gap-2 rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-3 sm:h-[54px] sm:rounded-[18px] sm:px-4">
      <Star size={22} fill="#FFC328" className="shrink-0 text-[#FFC328]" />

      <input
        type="number"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-full w-full min-w-0 bg-transparent text-[17px] font-black text-[#171C26] outline-none sm:text-[20px]"
      />
    </div>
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