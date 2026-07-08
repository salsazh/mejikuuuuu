"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProfile } from "@/app/hook/useProfile";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";
import { dashboardProducts } from "@/data/dashboard/dashboardProducts";
import {
  createCheckoutTransaction,
  defaultBuyer,
  formatRupiah,
  getBuyer,
  getSelectedPaymentMethod,
  getTransactions,
  getUnitPrice,
  maskPhone,
  postCheckoutToBackend,
  saveBuyer,
  saveTransactions,
} from "@/lib/commerce/commerceApi";

export default function PaymentProductPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [sourceInfo, setSourceInfo] = useState("Teman");
  const [otherSource, setOtherSource] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [agreePromo, setAgreePromo] = useState(false);
  const [profileFilled, setProfileFilled] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const [buyer, setBuyer] = useState(defaultBuyer);

  const params = useParams();
  const router = useRouter();

  const profileResult = useProfile();

  const user =
    profileResult?.profile ||
    profileResult?.user ||
    profileResult?.data ||
    {};

  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  const product = useMemo(() => {
    return dashboardProducts.find((item) => item.slug === slug);
  }, [slug]);

  const unitPrice = useMemo(() => {
    return getUnitPrice(product);
  }, [product]);

  const subtotal = unitPrice * quantity;
  const discount = 0;
  const securityFee = 0;
  const total = subtotal - discount + securityFee;

  useEffect(() => {
    setBuyer(getBuyer());
    setSelectedMethod(getSelectedPaymentMethod());
  }, []);

  useEffect(() => {
    if (profileFilled) return;
    if (!user || Object.keys(user).length === 0) return;

    setBuyer((prev) => {
      const nextBuyer = {
        ...prev,
        email: prev.email || user.email || "",
        name: user.nama || user.name || user.fullName || prev.name,
        phone: user.phone || user.noTelepon || user.telepon || prev.phone,
        address: user.address || user.alamat || prev.address,
      };

      saveBuyer(nextBuyer);
      return nextBuyer;
    });

    setProfileFilled(true);
  }, [user, profileFilled]);

  const productImage = product?.image || "/dashboard/products/product-2.png";
  const productName = product?.detailName || product?.title || "Produk";
  const productDescription =
    product?.description || "Belajar jadi lebih seru dan menyenangkan!";

  const handleMinus = () => {
    setQuantity((prev) => {
      if (prev <= 1) return 1;
      return prev - 1;
    });
  };

  const handlePlus = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleBuyerChange = (field, value) => {
    setBuyer((prev) => {
      const nextBuyer = {
        ...prev,
        [field]: value,
      };

      saveBuyer(nextBuyer);
      return nextBuyer;
    });
  };

  const handleEditLocation = () => {
    saveBuyer(buyer);
    router.push(`/dashboard/katalog/${slug}/pembayaran/edit-lokasi`);
  };

  const handleOpenPayment = () => {
    saveBuyer(buyer);
    router.push(`/dashboard/katalog/${slug}/pembayaran/metode-pembayaran`);
  };

  const handleCheckout = async () => {
    if (!agreeTerms || !selectedMethod || isCheckingOut) return;

    setIsCheckingOut(true);

    const transaction = createCheckoutTransaction({
      product,
      quantity,
      unitPrice,
      subtotal,
      discount,
      securityFee,
      total,
      buyer,
      paymentMethod: selectedMethod,
    });

    const payload = {
      productSlug: product?.slug,
      productName,
      quantity,
      unitPrice,
      subtotal,
      discount,
      securityFee,
      total,
      buyer,
      sourceInfo,
      otherSource,
      paymentMethod: selectedMethod,
      agreeTerms,
      agreePromo,
      transaction,
    };

    const backendResponse = await postCheckoutToBackend(payload);
    const finalTransaction = backendResponse?.data || transaction;

    const currentTransactions = getTransactions([]);
    saveTransactions([finalTransaction, ...currentTransactions]);

    setIsCheckingOut(false);
    router.push("/dashboard/riwayat-transaksi?success=1");
  };

  if (!product) {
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

        <main className="min-h-screen pt-[72px] lg:pl-[270px]">
          <div className="mx-auto flex min-h-[60vh] w-full max-w-[1180px] flex-col items-center justify-center px-4 text-center">
            <h1 className="text-[24px] font-black text-[#173B75]">
              Produk tidak ditemukan
            </h1>

            <button
              type="button"
              onClick={() => router.push("/dashboard/katalog")}
              className="mt-4 rounded-full bg-[#FF7900] px-6 py-3 text-[14px] font-black text-white"
            >
              Kembali ke Katalog
            </button>
          </div>
        </main>
      </div>
    );
  }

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

      <main className="min-h-screen pt-[72px] lg:pl-[270px]">
        <div className="mx-auto w-full max-w-[980px] px-3 pb-10 pt-3 sm:px-5 sm:pt-5 lg:px-8">
          <div className="mb-4 border-b border-[#EEF2F6] pb-4">
            <button
              type="button"
              onClick={() => router.push(`/dashboard/katalog/${product.slug}`)}
              className="inline-flex items-center gap-3 text-[16px] font-black text-[#1F2937] sm:text-[20px]"
            >
              <img
                src="/dashboard/icons/back.png"
                alt="Kembali"
                className="h-5 w-5 object-contain sm:h-6 sm:w-6"
              />
              Pembayaran Produk
            </button>
          </div>

          <section className="mb-4 rounded-[18px] border border-[#E5E7EB] bg-white p-4 shadow-sm sm:rounded-[20px] sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="text-[13px] font-black leading-tight text-[#111827] sm:text-[15px]">
                  {buyer.name} {maskPhone(buyer.phone)}
                </h2>

                <p className="mt-1 text-[12px] font-medium leading-relaxed text-[#374151] sm:text-[13px]">
                  {buyer.detailAddress ? `${buyer.detailAddress}, ` : ""}
                  {buyer.address}
                </p>
              </div>

              <button
                type="button"
                onClick={handleEditLocation}
                className="flex h-9 shrink-0 items-center gap-1 rounded-full border border-[#009EFF] px-3 text-[12px] font-black text-[#009EFF] active:scale-[0.98]"
              >
                <img
                  src="/dashboard/icons/edit.png"
                  alt="Edit"
                  className="h-4 w-4 object-contain"
                />
                Edit
              </button>
            </div>
          </section>

          <section className="mb-4 rounded-[18px] border border-[#E5E7EB] bg-white p-4 shadow-sm sm:rounded-[20px] sm:p-5">
            <h2 className="mb-4 text-[16px] font-black text-[#FF5C00] sm:text-[18px]">
              PRODUK
            </h2>

            <div className="flex items-center gap-4">
              <div className="flex h-[82px] w-[82px] shrink-0 items-center justify-center rounded-[10px] border border-[#EEF2F6] bg-white p-2">
                <img
                  src={productImage}
                  alt={productName}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-1 text-[13px] font-black text-[#111827] sm:text-[15px]">
                  {productName}
                </h3>

                <p className="mt-1 line-clamp-2 text-[12px] font-medium leading-snug text-[#111827] sm:text-[13px]">
                  {productDescription}
                </p>

                <p className="mt-4 text-[13px] font-black text-[#009EFF] sm:text-[14px]">
                  {formatRupiah(unitPrice)}
                </p>
              </div>

              <div className="flex shrink-0 items-center overflow-hidden rounded-[6px] bg-[#F3F4F6]">
                <button
                  type="button"
                  onClick={handleMinus}
                  className="flex h-8 w-8 items-center justify-center active:scale-95"
                  aria-label="Kurangi jumlah"
                >
                  <img
                    src="/dashboard/icons/minus.png"
                    alt="Kurang"
                    className="h-3 w-3 object-contain"
                  />
                </button>

                <span className="flex h-8 min-w-8 items-center justify-center bg-white px-2 text-[13px] font-black text-[#6B7280]">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={handlePlus}
                  className="flex h-8 w-8 items-center justify-center active:scale-95"
                  aria-label="Tambah jumlah"
                >
                  <img
                    src="/dashboard/icons/plus.png"
                    alt="Tambah"
                    className="h-3 w-3 object-contain"
                  />
                </button>
              </div>
            </div>
          </section>

          <section className="mb-4 rounded-[18px] border border-[#E5E7EB] bg-white p-4 shadow-sm sm:rounded-[20px] sm:p-5">
            <h2 className="mb-4 text-[16px] font-black text-[#FF5C00] sm:text-[18px]">
              INFO PEMBELI
            </h2>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-[13px] font-semibold text-[#4B5563]">
                  Email
                </label>
                <input
                  type="email"
                  value={buyer.email}
                  onChange={(e) => handleBuyerChange("email", e.target.value)}
                  placeholder="Masukkan Email"
                  className="h-10 w-full rounded-[8px] border border-[#E5E7EB] px-3 text-[13px] outline-none placeholder:text-[#A3AAB8] focus:border-[#009EFF]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[13px] font-semibold text-[#4B5563]">
                  Nama
                </label>
                <input
                  type="text"
                  value={buyer.name}
                  onChange={(e) => handleBuyerChange("name", e.target.value)}
                  placeholder="Masukkan Name"
                  className="h-10 w-full rounded-[8px] border border-[#E5E7EB] px-3 text-[13px] outline-none placeholder:text-[#A3AAB8] focus:border-[#009EFF]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[13px] font-semibold text-[#4B5563]">
                  No. Telepon
                </label>
                <input
                  type="tel"
                  value={buyer.phone}
                  onChange={(e) => handleBuyerChange("phone", e.target.value)}
                  placeholder="08xxxxxx"
                  className="h-10 w-full rounded-[8px] border border-[#E5E7EB] px-3 text-[13px] outline-none placeholder:text-[#A3AAB8] focus:border-[#009EFF]"
                />
              </div>
            </div>

            <div className="mt-4">
              <h2 className="mb-3 text-[16px] font-black text-[#FF5C00] sm:text-[18px]">
                PERTANYAAN TAMBAHAN
              </h2>

              <p className="mb-2 text-[13px] font-semibold text-[#4B5563]">
                Darimanakah Anda mengetahui tentang Marica?
              </p>

              <div className="space-y-2 text-[13px] font-medium text-[#4B5563]">
                {["Event", "Instagram", "Teman"].map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center gap-2"
                  >
                    <input
                      type="radio"
                      name="source"
                      value={item}
                      checked={sourceInfo === item}
                      onChange={(e) => setSourceInfo(e.target.value)}
                      className="h-4 w-4 accent-[#009EFF]"
                    />
                    {item}
                  </label>
                ))}
              </div>

              <input
                type="text"
                value={otherSource}
                onChange={(e) => {
                  setOtherSource(e.target.value);
                  setSourceInfo("Lainnya");
                }}
                onFocus={() => setSourceInfo("Lainnya")}
                placeholder="Lainnya"
                className="mt-3 h-10 w-full max-w-[250px] rounded-[8px] border border-[#E5E7EB] px-3 text-[13px] outline-none placeholder:text-[#A3AAB8] focus:border-[#009EFF]"
              />
            </div>
          </section>

          <section className="rounded-[18px] border border-[#E5E7EB] bg-white p-4 shadow-sm sm:rounded-[20px] sm:p-5">
            <h2 className="mb-4 text-[16px] font-black text-[#FF5C00] sm:text-[18px]">
              DETAIL PEMBAYARAN
            </h2>

            <div className="space-y-1 text-[13px] font-medium text-[#4B5563] sm:text-[14px]">
              <div className="flex items-center justify-between gap-4">
                <span>Subtotal</span>
                <span>{formatRupiah(subtotal)}</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span>Diskon</span>
                <span className="text-[#009EFF]">
                  - {formatRupiah(discount)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span>Biaya Keamanan</span>
                <span>{formatRupiah(securityFee)}</span>
              </div>

              <div className="mt-2 border-t border-[#EEF2F6] pt-2">
                <div className="flex items-center justify-between gap-4 text-[14px] font-black text-[#4B5563] sm:text-[15px]">
                  <span>TOTAL</span>
                  <span>{formatRupiah(total)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="mt-4 h-11 w-full rounded-[8px] border border-[#009EFF] text-[13px] font-black text-[#009EFF] transition active:scale-[0.99] sm:text-[14px]"
            >
              Tambahkan Voucher
            </button>

            <button
              type="button"
              onClick={handleOpenPayment}
              className="mt-3 w-full overflow-hidden rounded-[8px] border border-[#009EFF] bg-white text-left transition active:scale-[0.99]"
            >
              <div className="flex h-11 items-center justify-between px-4">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src="/dashboard/icons/card-payment.png"
                    alt="Metode Pembayaran"
                    className="h-5 w-5 shrink-0 object-contain"
                  />

                  <span className="truncate text-[13px] font-black text-[#009EFF] sm:text-[14px]">
                    {selectedMethod
                      ? selectedMethod.name
                      : "Pilih Metode Pembayaran"}
                  </span>
                </div>

                <img
                  src="/dashboard/icons/chevron-right.png"
                  alt="Pilih"
                  className="h-4 w-4 shrink-0 object-contain"
                />
              </div>

              <div className="flex items-center gap-3 bg-[#EAF3FF] px-4 py-3">
                <img
                  src="/dashboard/icons/shield-payment.png"
                  alt="Pembayaran Aman"
                  className="h-9 w-9 shrink-0 object-contain"
                />

                <div className="min-w-0">
                  <p className="text-[12px] font-black text-[#4B5563]">
                    Pembayaran Aman
                  </p>
                  <p className="text-[10px] font-medium text-[#6B7280] sm:text-[11px]">
                    Semua pembayaran Anda diamankan dengan enkripsi RSA.
                  </p>
                </div>
              </div>
            </button>

            <div className="mt-4 space-y-2">
              <label className="flex items-start gap-2 text-[11px] font-medium leading-snug text-[#6B7280] sm:text-[12px]">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-[2px] h-4 w-4 shrink-0 accent-[#009EFF]"
                />
                <span>
                  Saya setuju dengan{" "}
                  <a href="#" className="font-black text-[#009EFF]">
                    Syarat Penggunaan
                  </a>
                </span>
              </label>

              <label className="flex items-start gap-2 text-[11px] font-medium leading-snug text-[#6B7280] sm:text-[12px]">
                <input
                  type="checkbox"
                  checked={agreePromo}
                  onChange={(e) => setAgreePromo(e.target.checked)}
                  className="mt-[2px] h-4 w-4 shrink-0 accent-[#009EFF]"
                />
                <span>
                  Saya setuju bahwa alamat email dan nomor telepon saya dapat
                  digunakan untuk menerima buletin atau pesan pemasaran, yang
                  dapat saya berhenti berlangganannya kapan saja.
                </span>
              </label>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={!agreeTerms || !selectedMethod || isCheckingOut}
              className="mt-5 h-12 w-full rounded-[8px] bg-[#009EFF] text-[13px] font-black text-white transition active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-[#B7DDF5] sm:text-[14px]"
            >
              {isCheckingOut
                ? "Memproses..."
                : `Beli Sekarang - IDR ${total.toLocaleString("id-ID")}`}
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}