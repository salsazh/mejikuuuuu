"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PublicCatalogHero from "@/components/landing/katalog/PublicCatalogHero";
import PublicProductGrid from "@/components/landing/katalog/PublicProductGrid";

import {
  getCatalogProducts,
  loadCatalogProducts,
} from "@/lib/products/publicCatalog";

export default function PublicCatalogPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FFFCF7]">
        <PublicCatalogHero />

        {loading ? (
          <section className="flex min-h-[360px] items-center justify-center bg-[#FFFCF7] px-4">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FFE1C7] border-t-[#FF7900]" />

              <p className="mt-4 text-[14px] font-black text-[#173B75]">
                Memuat katalog produk...
              </p>
            </div>
          </section>
        ) : (
          <PublicProductGrid products={products} />
        )}
      </main>

      <Footer />
    </>
  );
}