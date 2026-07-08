import Image from "next/image";
import { formatRupiah } from "@/lib/commerce/commerceApi";

export default function ProductSummary({ product }) {
  if (!product) return null;

  return (
    <section className="rounded-[28px] border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-5 text-[18px] font-black text-[#111827]">Produk Dipesan</h2>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-3xl bg-[#FFF4E8]">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-[18px] font-black leading-tight text-[#111827] sm:text-[22px]">
            {product.title}
          </h3>
          <p className="mt-1 text-[14px] font-bold text-[#9CA3AF]">Qty: {product.qty}</p>
        </div>

        <p className="text-[20px] font-black text-[#111827] sm:text-[24px]">
          {formatRupiah(product.subtotal)}
        </p>
      </div>
    </section>
  );
}
