import { formatRupiah } from "@/lib/commerce/commerceApi";

export default function PriceSummary({ product, onPay, loading }) {
  if (!product) return null;

  return (
    <section className="rounded-[28px] border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-5 text-[18px] font-black text-[#111827]">Ringkasan Pembayaran</h2>

      <div className="space-y-4 text-[16px] font-bold text-[#6B7280]">
        <div className="flex items-center justify-between gap-4">
          <span>Subtotal</span>
          <span className="text-[#111827]">{formatRupiah(product.subtotal)}</span>
        </div>

        {product.discount > 0 ? (
          <div className="flex items-center justify-between gap-4 text-[#22C55E]">
            <span>Diskon</span>
            <span>
              - {formatRupiah(product.discount)} ({product.discountRate}% off)
            </span>
          </div>
        ) : null}

        <div className="border-t border-dashed border-[#E5E7EB] pt-4">
          <div className="flex items-center justify-between gap-4 text-[18px] font-black text-[#111827]">
            <span>Total Bayar</span>
            <span>{formatRupiah(product.total)}</span>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 text-[#FF7900]">
            <span>Bintang Diperoleh</span>
            <span>+{product.rewardStars}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onPay}
        disabled={loading}
        className="mt-6 w-full rounded-full bg-[#FF7900] px-6 py-4 text-[16px] font-black text-white transition hover:bg-[#E66D00] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Memproses Pembayaran..." : "Bayar Sekarang"}
      </button>
    </section>
  );
}
