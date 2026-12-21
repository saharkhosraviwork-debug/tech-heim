"use client";

import { useParams } from "next/navigation";
import { productsData } from "@/constants/ProductData";
import Breadcrumb from "@/components/common/Breadcrumb";
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";
import ProductPurchase from "./ProductPurchase";
import TechnicalDetails from "./TechnicalDetails";
import SimilarProducts from "./SimilarProducts";
import Comments from "./Comments";
import useCartStore from "@/stores/cart_store";

export default function ProductDetails() {
  const params = useParams();
  const addToCart = useCartStore((state) => state.addToCart);
  const category = params.category;
  const productInfo = params.productInfo;
  const productId = decodeURIComponent(productInfo || "").replace("id=", "");


  const product = productsData.find(
    (item) => Number(item.id) === Number(productId),
  );

  if (!product) {
     return null;
  }

  return (
    <div className="mx-auto max-w-[1200px] cursor-pointer px-4 py-8">
      <Breadcrumb
        items={[
          { label: "Products", to: "/product" },
          {
            label: product.category === "laptop" ? "Laptop" : product.category,
          },
        ]}
      />

      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="w-full lg:w-[38%]">
          <ProductGallery product={product} />
        </div>

        <div className="w-full lg:w-[30%]">
          <ProductInfo product={product} />
        </div>

        <div className="w-full lg:w-[30%]">
          <ProductPurchase product={product} />
        </div>
      </div>

      <div id="technical-details">
        <TechnicalDetails product={product} />
      </div>

      <div id="similar-products">
        <SimilarProducts product={product} onAddToCart={addToCart} />
      </div>

      <div id="comments">
        <Comments />
      </div>
    </div>
  );
}
