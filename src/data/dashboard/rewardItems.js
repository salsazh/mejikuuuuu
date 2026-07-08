export const rewardCategories = [
  {
    label: "Semua",
    value: "semua",
  },
  {
    label: "Voucher",
    value: "voucher",
  },
  {
    label: "Produk Fisik",
    value: "produk-fisik",
  },
  {
    label: "Konten Digital",
    value: "konten-digital",
  },
  {
    label: "Eksklusif",
    value: "eksklusif",
  },
];

export const rewardItems = [
  {
    id: 1,
    category: "voucher",
    theme: "discount",
    typeLabel: "VOUCHER",
    title: "Voucher Diskon 15%",
    description: "Berlaku untuk semua produk di katalog Mejiku.id",
    duration: "30 hari",
    points: 150,
    popular: true,
    image: "/dashboard/rewards/voucher-diskon.png",
    topBg: "bg-[#FFF2EA]",
    typeColor: "text-[#FF7900]",
  },
  {
    id: 2,
    category: "voucher",
    theme: "shipping",
    typeLabel: "VOUCHER",
    title: "Gratis Ongkos Kirim",
    description: "Gratis ongkir untuk 1 kali transaksi berapapun",
    duration: "14 hari",
    points: 300,
    popular: false,
    image: "/dashboard/rewards/gratis-ongkir.png",
    topBg: "bg-[#FFF2EA]",
    typeColor: "text-[#FF7900]",
  },
  {
    id: 3,
    category: "produk-fisik",
    theme: "book",
    typeLabel: "PRODUK FISIK",
    title: "Kaos Mejiku - Limited",
    description: "Gratis 1 kaos Mejiku limited edition",
    duration: "60 hari",
    points: 2000,
    popular: true,
    image: "/dashboard/rewards/kaos-mejiku.png",
    topBg: "bg-[#EEF8FF]",
    typeColor: "text-[#009EFF]",
  },
];

export const collectWays = [
  {
    id: 1,
    title: "Setiap Pembelian",
    point: "+100 per Rp1.000",
    image: "/dashboard/rewards/cart.png",
  },
  {
    id: 2,
    title: "Tulis Ulasan",
    point: "+50 Bintang",
    image: "/dashboard/icons/bintang.png",
  },
  {
    id: 3,
    title: "Ajak Teman",
    point: "+100 Bintang",
    image: "/dashboard/rewards/friend.png",
  },
  {
    id: 4,
    title: "Lengkapi Profil",
    point: "+25 Bintang",
    image: "/dashboard/rewards/profile.png",
  },
];