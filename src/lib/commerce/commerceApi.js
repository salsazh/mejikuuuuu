export const productCheckoutPrices = {
  "mystery-number": 0,
  "geometry-treasure": 0,
  "worksheet-ramadhan-activity-sample": 0,
  "ensiklopedia-bangun-ruang-sample": 0,

  "worksheet-ramadhan-activity": 49000,
  "printable-worksheet-algebra": 9000,
  "printable-worksheet-count": 9000,
  "printable-worksheet-geometry": 9000,
  "printable-worksheet-statistic": 9000,
  "printable-worksheet-time": 9000,
  "printable-worksheet-measurement": 9000,

  "ensiklopedia-bangun-ruang": 49000,
  "ensiklopedia-mengenal-bilangan": 29000,
  "ensiklopedia-belajar-panjang-perkalian": 29000,

  "terbang-ke-luar-angkasa": 29000,
  "penemuan-robot-masa-depan": 29000,
  "kreasi-bangun-ruang": 29000,
  "ayo-mengenal-anatomi": 29000,
  "ibadah-ke-tanah-suci": 29000,
  "petualangan-di-dunia-dinosaurus": 29000,
  "jelajahi-dunia-dengan-transportasi": 29000,

  "memilih-keputusan-terbaik": 19000,
};

export const defaultBuyer = {
  email: "",
  name: "Sari Wahyuni",
  phone: "081234567890",
  address:
    "Jl. Ki Ageng Pemanahan, Kragilan, Tamanan, Kec. Banguntapan, Kabupaten Bantul, Daerah Istimewa Yogyakarta 55191",
  detailAddress: "Perumahan Warna Warni",
};

export const paymentGroups = [
  {
    title: "Produk Gratis",
    methods: [
      {
        id: "free",
        name: "Gratis",
        image: "/dashboard/payment/qris.png",
      },
    ],
  },
  {
    title: "Pembayaran Instan",
    methods: [
      {
        id: "qris",
        name: "QRIS",
        image: "/dashboard/payment/qris.png",
      },
      {
        id: "shopeepay",
        name: "ShopeePay",
        image: "/dashboard/payment/shopeepay.png",
      },
      {
        id: "ovo",
        name: "OVO",
        image: "/dashboard/payment/ovo.png",
      },
      {
        id: "dana",
        name: "DANA",
        image: "/dashboard/payment/dana.png",
      },
    ],
  },
  {
    title: "Akun Virtual",
    methods: [
      {
        id: "bca",
        name: "BCA",
        image: "/dashboard/payment/bca.png",
      },
      {
        id: "permata",
        name: "PermataBank",
        image: "/dashboard/payment/permata.png",
      },
      {
        id: "briva",
        name: "BRIVA",
        image: "/dashboard/payment/briva.png",
      },
      {
        id: "bsi",
        name: "BSI",
        image: "/dashboard/payment/bsi.png",
      },
      {
        id: "cimb",
        name: "CIMB Niaga",
        image: "/dashboard/payment/cimb-niaga.png",
      },
      {
        id: "bni",
        name: "BNI",
        image: "/dashboard/payment/bni.png",
      },
      {
        id: "mandiri",
        name: "Mandiri",
        image: "/dashboard/payment/mandiri.png",
      },
      {
        id: "maybank",
        name: "Maybank",
        image: "/dashboard/payment/maybank.png",
      },
    ],
  },
  {
    title: "Kartu Kredit",
    methods: [
      {
        id: "mastercard",
        name: "Mastercard",
        image: "/dashboard/payment/mastercard.png",
      },
      {
        id: "visa",
        name: "Visa",
        image: "/dashboard/payment/visa.png",
      },
    ],
  },
];

const STORAGE_KEYS = {
  buyer: "mejiku_checkout_buyer",
  selectedPayment: "mejiku_selected_payment",
  transactions: "mejiku_transactions",
};

export function formatRupiah(value = 0) {
  const number = Number(value || 0);

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(number)
    .replace("Rp", "Rp ");
}

export function formatPriceLabel(value = 0) {
  const number = Number(value || 0);

  if (number <= 0) {
    return "Gratis";
  }

  return formatRupiah(number);
}

export function readStorage(key, fallbackValue) {
  if (typeof window === "undefined") {
    return fallbackValue;
  }

  try {
    const rawValue = window.localStorage.getItem(key);

    return rawValue ? JSON.parse(rawValue) : fallbackValue;
  } catch (error) {
    console.warn(`Gagal membaca localStorage: ${key}`, error);

    return fallbackValue;
  }
}

