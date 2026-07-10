"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import {
  dashboardProducts,
  PRODUCTS_STORAGE_KEY,
} from "@/data/dashboard/dashboardProducts";
import {
  Box,
  CheckSquare,
  ShoppingCart,
  AlertTriangle,
  Plus,
  Search,
  Edit3,
  Trash2,
  Upload,
  Save,
  X,
  ArrowLeft,
} from "lucide-react";

const ADMIN_PRODUCTS_STORAGE_KEY = PRODUCTS_STORAGE_KEY || "mejiku-products-v1";
const ADMIN_PRODUCT_API_URL = process.env.NEXT_PUBLIC_ADMIN_API_URL;

const productCategories = ["Edugame", "Buku", "Worksheet", "Paket Bundling"];

const themeColors = [
  { name: "Biru", value: "#2196F3", bg: "#EAF8FF", border: "#009EFF" },
  { name: "Oranye", value: "#FF7900", bg: "#FFF0E8", border: "#FF8A4C" },
  { name: "Kuning", value: "#FAB800", bg: "#FFF9D9", border: "#FAB800" },
  { name: "Hijau", value: "#22C55E", bg: "#EAFBF1", border: "#22C55E" },
  { name: "Ungu", value: "#8B5CF6", bg: "#F5EEFF", border: "#8B5CF6" },
  { name: "Pink", value: "#EC4899", bg: "#FFF0F7", border: "#EC4899" },
  { name: "Cyan", value: "#0EA5E9", bg: "#EAF8FF", border: "#0EA5E9" },
  { name: "Abu", value: "#64748B", bg: "#F1F5F9", border: "#64748B" },
];

const emptyForm = {
  title: "",
  detailName: "",
  description: "",
  detailText: "",
  bulletsText: "",
  category: "Edugame",
  tags: "",
  unitPrice: "",
  stock: "",
  unlimitedStock: false,
  weight: "",
  minAge: "4",
  maxAge: "8",
  duration: "",
  minPlayer: "2",
  maxPlayer: "4",
  status: "Tersedia",
  image: "",
  imagesText: "",
  color: "#2196F3",
  downloadUrl: "",
};

function safeNumber(value, fallback = 0) {
  const number = Number(String(value || "").replace(/[^\d]/g, ""));
  return Number.isFinite(number) ? number : fallback;
}

function formatNumber(value) {
  return safeNumber(value).toLocaleString("id-ID");
}

function formatRupiah(value) {
  const number = safeNumber(value);

  if (number <= 0) return "Gratis";

  return `Rp${number.toLocaleString("id-ID")}`;
}

function createSlug(text) {
  const base = String(text || "produk")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  return `${base || "produk"}-${Date.now()}`;
}

