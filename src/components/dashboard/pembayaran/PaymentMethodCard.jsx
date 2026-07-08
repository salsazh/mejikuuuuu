import Image from "next/image";
import Link from "next/link";

export default function PaymentMethodCard({ method, editHref }) {
  return (
    <section className="rounded-[28px] border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[14px] font-black uppercase tracking-wide text-[#FF7900]">
            Metode Pembayaran
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-[#F3F4F6]">
              {method?.icon ? (
                <Image
                  src={method.icon}
                  alt={method.name}
                  width={36}
                  height={36}
                  className="object-contain"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : null}
            </span>
            <h2 className="text-[18px] font-black text-[#111827] sm:text-[20px]">
              {method?.name || "Pilih metode pembayaran"}
            </h2>
          </div>
        </div>

        <Link
          href={editHref}
          className="rounded-full border border-[#FF7900] px-5 py-2 text-[14px] font-black text-[#FF7900] transition hover:bg-[#FFF4E8]"
        >
          Ganti
        </Link>
      </div>
    </section>
  );
}
