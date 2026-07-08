"use client";

import { useState } from "react";

const fields = [
  { name: "email", label: "Email", type: "email", placeholder: "sari.wahyuni@gmail.com" },
  { name: "fullName", label: "Nama Lengkap", type: "text", placeholder: "Sari Wahyuni" },
  { name: "phone", label: "No. Telepon", type: "tel", placeholder: "081234567890" },
  {
    name: "address",
    label: "Alamat",
    type: "textarea",
    placeholder: "Jl. Ki Ageng Pemanahan, Kragilan, Tamanan, Kec. Banguntapan...",
  },
  { name: "detailAddress", label: "Detail Alamat", type: "text", placeholder: "Perumahan Warna Warni" },
];

export default function EditRecipientForm({ initialValue, onSubmit }) {
  const [form, setForm] = useState(initialValue || {});
  const [saving, setSaving] = useState(false);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    await onSubmit(form);
    setSaving(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-3xl rounded-[28px] border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-7"
    >
      <h1 className="mb-6 text-[20px] font-black uppercase text-[#FF7900]">
        Edit Informasi Penerima
      </h1>

      <div className="space-y-4">
        {fields.map((field) => (
          <label key={field.name} className="block">
            <span className="mb-2 block text-[14px] font-bold text-[#6B7280]">{field.label}</span>
            {field.type === "textarea" ? (
              <textarea
                value={form[field.name] || ""}
                onChange={(event) => updateField(field.name, event.target.value)}
                placeholder={field.placeholder}
                rows={4}
                className="w-full resize-none rounded-xl border border-[#E5E7EB] px-4 py-3 text-[14px] font-semibold text-[#111827] outline-none transition focus:border-[#FF7900]"
              />
            ) : (
              <input
                type={field.type}
                value={form[field.name] || ""}
                onChange={(event) => updateField(field.name, event.target.value)}
                placeholder={field.placeholder}
                className="w-full rounded-xl border border-[#E5E7EB] px-4 py-3 text-[14px] font-semibold text-[#111827] outline-none transition focus:border-[#FF7900]"
              />
            )}
          </label>
        ))}
      </div>

      <button
        type="submit"
        disabled={saving}
        className="mt-6 w-full rounded-full bg-[#12A8FF] px-6 py-3 text-[15px] font-black text-white transition hover:bg-[#0893E3] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? "Menyimpan..." : "Simpan"}
      </button>
    </form>
  );
}