function parseLines(text) {
  return String(text || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseImages(text, mainImage) {
  const extraImages = String(text || "")
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);

  const allImages = [mainImage, ...extraImages].filter(Boolean);

  return Array.from(new Set(allImages));
}

function buildDefaultBullets(form) {
  return [
    `● Jenis Produk: ${form.category || "Edugame"}.`,
    `● Tags: ${form.tags || "-"}.`,
    `● Usia Pemain: ${safeNumber(form.minAge, 4)} tahun ke atas.`,
    `● Jumlah Pemain: ${safeNumber(form.minPlayer, 2)}-${safeNumber(
      form.maxPlayer,
      4
    )} pemain.`,
    `● Durasi Permainan: ${safeNumber(form.duration, 30)} menit.`,
    "● Produk dapat dikelola melalui dashboard admin.",
  ];
}

function normalizeProduct(item, index = 0) {
  const unitPrice = safeNumber(item?.unitPrice ?? item?.harga ?? item?.price);
  const image = item?.image || item?.gambar || "/dashboard/products/product-1.png";

  const images =
    Array.isArray(item?.images) && item.images.length > 0
      ? item.images
      : [image];

  return {
    id: item?.id || item?.slug || `PRD-${index + 1}`,
    slug: item?.slug || createSlug(item?.title || item?.nama || "produk"),
    title: item?.title || item?.nama || "Produk Mejiku",
    detailName:
      item?.detailName || item?.title || item?.nama || "Produk Mejiku",
    description:
      item?.description ||
      item?.deskripsi ||
      "Deskripsi produk belum tersedia.",
    detailText:
      item?.detailText ||
      item?.description ||
      item?.deskripsi ||
      "Detail produk belum tersedia.",
    category: item?.category || item?.kategori || "Edugame",
    tags: item?.tags || "",
    age: item?.age || "Usia 4-8 Tahun",
    price: item?.price || formatRupiah(unitPrice),
    unitPrice,
    originalPrice: safeNumber(item?.originalPrice, unitPrice),
    isFree: unitPrice <= 0 || item?.isFree === true,
    stock:
      item?.stock === "Unlimited" || item?.unlimitedStock
        ? "Unlimited"
        : safeNumber(item?.stock, 0),
    unlimitedStock:
      item?.stock === "Unlimited" || item?.unlimitedStock === true,
    sold: safeNumber(item?.sold, 0),
    weight: safeNumber(item?.weight, 0),
    minAge: safeNumber(item?.minAge, 4),
    maxAge: safeNumber(item?.maxAge, 8),
    duration: safeNumber(item?.duration, 30),
    minPlayer: safeNumber(item?.minPlayer, 2),
    maxPlayer: safeNumber(item?.maxPlayer, 4),
    status: item?.status || "Tersedia",
    color: item?.color || themeColors[index % themeColors.length].value,
    image,
    images,
    downloadUrl: item?.downloadUrl || "",
    bullets: Array.isArray(item?.bullets)
      ? item.bullets
      : [
          `● Jenis Produk: ${item?.category || "Edugame"}.`,
          `● Usia Pemain: ${item?.age || "Usia 4-8 Tahun"}.`,
          "● Cocok untuk kegiatan belajar anak.",
        ],
  };
}

function getTheme(color) {
  return themeColors.find((item) => item.value === color) || themeColors[0];
}

function readLocalProducts() {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(ADMIN_PRODUCTS_STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed.map(normalizeProduct);
      }
    }

    const initialProducts = dashboardProducts.map(normalizeProduct);

    localStorage.setItem(
      ADMIN_PRODUCTS_STORAGE_KEY,
      JSON.stringify(initialProducts)
    );

    return initialProducts;
  } catch {
    return dashboardProducts.map(normalizeProduct);
  }
}

