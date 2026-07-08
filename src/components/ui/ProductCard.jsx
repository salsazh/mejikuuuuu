export default function ProductCard({
  title,
  description,
  tag,
  priceLabel,
  image,
  colorIndex = 0,
  imageBg,
}) {
  const styles = [
    {
      card: "bg-[#FFF8DA]",
      imageBg: "bg-white",
      border: "border-[#FAB800]",
    },
    {
      card: "bg-[#FFF1E8]",
      imageBg: "bg-white",
      border: "border-[#F66606]",
    },
    {
      card: "bg-[#EAF7FF]",
      imageBg: "bg-white",
      border: "border-[#009EFF]",
    },
  ];

  const current = styles[colorIndex % styles.length];

  return (
    <article
      className={`flex h-full min-h-[450px] w-full flex-col rounded-[24px] border-2 p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:min-h-[468px] sm:p-4 md:min-h-[492px] ${current.card} ${current.border}`}
    >
      {/* IMAGE */}
      <div
        className={`flex h-[215px] w-full items-center justify-center overflow-hidden rounded-[19px] shadow-sm sm:h-[225px] md:h-[240px] ${
          imageBg || current.imageBg
        }`}
      >
        <img
          src={image}
          alt={title}
          className="h-full w-full translate-y-[4px] scale-[1.04] object-cover object-center"
        />
      </div>

      {/* TAG */}
      <div className="mt-4 flex min-h-[30px] items-center">
        <span className="rounded-full border border-[#F7D999] bg-[#FFF3D2] px-3.5 py-1.5 font-heading text-[10px] font-semibold text-[#F66606] md:text-[11px]">
          {tag}
        </span>
      </div>

      {/* TITLE */}
      <h3 className="mt-3 min-h-[52px] font-heading text-[17px] font-bold leading-[23px] text-black sm:text-[18px] md:text-[20px] md:leading-[26px]">
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className="mt-1 min-h-[82px] font-body text-[13px] leading-6 text-[#2D2D2D] sm:text-[14px] md:text-[15px]">
        {description}
      </p>

      {/* BUTTON */}
      <button className="mt-auto flex h-11 w-full items-center justify-center rounded-full bg-[#F66606] px-5 font-heading text-[13px] font-semibold text-white transition hover:bg-[#ff7a1a] md:h-12 md:text-[14px]">
        Lihat Detail
      </button>
    </article>
  );
}