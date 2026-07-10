"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProfile } from "@/app/hook/useProfile";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";
import {
  dashboardProducts,
  PRODUCTS_STORAGE_KEY,
} from "@/data/dashboard/dashboardProducts";

const WHATSAPP_PHONE = "6285866430270";

function getWhatsAppUrl(product) {
  const productName = product?.detailName || product?.title || "Produk MEJIKU";
  const productPrice = product?.price || "-";
  const productCategory = product?.category || "-";

  const text = `Halo Admin MEJIKU, saya ingin membeli produk:

Nama Produk: ${productName}
Kategori: ${productCategory}
Harga: ${productPrice}

Mohon informasinya ya.`;

  return `https://api.whatsapp.com/send/?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(
    text
  )}&type=phone_number&app_absent=0`;
}

function isFreeProduct(product) {
  return (
    product?.isFree === true ||
    Number(product?.unitPrice) === 0 ||
    String(product?.price || "").toLowerCase() === "gratis"
  );
}

export default function ProductDetailPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [products, setProducts] = useState(dashboardProducts);

  const params = useParams();
  const router = useRouter();

  const profileResult = useProfile();

  const user =
    profileResult?.profile ||
    profileResult?.user ||
    profileResult?.data ||
    {};

  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);

    if (savedProducts) {
      try {
        const parsedProducts = JSON.parse(savedProducts);

        if (Array.isArray(parsedProducts) && parsedProducts.length > 0) {
          setProducts(parsedProducts);
        }
      } catch {
        localStorage.removeItem(PRODUCTS_STORAGE_KEY);
      }
    }

    const handleProductUpdate = () => {
      const latestProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);

      if (!latestProducts) {
        setProducts(dashboardProducts);
        return;
      }

      try {
        const parsedProducts = JSON.parse(latestProducts);

        if (Array.isArray(parsedProducts)) {
          setProducts(parsedProducts);
        }
      } catch {
        setProducts(dashboardProducts);
      }
    };

    window.addEventListener("mejiku-products-updated", handleProductUpdate);

    return () => {
      window.removeEventListener("mejiku-products-updated", handleProductUpdate);
    };
  }, []);

  useEffect(() => {
    setActiveImage(0);
  }, [slug]);

  const product = useMemo(() => {
    return products.find((item) => item.slug === slug);
  }, [products, slug]);

  const images =
    product?.images && product.images.length > 0
      ? product.images
      : product?.image
      ? [product.image]
      : [];

  const bullets = Array.isArray(product?.bullets) ? product.bullets : [];
  const freeProduct = isFreeProduct(product);
  const whatsappUrl = getWhatsAppUrl(product);

  const handlePrevImage = () => {
    if (images.length <= 1) return;

    setActiveImage((prev) => {
      if (prev === 0) return images.length - 1;
      return prev - 1;
    });
  };

  const handleNextImage = () => {
    if (images.length <= 1) return;

    setActiveImage((prev) => {
      if (prev === images.length - 1) return 0;
      return prev + 1;
    });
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
        <div className="mx-auto w-full max-w-[1180px] px-3 pb-10 pt-3 sm:px-6 sm:pt-5 lg:px-8">
          <div className="mb-4 border-b border-[#EEF2F6] pb-4">
            <button
              type="button"
              onClick={() => router.push("/dashboard/katalog")}
              className="inline-flex items-center gap-3 text-[16px] font-black text-[#1F2937] sm:text-[20px]"
            >
              <img
                src="/dashboard/icons/back.png"
                alt="Kembali"
                className="h-5 w-5 object-contain sm:h-6 sm:w-6"
              />
              Detail Produk
            </button>
          </div>

          <div className="mb-5 rounded-[18px] border border-[#EEF2F6] bg-white px-4 py-4 sm:mb-7 sm:rounded-[20px] sm:px-7">
            <h1 className="text-[18px] font-black leading-tight text-[#111827] sm:text-[26px] lg:text-[30px]">
              TENTANG <span className="text-[#FF5C00]">GAME</span>
              <span className="text-[#111827]"> - </span>
              <span className="text-[#009EFF]">
                {product.detailName || product.title}
              </span>
            </h1>
          </div>

          <div className="flex w-full flex-col gap-6 md:flex-row md:items-start md:gap-7 lg:gap-8">
            <section className="mx-auto w-full max-w-[365px] shrink-0 md:mx-0 md:w-[315px] lg:w-[335px] xl:w-[350px]">
              <div className="rounded-[24px] border border-[#EEF2F6] bg-white p-4 shadow-sm">
                <div className="relative h-[285px] w-full overflow-hidden rounded-[20px] bg-white sm:h-[305px] md:h-[310px] lg:h-[325px] xl:h-[335px]">
                  {images.length > 0 ? (
                    <div
                      className="flex h-full transition-transform duration-500 ease-out"
                      style={{
                        width: `${images.length * 100}%`,
                        transform: `translateX(-${
                          activeImage * (100 / images.length)
                        }%)`,
                      }}
                    >
                      {images.map((img, index) => (
                        <div
                          key={`slide-${index}`}
                          className="flex h-full shrink-0 items-center justify-center"
                          style={{
                            width: `${100 / images.length}%`,
                          }}
                        >
                          <img
                            src={img}
                            alt={`${product.title} ${index + 1}`}
                            draggable={false}
                            className="h-full w-full select-none object-contain"
                            onError={(e) => {
                              e.currentTarget.src =
                                product.image || "/dashboard/products/product-1.png";
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-center text-[13px] font-bold text-[#9CA3AF]">
                      Gambar produk belum tersedia
                    </div>
                  )}

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevImage}
                        className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[28px] font-bold leading-none text-[#111827] shadow-sm transition hover:bg-white active:scale-95"
                        aria-label="Gambar sebelumnya"
                      >
                        ‹
                      </button>

                      <button
                        type="button"
                        onClick={handleNextImage}
                        className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[28px] font-bold leading-none text-[#111827] shadow-sm transition hover:bg-white active:scale-95"
                        aria-label="Gambar berikutnya"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="mt-3 flex items-center justify-center gap-2">
                    {images.map((img, index) => (
                      <button
                        key={`image-dot-${index}`}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        className={
                          activeImage === index
                            ? "h-2.5 w-2.5 rounded-full bg-[#111827] transition-all duration-300"
                            : "h-2.5 w-2.5 rounded-full bg-[#D1D5DB] transition-all duration-300 hover:bg-[#6B7280]"
                        }
                        aria-label={`Lihat gambar ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>

            <section className="min-w-0 flex-1 pt-0 md:pt-1">
              <p className="text-[13px] font-medium leading-[1.75] text-[#111827] sm:text-[14px] lg:text-[15px]">
                {product.detailText || product.description}
              </p>

              {bullets.length > 0 && (
                <div className="mt-5 space-y-1.5 text-[13px] font-medium leading-relaxed text-[#111827] sm:text-[14px] lg:text-[15px]">
                  {bullets.map((item, index) => (
                    <p key={`bullet-${index}`} className="m-0">
                      {item}
                    </p>
                  ))}
                </div>
              )}

              <div className="mt-8">
                {freeProduct ? (
                  product.downloadUrl ? (
                    <a
                      href={product.downloadUrl}
                      download
                      className="flex h-12 w-full items-center justify-center rounded-full bg-[#FF7900] text-[13px] font-black text-white shadow-sm transition hover:bg-[#E86D00] active:scale-[0.98] sm:h-14 sm:text-[15px]"
                    >
                      Unduh PDF Gratis
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="flex h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-[#D1D5DB] text-[13px] font-black text-white sm:h-14 sm:text-[15px]"
                    >
                      File PDF Belum Tersedia
                    </button>
                  )
                ) : (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-full items-center justify-center rounded-full bg-[#FF7900] text-[13px] font-black text-white shadow-sm transition hover:bg-[#E86D00] active:scale-[0.98] sm:h-14 sm:text-[15px]"
                  >
                    Beli Produk
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}