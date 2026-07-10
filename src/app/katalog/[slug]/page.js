"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import {
  findProductBySlug,
  getCatalogProducts,
  getProductDetailLoginHref,
  loadCatalogProducts,
} from "@/lib/products/publicCatalog";

export default function PublicProductDetailPage() {
  const [products, setProducts] = useState([]);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);

  const params = useParams();
  const router = useRouter();

  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  useEffect(() => {
    let mounted = true;

    async function getProducts() {
      setLoading(true);

      const result = await loadCatalogProducts();
      const catalogProducts = getCatalogProducts(result);

      if (mounted) {
        setProducts(catalogProducts);
        setLoading(false);
      }
    }

    getProducts();

    function handleProductUpdate() {
      getProducts();
    }

    window.addEventListener("mejiku-products-updated", handleProductUpdate);

    return () => {
      mounted = false;
      window.removeEventListener("mejiku-products-updated", handleProductUpdate);
    };
  }, []);

  useEffect(() => {
    setActiveImage(0);
  }, [slug]);

  const product = useMemo(() => {
    return findProductBySlug(products, slug);
  }, [products, slug]);

  const images =
    product?.images && product.images.length > 0
      ? product.images
      : product?.image
      ? [product.image]
      : ["/dashboard/products/product-1.png"];

  const bullets = Array.isArray(product?.bullets) ? product.bullets : [];

  const detailLoginPath = product
    ? getProductDetailLoginHref(product.slug)
    : "/login?next=/dashboard/katalog";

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

  if (loading) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen items-center justify-center bg-[#FFFCF7] px-4">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FFE1C7] border-t-[#FF7900]" />

            <p className="mt-4 text-[14px] font-black text-[#173B75]">
              Memuat detail produk...
            </p>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />

        <main className="min-h-screen bg-[#FFFCF7]">
          <div className="mx-auto flex min-h-[70vh] w-full max-w-[1180px] flex-col items-center justify-center px-4 text-center">
            <h1 className="text-[24px] font-black text-[#173B75]">
              Produk tidak ditemukan
            </h1>

            <p className="mt-2 max-w-[420px] text-[14px] font-medium text-[#6B7280]">
              Produk ini belum tersedia di katalog.
            </p>

            <button
              type="button"
              onClick={() => router.push("/katalog")}
              className="mt-5 rounded-full bg-[#FF7900] px-6 py-3 text-[14px] font-black text-white"
            >
              Kembali ke Katalog
            </button>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FFFCF7]">
        <div className="mx-auto w-full max-w-[1180px] px-4 pb-14 pt-6 sm:px-6 lg:px-8">
          <div className="mb-4 border-b border-[#EEF2F6] pb-4">
            <button
              type="button"
              onClick={() => router.push("/katalog")}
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
                          onError={(event) => {
                            event.currentTarget.src =
                              product.image ||
                              "/dashboard/products/product-1.png";
                          }}
                        />
                      </div>
                    ))}
                  </div>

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
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex h-7 items-center rounded-full bg-[#FFF1E8] px-3 text-[11px] font-black text-[#FF7900]">
                  {product.age}
                </span>

                <span className="inline-flex h-7 items-center rounded-full bg-[#EAF3FF] px-3 text-[11px] font-black text-[#009EFF]">
                  {product.price}
                </span>

                <span className="inline-flex h-7 items-center rounded-full bg-[#ECFDF3] px-3 text-[11px] font-black text-[#16A34A]">
                  {product.category}
                </span>
              </div>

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
                <Link
                  href={detailLoginPath}
                  className="flex h-12 w-full items-center justify-center rounded-full bg-[#FF7900] text-[13px] font-black text-white shadow-sm transition hover:bg-[#E86D00] active:scale-[0.98] sm:h-14 sm:text-[15px]"
                >
                  Masuk untuk Melihat Produk
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}