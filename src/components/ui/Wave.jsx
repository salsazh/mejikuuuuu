export default function Wave({
  position = "top",
  fill = "#FFFDF8",
  variant = "default",
}) {
  const isTop = position === "top";

  const paths = {
    introTop:
      "M0,0 L1440,0 L1440,58 C1180,0 1010,5 760,58 C520,110 260,135 0,58 Z",

    introBottom:
      "M0,115 C260,30 520,20 760,80 C1010,142 1210,142 1440,55 L1440,220 L0,220 Z",

    featureTop:
      "M0,0 L1440,0 L1440,92 C1120,28 780,18 470,48 C250,70 100,95 0,125 Z",

    defaultTop:
      "M0,0 L1440,0 L1440,58 C1180,0 1010,5 760,58 C520,110 260,135 0,58 Z",

    defaultBottom:
      "M0,115 C260,30 520,20 760,80 C1010,142 1210,142 1440,55 L1440,220 L0,220 Z",
  };

  const path =
    variant === "introTop"
      ? paths.introTop
      : variant === "introBottom"
      ? paths.introBottom
      : variant === "featureTop"
      ? paths.featureTop
      : isTop
      ? paths.defaultTop
      : paths.defaultBottom;

  return (
    <div
      className={`pointer-events-none absolute left-0 z-0 w-full overflow-hidden leading-none ${
        isTop ? "top-[-1px]" : "bottom-[-1px]"
      }`}
    >
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="block h-[115px] w-full md:h-[170px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={path} fill={fill} />
      </svg>
    </div>
  );
}