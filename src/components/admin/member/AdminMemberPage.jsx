"use client";

import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import {
  createAdminMember,
  editAdminMember,
  getAdminMembers,
  removeAdminMember,
} from "@/lib/admin/adminMemberApi";
import { formatNumber } from "@/lib/admin/adminMemberData";
import {
  AlertTriangle,
  CheckSquare,
  ChevronDown,
  Edit3,
  Eye,
  Search,
  Star,
  Trash2,
  UserPlus,
  Users,
  X,
} from "lucide-react";

const membershipOptions = [
  {
    value: "Tunas",
    color: "#0EA5F5",
    bg: "#EEF7FF",
  },
  {
    value: "Bintang Cilik",
    color: "#D97706",
    bg: "#FFFBEA",
  },
  {
    value: "Penjelajah",
    color: "#FF6B00",
    bg: "#FFF7EF",
  },
  {
    value: "Penjelajah Sejati",
    color: "#16A34A",
    bg: "#F0FDF4",
  },
  {
    value: "Penjelajah Ajaib",
    color: "#8B3BEA",
    bg: "#FAF5FF",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  joinedAt: "",
  membership: "",
  activeStars: 0,
  status: "Aktif",
};

export default function AdminMemberPage() {
  const [members, setMembers] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [membershipFilter, setMembershipFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [popup, setPopup] = useState(null);

  const loadMembers = async () => {
    setLoading(true);
    const result = await getAdminMembers();
    setMembers(result);
    setLoading(false);
  };

  useEffect(() => {
    loadMembers();

    const syncMembers = () => {
      loadMembers();
    };

    window.addEventListener("storage", syncMembers);
    window.addEventListener("mejiku-admin-members-updated", syncMembers);

    return () => {
      window.removeEventListener("storage", syncMembers);
      window.removeEventListener("mejiku-admin-members-updated", syncMembers);
    };
  }, []);

  const summary = useMemo(() => {
    const inactiveMembers = members.filter(
      (member) => member.status !== "Aktif"
    ).length;

    return {
      totalMembers: 2483,
      activeMembers: 2063,
      activeRate: 83,
      newMembers: 35,
      inactiveMembers: Math.max(inactiveMembers, 420),
    };
  }, [members]);

  const filteredMembers = useMemo(() => {
    const cleanKeyword = keyword.trim().toLowerCase();

    return members.filter((member) => {
      const matchKeyword =
        member.name.toLowerCase().includes(cleanKeyword) ||
        member.email.toLowerCase().includes(cleanKeyword) ||
        member.phone.toLowerCase().includes(cleanKeyword);

      const matchMembership = membershipFilter
        ? member.membership === membershipFilter
        : true;

      return matchKeyword && matchMembership;
    });
  }, [members, keyword, membershipFilter]);

  const handleOpenCreate = () => {
    setEditingMember(null);
    setShowForm(true);
  };

  const handleOpenEdit = (member) => {
    setEditingMember(member);
    setShowForm(true);
  };

  const handleDelete = async (memberId) => {
    const confirmDelete = window.confirm("Hapus member ini?");

    if (!confirmDelete) return;

    try {
      await removeAdminMember(memberId);
      await loadMembers();

      setPopup({
        type: "success",
        title: "Berhasil menyimpan Data!",
        message: "Data member berhasil dihapus.",
      });
    } catch {
      setPopup({
        type: "error",
        title: "Gagal Menyimpan Data!",
        message: "Terjadi kesalahan saat menghapus data.",
      });
    }
  };

  const handleSaveMember = async (payload) => {
    try {
      if (editingMember) {
        await editAdminMember(editingMember.id, payload);
      } else {
        await createAdminMember(payload);
      }

      await loadMembers();
      setShowForm(false);
      setEditingMember(null);

      setPopup({
        type: "success",
        title: "Berhasil menyimpan Data!",
        message: editingMember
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
      <div className="mx-auto w-full max-w-[1280px] space-y-5 sm:space-y-6">
        <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <SummaryCard
            icon={<Users size={24} />}
            value={formatNumber(summary.totalMembers)}
            title="Total Member"
            subtitle="Semua member terdaftar"
            color="blue"
          />

          <SummaryCard
            icon={<CheckSquare size={24} />}
            value={formatNumber(summary.activeMembers)}
            title="Member Aktif"
            subtitle={`${summary.activeRate}% dari total member`}
            color="green"
          />

          <SummaryCard
            icon={<UserPlus size={24} />}
            value={formatNumber(summary.newMembers)}
            title="Member Baru"
            subtitle="Bulan Juni 2026"
            color="orange"
          />

          <SummaryCard
            icon={<AlertTriangle size={24} />}
            value={formatNumber(summary.inactiveMembers)}
            title="Member Nonaktif"
            subtitle="Perlu tindak lanjut"
            color="red"
          />
        </section>

        <section className="overflow-hidden rounded-[22px] border border-[#E5EAF1] bg-white shadow-sm sm:rounded-[24px]">
          <div className="flex flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <h2 className="text-[20px] font-black text-[#171C26] sm:text-[22px]">
              Daftar Member
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="flex h-[40px] w-full items-center gap-2 rounded-full border border-[#E5EAF1] bg-[#F8FAFC] px-4 sm:w-[260px]">
                <Search size={17} className="text-[#94A3B8]" />
                <input
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="Cari member..."
                  className="w-full bg-transparent text-[14px] font-semibold text-[#64748B] outline-none placeholder:text-[#94A3B8]"
                />
              </label>

              <select
                value={membershipFilter}
                onChange={(event) => setMembershipFilter(event.target.value)}
                className="h-[40px] rounded-full border border-[#E5EAF1] bg-[#F8FAFC] px-4 text-[14px] font-bold text-[#64748B] outline-none"
              >
                <option value="">Semua Level</option>
                {membershipOptions.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.value}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleOpenCreate}
                className="inline-flex h-[40px] items-center justify-center gap-2 rounded-full bg-[#0EA5F5] px-5 text-[14px] font-black text-white shadow-sm transition active:scale-[0.98]"
              >
                <UserPlus size={18} />
                Tambah Member
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse">
              <thead>
                <tr className="bg-[#F6F9FC] text-left text-[12px] font-black uppercase tracking-[0.08em] text-[#94A3B8] sm:text-[13px]">
                  <th className="w-[260px] px-5 py-5 sm:px-8">Member</th>
                  <th className="w-[160px] px-5 py-5">Kontak</th>
                  <th className="w-[170px] px-5 py-5">Membership</th>
                  <th className="w-[140px] px-5 py-5">Active Stars</th>
                  <th className="w-[150px] px-5 py-5">Bergabung</th>
                  <th className="w-[130px] px-5 py-5">Status</th>
                  <th className="w-[130px] px-5 py-5 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-8 py-10 text-center text-[14px] font-bold text-[#64748B]"
                    >
                      Memuat data member...
                    </td>
                  </tr>
                ) : null}

                {!loading && filteredMembers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-8 py-10 text-center text-[14px] font-bold text-[#64748B]"
                    >
                      Data member tidak ditemukan.
                    </td>
                  </tr>
                ) : null}

                {!loading &&
                  filteredMembers.map((member) => (
                    <MemberRow
                      key={member.id}
                      member={member}
                      onEdit={() => handleOpenEdit(member)}
                      onDelete={() => handleDelete(member.id)}
                    />
                  ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 border-t border-[#EEF2F6] px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-[13px] font-semibold italic text-[#94A3B8] sm:text-[14px]">
              Menampilkan {filteredMembers.length} dari {members.length} member
            </p>

            <div className="flex items-center gap-2">
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0EA5F5] text-[14px] font-black text-white">
                1
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-black text-[#64748B]">
                2
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-black text-[#64748B]">
                3
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-black text-[#64748B]">
                ...
              </button>
            </div>
          </div>
        </section>

        {showForm ? (
          <MemberFormModal
            member={editingMember}
            onClose={() => {
              setShowForm(false);
              setEditingMember(null);
            }}
            onSubmit={handleSaveMember}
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

function SummaryCard({ icon, value, title, subtitle, color }) {
  const styleMap = {
    blue: {
      icon: "bg-[#E4F5FF] text-[#0EA5F5]",
      badge: "bg-[#E4F5FF] text-[#0EA5F5]",
    },
    green: {
      icon: "bg-[#EAFBF1] text-[#16A34A]",
      badge: "bg-[#EAFBF1] text-[#16A34A]",
    },
    orange: {
      icon: "bg-[#FFF0E5] text-[#FF6B00]",
      badge: "bg-[#FFF0E5] text-[#FF6B00]",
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
          className={`flex h-9 w-9 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${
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

      <p className="text-[24px] font-black leading-none tracking-[-0.6px] text-[#171C26] sm:text-[30px]">
        {value}
      </p>

      <p className="mt-3 text-[12px] font-semibold leading-5 text-[#5F7391] sm:mt-4 sm:text-[16px] sm:leading-6">
        {subtitle}
      </p>
    </article>
  );
}

function MemberRow({ member, onEdit, onDelete }) {
  const initial = getInitial(member.name);
  const active = member.status === "Aktif";
  const membershipStyle = getMembershipStyle(member.membership);

  return (
    <tr className="border-b border-[#EEF2F6] align-middle text-[14px] font-semibold text-[#64748B] last:border-b-0 sm:text-[15px]">
      <td className="whitespace-nowrap px-5 py-5 sm:px-8">
        <div className="flex items-center gap-4">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-black text-white sm:h-11 sm:w-11 sm:text-[14px]"
            style={{ backgroundColor: member.avatarColor }}
          >
            {initial}
          </div>

          <div>
            <p className="text-[15px] font-black leading-none text-[#171C26] sm:text-[16px]">
              {member.name}
            </p>
            <p className="mt-2 text-[12px] font-semibold leading-none text-[#94A3B8] sm:text-[13px]">
              {member.email}
            </p>
          </div>
        </div>
      </td>

      <td className="whitespace-nowrap px-5 py-5">{member.phone}</td>

      <td className="whitespace-nowrap px-5 py-5">
        <span className="font-black" style={{ color: membershipStyle.color }}>
          {member.membership}
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-5">
        <span className="inline-flex items-center gap-2 font-black text-[#171C26]">
          <Star size={17} fill="#FFC328" className="text-[#FFC328]" />
          {formatNumber(member.activeStars)}
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-5">{member.joinedAt}</td>

      <td className="whitespace-nowrap px-5 py-5">
        <span
          className={`rounded-full px-4 py-2 text-[13px] font-black sm:text-[14px] ${
            active
              ? "bg-[#EAFBF1] text-[#16A34A]"
              : "bg-[#FEECEC] text-[#EF4444]"
          }`}
        >
          {member.status}
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-5">
        <div className="flex items-center justify-center gap-4 text-[#94A3B8]">
          <button type="button" title="Lihat">
            <Eye size={17} />
          </button>

          <button type="button" title="Edit" onClick={onEdit}>
            <Edit3 size={17} />
          </button>

          <button type="button" title="Hapus" onClick={onDelete}>
            <Trash2 size={17} />
          </button>
        </div>
      </td>
    </tr>
  );
}

function MemberFormModal({ member, onClose, onSubmit, onError }) {
  const isEdit = Boolean(member);

  const [form, setForm] = useState({
    ...emptyForm,
    ...(member || {}),
    activeStars: member?.activeStars ?? 0,
    membership: member?.membership || "",
    status: member?.status || "Aktif",
  });

  const [membershipOpen, setMembershipOpen] = useState(false);

  const selectedMembership = getMembershipStyle(form.membership);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.joinedAt.trim() ||
      !form.membership
    ) {
      onError();
      return;
    }

    onSubmit({
      name: form.name,
      email: form.email,
      phone: form.phone,
      joinedAt: form.joinedAt,
      membership: form.membership,
      activeStars: Number(form.activeStars || 0),
      status: form.status,
      avatarColor: member?.avatarColor || selectedMembership.color || "#0EA5F5",
    });
  };

  return (
    <div className="fixed inset-0 z-[1400] flex items-center justify-center bg-black/45 px-3 py-4 sm:px-4">
      <div className="max-h-[92vh] w-full max-w-[720px] overflow-hidden rounded-[22px] bg-white shadow-2xl sm:rounded-[24px]">
        <div className="bg-[#FF6B00] px-5 py-5 text-white sm:px-7 sm:py-6">
          <h3 className="text-[22px] font-black leading-tight sm:text-[28px]">
            {isEdit ? "Edit Daftar Member" : "Tambah Daftar Member"}
          </h3>

          <p className="mt-2 text-[14px] font-medium leading-6 text-white/90 sm:text-[18px]">
            Isi data Member dengan lengkap dan benar
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-h-[calc(92vh-100px)] overflow-y-auto px-5 py-5 sm:px-7 sm:py-6"
        >
          <div className="space-y-5">
            <FormInput
              label="Nama User"
              required
              value={form.name}
              placeholder="Masukkan Nama"
              onChange={(value) => handleChange("name", value)}
            />

            <FormInput
              label="Email"
              required
              value={form.email}
              placeholder="Masukkan Email"
              onChange={(value) => handleChange("email", value)}
            />

            <FormInput
              label="No. Telepon"
              required
              value={form.phone}
              placeholder="Masukkan No. Telepon"
              onChange={(value) => handleChange("phone", value)}
            />

            <FormInput
              label="Tanggal Bergabung"
              required
              value={form.joinedAt}
              placeholder="Pilih Tanggal"
              onChange={(value) => handleChange("joinedAt", value)}
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="relative">
                <FormLabel required>Membership</FormLabel>

                <button
                  type="button"
                  onClick={() => setMembershipOpen((prev) => !prev)}
                  className="flex h-[50px] w-full items-center justify-between rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 text-left text-[14px] font-black text-[#94A3B8] outline-none sm:h-[54px] sm:rounded-[18px] sm:px-5 sm:text-[16px]"
                  style={{
                    backgroundColor: form.membership
                      ? selectedMembership.bg
                      : "#F8FAFC",
                    color: form.membership
                      ? selectedMembership.color
                      : "#94A3B8",
                  }}
                >
                  <span className="truncate">
                    {form.membership || "Pilih Kategori Membership"}
                  </span>
                  <ChevronDown size={21} className="shrink-0 text-[#64748B]" />
                </button>

                {membershipOpen ? (
                  <div className="absolute left-0 right-0 top-[78px] z-[1500] space-y-2 rounded-[18px] border border-[#E5EAF1] bg-white p-3 shadow-2xl sm:top-[86px]">
                    {membershipOptions.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => {
                          handleChange("membership", item.value);
                          setMembershipOpen(false);
                        }}
                        className="flex h-[48px] w-full items-center rounded-[16px] border border-[#E5EAF1] px-4 text-left text-[15px] font-black transition active:scale-[0.99] sm:h-[56px] sm:text-[18px]"
                        style={{
                          backgroundColor: item.bg,
                          color: item.color,
                        }}
                      >
                        {item.value}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div>
                <FormLabel required>Active Stars</FormLabel>

                <div className="flex h-[50px] items-center gap-3 rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 sm:h-[54px] sm:rounded-[18px] sm:px-5">
                  <Star size={22} fill="#FFC328" className="text-[#FFC328]" />

                  <input
                    type="number"
                    value={form.activeStars}
                    onChange={(event) =>
                      handleChange("activeStars", event.target.value)
                    }
                    className="h-full w-full bg-transparent text-[18px] font-black text-[#171C26] outline-none sm:text-[20px]"
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="mb-3 text-[16px] font-black text-[#334155] sm:text-[18px]">
                Status
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                <button
                  type="button"
                  onClick={() => handleChange("status", "Aktif")}
                  className={`h-[50px] rounded-[16px] border-2 text-[15px] font-black sm:h-[56px] sm:rounded-[18px] sm:text-[18px] ${
                    form.status === "Aktif"
                      ? "border-[#22C55E] bg-[#F0FDF4] text-[#15803D]"
                      : "border-[#E5EAF1] bg-white text-[#94A3B8]"
                  }`}
                >
                  ✓ Aktif
                </button>

                <button
                  type="button"
                  onClick={() => handleChange("status", "Nonaktif")}
                  className={`h-[50px] rounded-[16px] border-2 text-[15px] font-black sm:h-[56px] sm:rounded-[18px] sm:text-[18px] ${
                    form.status === "Nonaktif"
                      ? "border-[#EF4444] bg-[#FEF2F2] text-[#EF4444]"
                      : "border-[#E5EAF1] bg-white text-[#94A3B8]"
                  }`}
                >
                  × Nonaktif
                </button>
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
                Simpan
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

function SavePopup({ type, title, message, onClose }) {
  const success = type === "success";

  return (
    <div className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/50 px-4">
      <div className="relative w-full max-w-[430px] rounded-[24px] bg-white px-6 py-8 text-center shadow-2xl sm:max-w-[520px] sm:px-8 sm:py-10">
        <button
          type="button"
          onClick={onClose}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border-[4px] bg-white sm:-right-4 sm:-top-4 sm:h-12 sm:w-12 ${
            success
              ? "border-[#22C55E] text-[#22C55E]"
              : "border-[#FF2E3E] text-[#FF2E3E]"
          }`}
        >
          <X size={24} strokeWidth={4} />
        </button>

        <div
          className={`absolute left-0 right-0 top-0 h-3 rounded-t-[24px] ${
            success ? "bg-[#22C55E]" : "bg-[#FF2E3E]"
          }`}
        />

        <h2
          className={`mt-6 text-[24px] font-black leading-tight sm:text-[30px] ${
            success ? "text-[#22C55E]" : "text-[#F50719]"
          }`}
        >
          {title}
        </h2>

        <p className="mt-8 text-[17px] font-medium leading-7 text-[#7B8494] sm:text-[21px]">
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

function getInitial(name) {
  return String(name || "M")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getMembershipStyle(membership) {
  return (
    membershipOptions.find((item) => item.value === membership) || {
      color: "#64748B",
      bg: "#F8FAFC",
    }
  );
}