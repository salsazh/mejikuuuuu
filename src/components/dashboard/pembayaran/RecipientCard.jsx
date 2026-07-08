import Link from "next/link";

export default function RecipientCard({ recipient, editHref }) {
  return (
    <section className="rounded-[28px] border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[14px] font-black uppercase tracking-wide text-[#FF7900]">
            Informasi Penerima
          </p>
          <h2 className="mt-2 text-[20px] font-black text-[#111827]">
            {recipient?.fullName || "Nama penerima belum diisi"}
          </h2>
        </div>

        <Link
          href={editHref}
          className="rounded-full border border-[#FF7900] px-5 py-2 text-[14px] font-black text-[#FF7900] transition hover:bg-[#FFF4E8]"
        >
          Edit
        </Link>
      </div>

      <div className="mt-4 space-y-2 text-[14px] font-semibold leading-relaxed text-[#6B7280] sm:text-[15px]">
        <p>{recipient?.email}</p>
        <p>{recipient?.phone}</p>
        <p>{recipient?.address}</p>
        {recipient?.detailAddress ? <p>{recipient.detailAddress}</p> : null}
      </div>
    </section>
  );
}