export function writeStorage(key, value) {
  if (typeof window === "undefined") {
    return value;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Gagal menyimpan localStorage: ${key}`, error);
  }

  return value;
}

export function getNumericPriceFromText(value) {
  if (typeof value === "number") {
    return value;
  }

  const text = String(value || "")
    .toLowerCase()
    .trim();

  if (!text) {
    return 0;
  }

  if (text.includes("gratis") || text.includes("free")) {
    return 0;
  }

  const numeric = Number(text.replace(/[^\d]/g, ""));

  if (Number.isNaN(numeric)) {
    return 0;
  }

  return numeric;
}

export function getUnitPrice(product) {
  if (!product) {
    return 0;
  }

  if (product.isFree === true) {
    return 0;
  }

  if (typeof product.unitPrice === "number") {
    return product.unitPrice;
  }

  if (product?.slug && productCheckoutPrices[product.slug] !== undefined) {
    return productCheckoutPrices[product.slug];
  }

  if (typeof product.price === "number") {
    return product.price;
  }

  const priceFromText = getNumericPriceFromText(product.price);

  if (priceFromText > 0) {
    return priceFromText;
  }

  return 0;
}

export function isFreeProduct(product) {
  if (!product) {
    return false;
  }

  if (product.isFree === true) {
    return true;
  }

  return getUnitPrice(product) <= 0;
}

export function getCheckoutPriceLabel(product) {
  const unitPrice = getUnitPrice(product);

  return formatPriceLabel(unitPrice);
}

export function maskPhone(phone) {
  const text = String(phone || "").trim();

  if (!text) {
    return "(+62)81********90";
  }

  if (text.length <= 6) {
    return text;
  }

  const first = text.slice(0, 5);
  const last = text.slice(-2);

  return `${first}********${last}`;
}

export function normalizeBuyer(buyer) {
  return {
    email: buyer?.email || "",
    name: buyer?.name || buyer?.fullName || "Sari Wahyuni",
    phone: buyer?.phone || buyer?.no_hp || buyer?.noTelepon || "",
    address: buyer?.address || buyer?.alamat || "",
    detailAddress: buyer?.detailAddress || buyer?.detail_alamat || "",
  };
}

export function getBuyer() {
  return normalizeBuyer(readStorage(STORAGE_KEYS.buyer, defaultBuyer));
}

export function saveBuyer(buyer) {
  return writeStorage(STORAGE_KEYS.buyer, normalizeBuyer(buyer));
}

export function getSelectedPaymentMethod() {
  return readStorage(STORAGE_KEYS.selectedPayment, null);
}

export function saveSelectedPaymentMethod(method) {
  return writeStorage(STORAGE_KEYS.selectedPayment, method || null);
}

export function clearSelectedPaymentMethod() {
  return writeStorage(STORAGE_KEYS.selectedPayment, null);
}

export function getTransactions(fallbackTransactions = []) {
  return readStorage(STORAGE_KEYS.transactions, fallbackTransactions);
}

export function saveTransactions(transactions) {
  return writeStorage(STORAGE_KEYS.transactions, transactions);
}

export function getFullAddress(buyer) {
  const normalized = normalizeBuyer(buyer);

  if (normalized.detailAddress && normalized.address) {
    return `${normalized.detailAddress}, ${normalized.address}`;
  }

  return normalized.address || normalized.detailAddress || "-";
}

function createTransactionId() {
  const now = new Date();
  const dateCode = now.toISOString().slice(0, 10).replaceAll("-", "");
  const randomCode = String(Math.floor(Math.random() * 900) + 100);

  return `TRX-${dateCode}-${randomCode}`;
}

function getOrderDate() {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

export function createCheckoutTransaction({
  product,
  quantity,
  unitPrice,
  subtotal,
  discount,
  securityFee,
  total,
  buyer,
  paymentMethod,
}) {
  const finalTotal = Number(total || 0);
  const finalUnitPrice = Number(unitPrice || 0);
  const isFree = finalTotal <= 0;

  const rewardStars = isFree
    ? 0
    : Math.max(1, Math.round(finalTotal / 1000));

  return {
    id: createTransactionId(),
    productSlug: product?.slug || "produk",
    productName: product?.detailName || product?.title || "Produk",
    productImage: product?.image || "/dashboard/products/product-2.png",
    qty: quantity || 1,
    unitPrice: finalUnitPrice,
    subtotal: Number(subtotal || 0),
    discount: Number(discount || 0),
    securityFee: Number(securityFee || 0),
    total: finalTotal,
    discountLabel: isFree ? "Gratis" : discount > 0 ? "Diskon" : "",
    rewardStars,
    paymentMethod: isFree
      ? "Gratis"
      : paymentMethod?.name || "-",
    paymentMethodId: isFree
      ? "free"
      : paymentMethod?.id || "",
    status: "selesai",
    orderDate: getOrderDate(),
    address: getFullAddress(buyer),
  };
}

export async function postCheckoutToBackend(payload) {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!apiBaseUrl) {
    return null;
  }

  try {
    const response = await fetch(`${apiBaseUrl}/api/checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Backend checkout error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(
      "Backend checkout belum aktif. Data disimpan ke localStorage.",
      error
    );

    return null;
  }
}