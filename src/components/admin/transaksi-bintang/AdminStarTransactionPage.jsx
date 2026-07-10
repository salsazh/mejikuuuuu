"use client";

import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import {
  createAdminStarTransaction,
  getAdminStarTransactions,
} from "@/lib/admin/adminStarTransactionApi";
import {
  formatNumber,
  getStarTransactionStats,
} from "@/lib/admin/adminStarTransactionData";
import {
  Download,
  Eye,
  Plus,
  RefreshCcw,
  Search,
  Star,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";

const sourceOptions = [
  "Online Purchase",
  "Bonus Registrasi",
  "Redeem Reward",
  "Klaim Offline",
  "Bonus Referral",
  "Admin Adjustment",
];

const statusOptions = ["Berhasil", "Selesai", "Gagal"];

const emptyForm = {
  memberName: "",
  memberEmail: "",
  source: "Online Purchase",
  transactionType: "masuk",
  stars: "",
  bonus: "",
  date: "",
  status: "Berhasil",
};

export default function AdminStarTransactionPage() {
  const [transactions, setTransactions] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [popup, setPopup] = useState(null);

  const loadTransactions = async () => {
    setLoading(true);
    const result = await getAdminStarTransactions();
    setTransactions(result);
    setLoading(false);
  };

  useEffect(() => {
    loadTransactions();

    const syncTransactions = () => {
      loadTransactions();
    };

    window.addEventListener("storage", syncTransactions);
    window.addEventListener(
      "mejiku-admin-star-transactions-updated",
      syncTransactions
    );

    return () => {
      window.removeEventListener("storage", syncTransactions);
      window.removeEventListener(
        "mejiku-admin-star-transactions-updated",
        syncTransactions
      );
    };
  }, []);

  const stats = useMemo(
    () => getStarTransactionStats(transactions),
    [transactions]
  );

  const filteredTransactions = useMemo(() => {
    const cleanKeyword = keyword.trim().toLowerCase();

    return transactions.filter((item) => {
      return (
        item.id.toLowerCase().includes(cleanKeyword) ||
        item.memberName.toLowerCase().includes(cleanKeyword) ||
        item.memberEmail.toLowerCase().includes(cleanKeyword) ||
        item.source.toLowerCase().includes(cleanKeyword) ||
        item.status.toLowerCase().includes(cleanKeyword)
      );
    });
  }, [keyword, transactions]);

  const handleExport = () => {
    const header = [
      "ID Transaksi",
      "Member",
      "Email",
      "Sumber",
      "Jumlah Bintang",
      "Bonus",
      "Tanggal",
      "Status",
    ];

    const rows = filteredTransactions.map((item) => [
      item.id,
      item.memberName,
      item.memberEmail,
      item.source,
      item.stars,
      item.bonus,
      item.date,
      item.status,
    ]);

    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "transaksi-bintang-mejiku.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleSaveTransaction = async (payload) => {
    try {
      await createAdminStarTransaction(payload);
      await loadTransactions();

      setShowForm(false);

      setPopup({
        type: "success",
        title: "Berhasil menyimpan Data!",
        message: "Transaksi bintang berhasil ditambahkan.",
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
            icon={<Star size={25} fill="#FFC328" />}
            title="Total Bintang Aktif"
            value={formatNumber(stats.totalActiveStars)}
            color="yellow"
          />

          <SummaryCard
            icon={<TrendingUp size={25} />}
            title="Bintang Masuk"
            value={formatNumber(stats.incomingStars)}
            color="green"
          />

          <SummaryCard
            icon={<TrendingDown size={25} />}
            title="Bintang Keluar"
            value={formatNumber(stats.outgoingStars)}
            color="red"
          />

          <SummaryCard
            icon={<RefreshCcw size={25} />}
            title="Total Transaksi"
            value={formatNumber(stats.totalTransactions)}
            color="blue"
          />
        </section>

        <section className="overflow-hidden rounded-[22px] border border-[#E5EAF1] bg-white shadow-sm sm:rounded-[24px]">
          <div className="flex flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <h2 className="text-[20px] font-black text-[#171C26] sm:text-[22px]">
              Riwayat Transaksi Bintang
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="flex h-[40px] w-full items-center gap-2 rounded-full border border-[#E5EAF1] bg-[#F8FAFC] px-4 sm:w-[280px]">
                <Search size={17} className="text-[#94A3B8]" />

                <input
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="Cari member / sumber..."
                  className="w-full bg-transparent text-[14px] font-semibold text-[#64748B] outline-none placeholder:text-[#94A3B8]"
                />
              </label>

              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="inline-flex h-[40px] items-center justify-center gap-2 rounded-full bg-[#FFC328] px-5 text-[14px] font-black text-[#171C26]"
              >
                <Plus size={17} />
                Tambah Bintang
              </button>

              <button
                type="button"
                onClick={handleExport}
                className="inline-flex h-[40px] items-center justify-center gap-2 rounded-full border border-[#E5EAF1] bg-[#F8FAFC] px-5 text-[14px] font-black text-[#64748B]"
              >
                <Download size={16} />
                Export
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1120px] border-collapse">
              <thead>
                <tr className="bg-[#F6F9FC] text-left text-[12px] font-black uppercase tracking-[0.08em] text-[#94A3B8] sm:text-[13px]">
                  <th className="w-[150px] px-5 py-5 sm:px-8">
                    ID Transaksi
                  </th>
                  <th className="w-[280px] px-5 py-5">Member</th>
                  <th className="w-[220px] px-5 py-5">Sumber</th>
                  <th className="w-[170px] px-5 py-5">Jumlah Bintang</th>
                  <th className="w-[120px] px-5 py-5">Bonus</th>
                  <th className="w-[150px] px-5 py-5">Tanggal</th>
                  <th className="w-[140px] px-5 py-5">Status</th>
                  <th className="w-[90px] px-5 py-5 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-8 py-10 text-center text-[14px] font-bold text-[#64748B]"
                    >
                      Memuat transaksi bintang...
                    </td>
                  </tr>
                ) : null}

                {!loading && filteredTransactions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-8 py-10 text-center text-[14px] font-bold text-[#64748B]"
                    >
                      Transaksi bintang tidak ditemukan.
                    </td>
                  </tr>
                ) : null}

                {!loading &&
                  filteredTransactions.map((transaction) => (
                    <TransactionRow
                      key={transaction.id}
                      transaction={transaction}
                      onDetail={() => setSelectedTransaction(transaction)}
                    />
                  ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 border-t border-[#EEF2F6] px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-[13px] font-semibold text-[#94A3B8] sm:text-[14px]">
              Menampilkan {filteredTransactions.length} dari{" "}
              {transactions.length} transaksi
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
            </div>
          </div>
        </section>

        {showForm ? (
          <AddStarTransactionModal
            onClose={() => setShowForm(false)}
            onSubmit={handleSaveTransaction}
            onError={() =>
              setPopup({
                type: "error",
                title: "Gagal Menyimpan Data!",
                message: "Lengkapi semua data wajib terlebih dahulu.",
              })
            }
          />
        ) : null}

        {selectedTransaction ? (
          <TransactionDetailModal
            transaction={selectedTransaction}
            onClose={() => setSelectedTransaction(null)}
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
    yellow: {
      icon: "bg-[#FFF5D6] text-[#FFC328]",
      badge: "bg-[#FFF5D6] text-[#D97706]",
    },
    green: {
      icon: "bg-[#EAFBF1] text-[#16A34A]",
      badge: "bg-[#EAFBF1] text-[#16A34A]",
    },
    red: {
      icon: "bg-[#FEECEC] text-[#EF4444]",
      badge: "bg-[#FEECEC] text-[#EF4444]",
    },
    blue: {
      icon: "bg-[#E4F5FF] text-[#0EA5F5]",
      badge: "bg-[#E4F5FF] text-[#0EA5F5]",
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

      <p className="text-[24px] font-black leading-none text-[#171C26] sm:text-[30px]">
        {value}
      </p>
    </article>
  );
}

function TransactionRow({ transaction, onDetail }) {
  const sourceStyle = getSourceStyle(transaction.source);
  const statusStyle = getStatusStyle(transaction.status);
  const isIncoming = Number(transaction.stars || 0) >= 0;

  return (
    <tr className="border-b border-[#EEF2F6] align-middle text-[14px] font-semibold text-[#64748B] last:border-b-0 sm:text-[15px]">
      <td className="whitespace-nowrap px-5 py-5 font-mono text-[13px] font-black text-[#94A3B8] sm:px-8">
        {transaction.id}
      </td>

      <td className="whitespace-nowrap px-5 py-5">
        <div className="flex items-center gap-4">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-black text-white sm:h-11 sm:w-11 sm:text-[14px]"
            style={{ backgroundColor: transaction.avatarColor }}
          >
            {transaction.memberInitial}
          </div>

          <div>
            <p className="text-[15px] font-black leading-none text-[#171C26] sm:text-[16px]">
              {transaction.memberName}
            </p>

            <p className="mt-2 text-[12px] font-semibold leading-none text-[#94A3B8] sm:text-[13px]">
              {transaction.memberEmail}
            </p>
          </div>
        </div>
      </td>

      <td className="whitespace-nowrap px-5 py-5">
        <span className="font-black" style={{ color: sourceStyle.color }}>
          {transaction.source}
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-5">
        <span
          className={`inline-flex items-center gap-2 font-black ${
            isIncoming ? "text-[#16A34A]" : "text-[#EF4444]"
          }`}
        >
          {isIncoming ? "↗" : "↘"} {isIncoming ? "+" : ""}
          {formatNumber(transaction.stars)}
          <Star size={15} fill="#FFC328" className="text-[#FFC328]" />
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-5">
        {Number(transaction.bonus || 0) > 0 ? (
          <span className="inline-flex items-center gap-1 font-black text-[#F59E0B]">
            +{formatNumber(transaction.bonus)}
            <Star size={14} fill="#FFC328" className="text-[#FFC328]" />
          </span>
        ) : (
          <span className="font-black text-[#94A3B8]">—</span>
        )}
      </td>

      <td className="whitespace-nowrap px-5 py-5">{transaction.date}</td>

      <td className="whitespace-nowrap px-5 py-5">
        <span
          className={`rounded-full px-4 py-2 text-[13px] font-black sm:text-[14px] ${statusStyle}`}
        >
          {transaction.status}
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-5 text-center">
        <button
          type="button"
          onClick={onDetail}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#94A3B8] transition hover:bg-[#F8FAFC]"
          title="Lihat Detail"
        >
          <Eye size={18} />
        </button>
      </td>
    </tr>
  );
}

function AddStarTransactionModal({ onClose, onSubmit, onError }) {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.memberName.trim() ||
      !form.memberEmail.trim() ||
      !form.source ||
      !form.stars ||
      !form.date.trim() ||
      !form.status
    ) {
      onError();
      return;
    }

    const rawStars = Math.abs(Number(form.stars || 0));
    const finalStars =
      form.transactionType === "keluar" ? rawStars * -1 : rawStars;

    onSubmit({
      memberName: form.memberName,
      memberEmail: form.memberEmail,
      memberInitial: getInitial(form.memberName),
      avatarColor: getAvatarColor(form.memberName),
      source: form.source,
      stars: finalStars,
      bonus: Number(form.bonus || 0),
      date: form.date,
      status: form.status,
    });
  };

  return (
    <div className="fixed inset-0 z-[1400] flex items-center justify-center bg-black/45 px-3 py-4">
      <div className="max-h-[92vh] w-full max-w-[640px] overflow-hidden rounded-[22px] bg-white shadow-2xl">
        <div className="bg-[#FFC328] px-5 py-5 text-[#171C26] sm:px-7 sm:py-6">
          <h3 className="text-[22px] font-black leading-tight sm:text-[28px]">
            Tambah Transaksi Bintang
          </h3>

          <p className="mt-2 text-[14px] font-bold leading-6 text-[#334155] sm:text-[16px]">
            Isi data transaksi bintang dengan lengkap dan benar.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-h-[calc(92vh-104px)] overflow-y-auto px-5 py-5 sm:px-7 sm:py-6"
        >
          <div className="space-y-5">
            <FormInput
              label="Nama Member"
              required
              value={form.memberName}
              placeholder="Contoh: Bunda Sari"
              onChange={(value) => handleChange("memberName", value)}
            />

            <FormInput
              label="Email Member"
              required
              value={form.memberEmail}
              placeholder="member@email.com"
              onChange={(value) => handleChange("memberEmail", value)}
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label>
                <FormLabel required>Sumber</FormLabel>

                <select
                  value={form.source}
                  onChange={(event) => handleChange("source", event.target.value)}
                  className="h-[50px] w-full rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 text-[15px] font-black text-[#64748B] outline-none"
                >
                  {sourceOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <FormLabel required>Tipe</FormLabel>

                <select
                  value={form.transactionType}
                  onChange={(event) =>
                    handleChange("transactionType", event.target.value)
                  }
                  className="h-[50px] w-full rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 text-[15px] font-black text-[#64748B] outline-none"
                >
                  <option value="masuk">Bintang Masuk</option>
                  <option value="keluar">Bintang Keluar</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <StarInput
                label="Jumlah Bintang"
                required
                value={form.stars}
                onChange={(value) => handleChange("stars", value)}
              />

              <StarInput
                label="Bonus"
                value={form.bonus}
                onChange={(value) => handleChange("bonus", value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormInput
                label="Tanggal"
                required
                value={form.date}
                placeholder="10 Jun 2026"
                onChange={(value) => handleChange("date", value)}
              />

              <label>
                <FormLabel required>Status</FormLabel>

                <select
                  value={form.status}
                  onChange={(event) => handleChange("status", event.target.value)}
                  className="h-[50px] w-full rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 text-[15px] font-black text-[#64748B] outline-none"
                >
                  {statusOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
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
                className="h-[50px] rounded-[16px] bg-[#FFC328] text-[15px] font-black text-[#171C26] shadow-[0_12px_24px_rgba(255,195,40,0.22)] sm:h-[56px] sm:rounded-[18px] sm:text-[18px]"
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

function TransactionDetailModal({ transaction, onClose }) {
  return (
    <div className="fixed inset-0 z-[1500] flex items-center justify-center bg-black/50 px-4 py-5">
      <div className="w-full max-w-[520px] rounded-[24px] bg-white p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[13px] font-black uppercase tracking-[0.08em] text-[#FFC328]">
              Detail Transaksi
            </p>

            <h3 className="mt-2 text-[22px] font-black text-[#171C26]">
              {transaction.id}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAF1] text-[#64748B]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <DetailLine label="Member" value={transaction.memberName} />
          <DetailLine label="Email" value={transaction.memberEmail} />
          <DetailLine label="Sumber" value={transaction.source} />
          <DetailLine
            label="Jumlah Bintang"
            value={`${transaction.stars >= 0 ? "+" : ""}${formatNumber(
              transaction.stars
            )} bintang`}
          />
          <DetailLine
            label="Bonus"
            value={
              Number(transaction.bonus || 0) > 0
                ? `+${formatNumber(transaction.bonus)} bintang`
                : "—"
            }
          />
          <DetailLine label="Tanggal" value={transaction.date} />
          <DetailLine label="Status" value={transaction.status} />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-7 h-12 w-full rounded-full bg-[#FFC328] text-[15px] font-black text-[#171C26]"
        >
          Tutup
        </button>
      </div>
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
        className="h-[50px] w-full rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-4 text-[15px] font-medium text-[#171C26] outline-none placeholder:text-[#94A3B8] focus:border-[#FFC328]"
      />
    </label>
  );
}

function StarInput({ label, required, value, onChange }) {
  return (
    <label className="block">
      <FormLabel required={required}>{label}</FormLabel>

      <div className="flex h-[50px] items-center gap-3 rounded-[16px] border border-[#E1E7EF] bg-[#F8FAFC] px-4">
        <Star size={20} fill="#FFC328" className="shrink-0 text-[#FFC328]" />

        <input
          type="number"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-full w-full min-w-0 bg-transparent text-[16px] font-black text-[#171C26] outline-none"
        />
      </div>
    </label>
  );
}

function DetailLine({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-5 rounded-[18px] bg-[#F8FAFC] px-4 py-3">
      <p className="text-[14px] font-bold text-[#64748B]">{label}</p>

      <div className="text-right text-[14px] font-black text-[#171C26]">
        {value}
      </div>
    </div>
  );
}

function getSourceStyle(source) {
  if (source === "Online Purchase") return { color: "#0EA5F5" };
  if (source === "Bonus Registrasi") return { color: "#16A34A" };
  if (source === "Redeem Reward") return { color: "#EF4444" };
  if (source === "Klaim Offline") return { color: "#FF6B00" };
  if (source === "Bonus Referral") return { color: "#A855F7" };

  return { color: "#64748B" };
}

function getStatusStyle(status) {
  if (status === "Berhasil") return "bg-[#EAFBF1] text-[#16A34A]";
  if (status === "Selesai") return "bg-[#E4F5FF] text-[#0EA5F5]";
  if (status === "Gagal") return "bg-[#FEECEC] text-[#EF4444]";

  return "bg-[#F8FAFC] text-[#64748B]";
}

function getInitial(name) {
  return String(name || "MB")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getAvatarColor(name) {
  const colors = ["#1EA0FF", "#FF6B00", "#FFC328", "#22C55E", "#A855F7"];
  const index = String(name || "").length % colors.length;

  return colors[index];
}