function writeLocalProducts(products) {
  if (typeof window === "undefined") return;

  localStorage.setItem(ADMIN_PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  window.dispatchEvent(new Event("mejiku-products-updated"));
}

async function getAdminProducts() {
  if (ADMIN_PRODUCT_API_URL) {
    try {
      const response = await fetch(`${ADMIN_PRODUCT_API_URL}/products`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) throw new Error("Gagal mengambil data produk");

      const result = await response.json();
      const data = Array.isArray(result) ? result : result?.data;

      if (Array.isArray(data)) {
        return data.map(normalizeProduct);
      }
    } catch {
      return readLocalProducts();
    }
  }

  return readLocalProducts();
}

async function createAdminProduct(payload) {
  if (ADMIN_PRODUCT_API_URL) {
    try {
      const response = await fetch(`${ADMIN_PRODUCT_API_URL}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Gagal menambah produk");

      const result = await response.json();

      return result?.data || result;
    } catch {
      const products = readLocalProducts();
      const updated = [payload, ...products];

      writeLocalProducts(updated);

      return payload;
    }
  }

  const products = readLocalProducts();
  const updated = [payload, ...products];

  writeLocalProducts(updated);

  return payload;
}

async function editAdminProduct(id, payload) {
  if (ADMIN_PRODUCT_API_URL) {
    try {
      const response = await fetch(`${ADMIN_PRODUCT_API_URL}/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Gagal mengedit produk");

      const result = await response.json();

      return result?.data || result;
    } catch {
      const products = readLocalProducts();
      const updated = products.map((item) =>
        item.id === id || item.slug === id ? payload : item
      );

      writeLocalProducts(updated);

      return payload;
    }
  }

  const products = readLocalProducts();
  const updated = products.map((item) =>
    item.id === id || item.slug === id ? payload : item
  );

  writeLocalProducts(updated);

  return payload;
}

async function removeAdminProduct(id) {
  if (ADMIN_PRODUCT_API_URL) {
    try {
      const response = await fetch(`${ADMIN_PRODUCT_API_URL}/products/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Gagal menghapus produk");

      return true;
    } catch {
      const products = readLocalProducts();
      const updated = products.filter(
        (item) => item.id !== id && item.slug !== id
      );

      writeLocalProducts(updated);

      return true;
    }
  }

  const products = readLocalProducts();
  const updated = products.filter((item) => item.id !== id && item.slug !== id);

  writeLocalProducts(updated);

  return true;
}

function StatCard({ icon, label, value, color = "blue" }) {
  const colorMap = {
    blue: "bg-[#EAF8FF] text-[#009EFF]",
    green: "bg-[#E8FFF2] text-[#16A34A]",
    yellow: "bg-[#FFF8DD] text-[#F59E0B]",
    orange: "bg-[#FFF0E8] text-[#FF7900]",
    red: "bg-[#FFECEC] text-[#EF4444]",
  };

  return (
    <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.08)] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="text-[26px]">{icon}</div>

        <span
          className={`rounded-full px-3 py-1 text-[12px] font-black sm:text-[13px] ${
            colorMap[color] || colorMap.blue
          }`}
        >
          {label}
        </span>
      </div>

      <h3 className="mt-6 text-[26px] font-black leading-none text-[#171C26] sm:text-[30px]">
        {value}
      </h3>
    </div>
  );
}

function PopupAlert({ popup, onClose }) {
  if (!popup) return null;

  const success = popup.type === "success";

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/45 px-4">
      <div className="relative w-full max-w-[360px] rounded-[26px] bg-white p-6 text-center shadow-2xl sm:max-w-[420px] sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className={`absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full border-[5px] bg-white ${
            success
              ? "border-[#22C55E] text-[#22C55E]"
              : "border-[#FF2D3D] text-[#FF2D3D]"
          }`}
        >
          <X size={20} strokeWidth={4} />
        </button>

        <div
          className={`absolute left-0 right-0 top-0 h-2 rounded-t-[26px] ${
            success ? "bg-[#22C55E]" : "bg-[#FF2D3D]"
          }`}
        />

        <h2
          className={`mt-5 text-[24px] font-black leading-tight sm:text-[28px] ${
            success ? "text-[#22C55E]" : "text-[#FF0918]"
          }`}
        >
          {success ? "Berhasil menyimpan Data!" : "Gagal Menyimpan Data!"}
        </h2>

        <p className="mt-5 text-[15px] font-semibold text-[#6B7280] sm:text-[17px]">
          {popup.message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className={`mt-7 h-12 w-full rounded-[18px] text-[17px] font-black text-white shadow-lg ${
            success ? "bg-[#22C55E]" : "bg-[#FF2D3D]"
          }`}
        >
          OK
        </button>
      </div>
    </div>
  );
}

function FieldLabel({ children, required = false }) {
  return (
    <label className="mb-2 block text-[14px] font-black text-[#334155]">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );
}

function TextInput(props) {
  return (
    <input
      {...props}
      className={`h-12 w-full rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[15px] font-semibold outline-none focus:border-[#009EFF] disabled:opacity-60 ${
        props.className || ""
      }`}
    />
  );
}

function TextArea(props) {
  return (
    <textarea
      {...props}
      className={`min-h-[110px] w-full resize-none rounded-[22px] border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-[15px] font-semibold outline-none focus:border-[#009EFF] ${
        props.className || ""
      }`}
    />
  );
}

function SelectInput(props) {
  return (
    <select
      {...props}
      className={`h-12 w-full rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[15px] font-semibold outline-none focus:border-[#009EFF] ${
        props.className || ""
      }`}
    />
  );
}

function ProductFormModal({
  mode,
  open,
  form,
  setForm,
  onClose,
  onSubmit,
  fileInputRef,
  handleImageUpload,
}) {
  if (!open) return null;

  const title = mode === "edit" ? "Edit Produk" : "Tambah Produk Baru";

  return (
    <div className="fixed inset-0 z-[1600] overflow-y-auto bg-black/70 px-3 py-5 sm:px-5">
      <div className="mx-auto w-full max-w-[1120px]">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-[18px] font-black text-white"
          >
            <ArrowLeft size={22} />
            <span>{title}</span>
          </button>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-full border-2 border-white px-5 text-[14px] font-black text-white"
            >
              × Batal
            </button>

            <button
              type="button"
              onClick={onSubmit}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#FF7900] px-5 text-[14px] font-black text-white"
            >
              <Save size={17} />
              Simpan Produk
            </button>
          </div>
        </div>

        <p className="-mt-3 mb-6 text-[13px] font-bold text-[#94A3B8]">
          Isi data produk, detail halaman produk, harga, stok, dan gambar.
        </p>

        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <div className="space-y-5">
            <section className="rounded-[24px] bg-white p-5 shadow-xl sm:p-7">
              <h3 className="text-[18px] font-black text-[#171C26]">
                Informasi Dasar
              </h3>

              <div className="mt-4 h-px bg-[#EEF2F6]" />

              <div className="mt-6 grid gap-5">
                <div>
                  <FieldLabel required>Nama Produk</FieldLabel>

                  <TextInput
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        title: e.target.value,
                        detailName: prev.detailName || e.target.value,
                      }))
                    }
                    placeholder="contoh: Geometry Treasure"
                  />
                </div>

                <div>
                  <FieldLabel required>Deskripsi Produk di Card</FieldLabel>

                  <TextArea
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Tuliskan deskripsi singkat untuk tampilan card..."
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel required>Kategori</FieldLabel>

                    <SelectInput
                      value={form.category}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          category: e.target.value,
                        }))
                      }
                    >
                      {productCategories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </SelectInput>
                  </div>

                  <div>
                    <FieldLabel>Tags</FieldLabel>

                    <TextInput
                      value={form.tags}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          tags: e.target.value,
                        }))
                      }
                      placeholder="geometri, matematika, edukasi"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-[24px] bg-white p-5 shadow-xl sm:p-7">
              <h3 className="text-[18px] font-black text-[#171C26]">
                Detail Halaman Produk
              </h3>

              <div className="mt-4 h-px bg-[#EEF2F6]" />

              <div className="mt-6 grid gap-5">
                <div>
                  <FieldLabel>Nama Detail Produk</FieldLabel>

                  <TextInput
                    value={form.detailName}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        detailName: e.target.value,
                      }))
                    }
                    placeholder="contoh: Geometry Treasure"
                  />

                  <p className="mt-2 text-[12px] font-semibold text-[#94A3B8]">
                    Ini yang muncul di halaman detail produk user.
                  </p>
                </div>

                <div>
                  <FieldLabel required>Deskripsi Detail Produk</FieldLabel>

                  <TextArea
                    value={form.detailText}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        detailText: e.target.value,
                      }))
                    }
                    placeholder='contoh: Asah "Number Sense" si kecil dengan cara menyenangkan...'
                    className="min-h-[140px]"
                  />
                </div>

                <div>
                  <FieldLabel>Poin Detail Produk</FieldLabel>

                  <TextArea
                    value={form.bulletsText}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        bulletsText: e.target.value,
                      }))
                    }
                    placeholder={`● Domain Konten: Geometri dasar.\n● Jumlah Pemain: 1-4 pemain.\n● Usia Pemain: 4 tahun ke atas.`}
                    className="min-h-[150px]"
                  />

                  <p className="mt-2 text-[12px] font-semibold text-[#94A3B8]">
                    Tulis 1 poin per baris. Ini akan tampil di halaman detail.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel>Link Download PDF</FieldLabel>

                    <TextInput
                      value={form.downloadUrl}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          downloadUrl: e.target.value,
                        }))
                      }
                      placeholder="/dashboard/downloads/file.pdf"
                    />
                  </div>

                  <div>
                    <FieldLabel>Gambar Detail Tambahan</FieldLabel>

                    <TextInput
                      value={form.imagesText}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          imagesText: e.target.value,
                        }))
                      }
                      placeholder="/gambar-2.png, /gambar-3.png"
                    />
                  </div>
                </div>

                <p className="text-[12px] font-semibold text-[#94A3B8]">
                  Kalau gambar utama sudah diupload, otomatis masuk gambar detail
                  pertama. Kolom gambar tambahan boleh dikosongkan.
                </p>
              </div>
            </section>

            <section className="rounded-[24px] bg-white p-5 shadow-xl sm:p-7">
              <h3 className="text-[18px] font-black text-[#171C26]">
                Harga & Stok
              </h3>

              <div className="mt-4 h-px bg-[#EEF2F6]" />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel required>Harga (Rp)</FieldLabel>

                  <TextInput
                    value={form.unitPrice}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        unitPrice: e.target.value,
                      }))
                    }
                    placeholder="Masukkan Harga"
                    inputMode="numeric"
                  />
                </div>

                <div>
                  <FieldLabel required>Stok</FieldLabel>

                  <TextInput
                    value={form.stock}
                    disabled={form.unlimitedStock}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        stock: e.target.value,
                      }))
                    }
                    placeholder="Masukkan Stok"
                    inputMode="numeric"
                  />

                  <label className="mt-3 flex items-center gap-2 text-[13px] font-bold text-[#64748B]">
                    <input
                      type="checkbox"
                      checked={form.unlimitedStock}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          unlimitedStock: e.target.checked,
                          stock: e.target.checked ? "Unlimited" : "",
                        }))
                      }
                    />
                    Stok tidak terbatas produk digital
                  </label>
                </div>

                <div className="sm:col-span-2">
                  <FieldLabel>Berat Produk (gram)</FieldLabel>

                  <TextInput
                    value={form.weight}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        weight: e.target.value,
                      }))
                    }
                    placeholder="Masukkan Berat Produk"
                    inputMode="numeric"
                  />

                  <p className="mt-2 text-[12px] font-semibold text-[#94A3B8]">
                    Untuk produk fisik digunakan kalkulasi ongkos kirim.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-[24px] bg-white p-5 shadow-xl sm:p-7">
              <h3 className="text-[18px] font-black text-[#171C26]">
                Detail Permainan
              </h3>

              <div className="mt-4 h-px bg-[#EEF2F6]" />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel required>Rentang Usia</FieldLabel>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <TextInput
                      value={form.minAge}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          minAge: e.target.value,
                        }))
                      }
                      inputMode="numeric"
                    />

                    <span className="font-black text-[#94A3B8]">-</span>

                    <TextInput
                      value={form.maxAge}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          maxAge: e.target.value,
                        }))
                      }
                      inputMode="numeric"
                    />
                  </div>
                </div>

                <div>
                  <FieldLabel>Durasi Main (menit)</FieldLabel>

                  <TextInput
                    value={form.duration}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        duration: e.target.value,
                      }))
                    }
                    placeholder="Masukkan Durasi"
                    inputMode="numeric"
                  />
                </div>

                <div>
                  <FieldLabel>Jumlah Pemain</FieldLabel>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <TextInput
                      value={form.minPlayer}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          minPlayer: e.target.value,
                        }))
                      }
                      inputMode="numeric"
                    />

                    <span className="font-black text-[#94A3B8]">-</span>

                    <TextInput
                      value={form.maxPlayer}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          maxPlayer: e.target.value,
                        }))
                      }
                      inputMode="numeric"
                    />
                  </div>
                </div>

                <div>
                  <FieldLabel>Status Produk</FieldLabel>

                  <SelectInput
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status: e.target.value,
                      }))
                    }
                  >
                    <option value="Tersedia">Tersedia</option>
                    <option value="Stok Habis">Stok Habis</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </SelectInput>
                </div>
              </div>
            </section>

            <section className="rounded-[24px] bg-white p-5 shadow-xl sm:p-7">
              <h3 className="text-[18px] font-black text-[#171C26]">
                Gambar Produk
              </h3>

              <div className="mt-4 h-px bg-[#EEF2F6]" />

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp"
                className="hidden"
                onChange={handleImageUpload}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-6 flex min-h-[210px] w-full flex-col items-center justify-center rounded-[22px] border-2 border-dashed border-[#E2E8F0] bg-white px-4 text-center"
              >
                {form.image ? (
                  <div className="relative h-[200px] w-full overflow-hidden rounded-[18px] bg-[#F8FAFC]">
                    <img
                      src={form.image}
                      alt="Preview Produk"
                      className="h-full w-full object-contain"
                    />

                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 text-white">
                      <Upload size={28} />

                      <span className="mt-2 rounded-full bg-[#009EFF] px-4 py-2 text-[13px] font-black">
                        Upload Gambar Produk
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#EAF8FF] text-[#009EFF]">
                      <Upload size={30} />
                    </span>

                    <p className="mt-4 text-[16px] font-black text-[#171C26]">
                      Upload Gambar Produk
                    </p>

                    <p className="mt-2 text-[13px] font-semibold text-[#94A3B8]">
                      PNG, JPG, WebP. Maks 5MB. Rekomendasi 800×800px
                    </p>

                    <span className="mt-4 rounded-full border border-[#009EFF] px-5 py-2 text-[13px] font-black text-[#009EFF]">
                      Pilih File
                    </span>
                  </>
                )}
              </button>
            </section>
          </div>

          <aside className="space-y-5">
            <section className="rounded-[24px] bg-white p-5 shadow-xl sm:p-7">
              <h3 className="text-[18px] font-black text-[#171C26]">
                Warna Tema
              </h3>

              <div className="mt-4 h-px bg-[#EEF2F6]" />

              <p className="mt-5 text-[13px] font-semibold text-[#94A3B8]">
                Warna kartu produk di dashboard.
              </p>

              <div className="mt-5 grid grid-cols-4 gap-3">
                {themeColors.map((item) => {
                  const active = form.color === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          color: item.value,
                        }))
                      }
                      className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
                        active
                          ? "border-[5px] border-[#1E293B] bg-white"
                          : "border border-transparent"
                      }`}
                    >
                      <span
                        className="block h-8 w-8 rounded-full"
                        style={{ backgroundColor: item.value }}
                      />
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-[24px] bg-white p-5 shadow-xl sm:p-7">
              <h3 className="text-[18px] font-black text-[#171C26]">
                Preview Card
              </h3>

              <ProductCard
                product={{
                  ...normalizeProduct({
                    ...form,
                    unitPrice: form.unitPrice,
                    title: form.title || "Nama Produk",
                    description:
                      form.description || "Deskripsi produk akan tampil di sini.",
                    stock: form.unlimitedStock ? "Unlimited" : form.stock || 0,
                    image: form.image || "/dashboard/products/product-1.png",
                    age: `Usia ${safeNumber(form.minAge, 4)}-${safeNumber(
                      form.maxAge,
                      8
                    )} Tahun`,
                  }),
                  color: form.color,
                }}
                preview
              />
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onEdit, onDelete, preview = false }) {
  const theme = getTheme(product.color);
  const lowStock =
    product.stock !== "Unlimited" &&
    safeNumber(product.stock) > 0 &&
    safeNumber(product.stock) <= 10;

  return (
    <article
      className="flex h-full flex-col rounded-[22px] border-2 p-3 shadow-sm"
      style={{
        backgroundColor: theme.bg,
        borderColor: theme.border,
      }}
    >
      <div className="rounded-[18px] bg-white p-3">
        <img
          src={product.image || "/dashboard/products/product-1.png"}
          alt={product.title}
          className="h-[145px] w-full object-contain sm:h-[170px] lg:h-[190px]"
          onError={(e) => {
            e.currentTarget.src = "/dashboard/products/product-1.png";
          }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#FFF3C4] px-3 py-1 text-[11px] font-black text-[#B7791F]">
          {product.category}
        </span>

        {lowStock && (
          <span className="rounded-full bg-[#FFECEC] px-3 py-1 text-[11px] font-black text-[#EF4444]">
            Stok rendah
          </span>
        )}
      </div>

      <h3 className="mt-3 line-clamp-2 text-[14px] font-black leading-tight text-[#171C26] sm:text-[15px]">
        {product.title}
      </h3>

      <p className="mt-1 line-clamp-2 text-[11px] font-semibold leading-relaxed text-[#64748B]">
        {product.description}
      </p>

      <div className="mt-3 space-y-1 text-[11px] font-bold text-[#64748B]">
        <div className="flex justify-between gap-2">
          <span>Harga</span>
          <span className="text-[#009EFF]">
            {formatRupiah(product.unitPrice)}
          </span>
        </div>

        <div className="flex justify-between gap-2">
          <span>Stok</span>
          <span>{product.stock}</span>
        </div>

        <div className="flex justify-between gap-2">
          <span>Usia</span>
          <span>{product.age}</span>
        </div>
      </div>

      {!preview && (
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <button
            type="button"
            onClick={() => onEdit(product)}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-[#009EFF] bg-white text-[12px] font-black text-[#173B75]"
          >
            <Edit3 size={14} />
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(product)}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-[#EF4444] text-[12px] font-black text-white"
          >
            <Trash2 size={14} />
            Hapus
          </button>
        </div>
      )}
    </article>
  );
}

export default function AdminProductPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [stockFilter, setStockFilter] = useState("Semua");
  const [priceFilter, setPriceFilter] = useState("Semua");
  const [modalOpen, setModalOpen] = useState(false);
  const [formMode, setFormMode] = useState("add");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [popup, setPopup] = useState(null);

  const fileInputRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    async function loadProducts() {
      const data = await getAdminProducts();

      if (mounted) {
        setProducts(data);
      }
    }

    loadProducts();

    return () => {
      mounted = false;
    };
  }, []);

  const stats = useMemo(() => {
    const total = products.length;
    const active = products.filter((item) => item.status === "Tersedia").length;
    const lowStock = products.filter(
      (item) =>
        item.stock !== "Unlimited" &&
        safeNumber(item.stock) > 0 &&
        safeNumber(item.stock) <= 10
    ).length;
    const sold = products.reduce((sum, item) => sum + safeNumber(item.sold), 0);

    return { total, active, lowStock, sold };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const keyword = search.toLowerCase();

    return products.filter((item) => {
      const matchSearch =
        item.title?.toLowerCase().includes(keyword) ||
        item.description?.toLowerCase().includes(keyword) ||
        item.category?.toLowerCase().includes(keyword);

      const matchCategory = category === "Semua" || item.category === category;

      const matchStock =
        stockFilter === "Semua" ||
        (stockFilter === "Tersedia" &&
          (item.stock === "Unlimited" || safeNumber(item.stock) > 0)) ||
        (stockFilter === "Stok Habis" &&
          item.stock !== "Unlimited" &&
          safeNumber(item.stock) <= 0);

      const matchPrice =
        priceFilter === "Semua" ||
        (priceFilter === "Gratis" && safeNumber(item.unitPrice) <= 0) ||
        (priceFilter === "Berbayar" && safeNumber(item.unitPrice) > 0);

      return matchSearch && matchCategory && matchStock && matchPrice;
    });
  }, [products, search, category, stockFilter, priceFilter]);

  function openAddModal() {
    setFormMode("add");
    setSelectedProduct(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEditModal(product) {
    const bulletsText = Array.isArray(product.bullets)
      ? product.bullets.join("\n")
      : "";

    const imagesText = Array.isArray(product.images)
      ? product.images.filter((img) => img !== product.image).join(", ")
      : "";

    setFormMode("edit");
    setSelectedProduct(product);

    setForm({
      title: product.title || "",
      detailName: product.detailName || product.title || "",
      description: product.description || "",
      detailText: product.detailText || product.description || "",
      bulletsText,
      category: product.category || "Edugame",
      tags: product.tags || "",
      unitPrice: String(product.unitPrice || ""),
      stock:
        product.stock === "Unlimited" ? "Unlimited" : String(product.stock || ""),
      unlimitedStock: product.stock === "Unlimited" || product.unlimitedStock,
      weight: String(product.weight || ""),
      minAge: String(product.minAge || 4),
      maxAge: String(product.maxAge || 8),
      duration: String(product.duration || 30),
      minPlayer: String(product.minPlayer || 2),
      maxPlayer: String(product.maxPlayer || 4),
      status: product.status || "Tersedia",
      image: product.image || "",
      imagesText,
      color: product.color || "#2196F3",
      downloadUrl: product.downloadUrl || "",
    });

    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setSelectedProduct(null);
    setForm(emptyForm);
  }

  function handleImageUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setPopup({
        type: "error",
        message: "Ukuran gambar maksimal 5MB.",
      });

      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.onerror = () => {
      setPopup({
        type: "error",
        message: "Gagal membaca gambar produk.",
      });
    };

    reader.readAsDataURL(file);
  }

  async function handleSubmit() {
    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.detailText.trim() ||
      !form.category.trim()
    ) {
      setPopup({
        type: "error",
        message:
          "Nama produk, deskripsi card, deskripsi detail, dan kategori wajib diisi.",
      });

      return;
    }

    try {
      const unitPrice = safeNumber(form.unitPrice);
      const stock = form.unlimitedStock ? "Unlimited" : safeNumber(form.stock);
      const slug = selectedProduct?.slug || createSlug(form.title);
      const image = form.image || "/dashboard/products/product-1.png";
      const images = parseImages(form.imagesText, image);

      const bulletsFromInput = parseLines(form.bulletsText);
      const bullets =
        bulletsFromInput.length > 0 ? bulletsFromInput : buildDefaultBullets(form);

      const payload = normalizeProduct({
        ...selectedProduct,
        ...form,
        id: selectedProduct?.id || `PRD-${Date.now()}`,
        slug,
        title: form.title,
        detailName: form.detailName || form.title,
        description: form.description,
        detailText: form.detailText,
        unitPrice,
        price: formatRupiah(unitPrice),
        isFree: unitPrice <= 0,
        stock,
        image,
        images,
        downloadUrl: form.downloadUrl,
        age: `Usia ${safeNumber(form.minAge, 4)}-${safeNumber(
          form.maxAge,
          8
        )} Tahun`,
        bullets,
      });

      let latest = [];

      if (formMode === "edit" && selectedProduct) {
        await editAdminProduct(selectedProduct.id || selectedProduct.slug, payload);

        latest = products.map((item) =>
          item.id === selectedProduct.id || item.slug === selectedProduct.slug
            ? payload
            : item
        );
      } else {
        await createAdminProduct(payload);

        latest = [payload, ...products];
      }

      setProducts(latest);
      writeLocalProducts(latest);
      closeModal();

      setPopup({
        type: "success",
        message:
          formMode === "edit"
            ? "Perubahan produk berhasil disimpan."
            : "Produk baru berhasil ditambahkan.",
      });
    } catch {
      setPopup({
        type: "error",
        message: "Terjadi kesalahan saat menyimpan data.",
      });
    }
  }

  async function handleDelete(product) {
    const confirmDelete = window.confirm(
      `Hapus produk "${product.title}" dari daftar?`
    );

    if (!confirmDelete) return;

    try {
      await removeAdminProduct(product.id || product.slug);

      const updated = products.filter(
        (item) => item.id !== product.id && item.slug !== product.slug
      );

      setProducts(updated);
      writeLocalProducts(updated);

      setPopup({
        type: "success",
        message: "Produk berhasil dihapus.",
      });
    } catch {
      setPopup({
        type: "error",
        message: "Gagal menghapus produk.",
      });
    }
  }

  return (
    <AdminLayout>
      <div className="mx-auto w-full max-w-[1280px] px-3 pb-10 sm:px-5 lg:px-7">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={<Box size={30} className="text-[#8B5E34]" />}
            label="Total Produk"
            value={formatNumber(stats.total)}
            color="orange"
          />

          <StatCard
            icon={<CheckSquare size={30} className="text-[#16A34A]" />}
            label="Produk Aktif"
            value={formatNumber(stats.active)}
            color="green"
          />

          <StatCard
            icon={<AlertTriangle size={30} className="text-[#F59E0B]" />}
            label="Stok Habis"
            value={formatNumber(stats.lowStock)}
            color="red"
          />

          <StatCard
            icon={<ShoppingCart size={30} className="text-[#64748B]" />}
            label="Total Terjual"
            value={formatNumber(stats.sold)}
            color="orange"
          />
        </div>

        <div className="mt-5 space-y-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari Produk..."
              className="h-11 w-full rounded-full border border-[#E2E8F0] bg-white pl-11 pr-4 text-[14px] font-semibold outline-none focus:border-[#009EFF]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            <button
              type="button"
              onClick={() => {
                setCategory("Semua");
                setStockFilter("Semua");
                setPriceFilter("Semua");
              }}
              className="h-10 rounded-full bg-[#009EFF] text-[13px] font-black text-white"
            >
              Semua
            </button>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-10 rounded-full border border-[#E2E8F0] bg-white px-3 text-center text-[13px] font-bold text-[#64748B] outline-none"
            >
              <option value="Semua">Jenis Produk</option>

              {productCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="h-10 rounded-full border border-[#E2E8F0] bg-white px-3 text-center text-[13px] font-bold text-[#64748B] outline-none"
            >
              <option value="Semua">Stok</option>
              <option value="Tersedia">Tersedia</option>
              <option value="Stok Habis">Stok Habis</option>
            </select>

            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="h-10 rounded-full border border-[#E2E8F0] bg-white px-3 text-center text-[13px] font-bold text-[#64748B] outline-none"
            >
              <option value="Semua">Harga</option>
              <option value="Gratis">Gratis</option>
              <option value="Berbayar">Berbayar</option>
            </select>

            <button
              type="button"
              onClick={openAddModal}
              className="col-span-2 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#FF7900] px-4 text-[13px] font-black text-white sm:col-span-1"
            >
              <Plus size={17} />
              Tambah Produk
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-7">
          {productCategories.map((group) => {
            const groupProducts = filteredProducts.filter(
              (item) => item.category === group
            );

            if (groupProducts.length === 0) return null;

            return (
              <section key={group}>
                <span className="inline-flex rounded-full bg-[#FFF3C4] px-4 py-1 text-[12px] font-black text-[#B7791F]">
                  {group}
                </span>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                  {groupProducts.map((product) => (
                    <ProductCard
                      key={product.id || product.slug}
                      product={product}
                      onEdit={openEditModal}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-10 rounded-[24px] border border-[#E2E8F0] bg-white p-8 text-center">
            <p className="text-[16px] font-black text-[#171C26]">
              Produk tidak ditemukan
            </p>

            <p className="mt-2 text-[13px] font-semibold text-[#64748B]">
              Coba ubah pencarian atau filter produk.
            </p>
          </div>
        )}

        <ProductFormModal
          mode={formMode}
          open={modalOpen}
          form={form}
          setForm={setForm}
          onClose={closeModal}
          onSubmit={handleSubmit}
          fileInputRef={fileInputRef}
          handleImageUpload={handleImageUpload}
        />

        <PopupAlert popup={popup} onClose={() => setPopup(null)} />
      </div>
    </AdminLayout>
  );
}