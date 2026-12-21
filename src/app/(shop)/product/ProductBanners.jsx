import Image from "next/image";

export default function ProductBanners() {
  return (
    <div className="col-span-2 flex w-full flex-col gap-3 md:basis-full md:flex-row h-[380px] md:gap-5">
      <div className="relative  w-full overflow-hidden rounded-lg md:flex-1">
        <Image
          src="/image/product/productbanners/baner-left.svg"
          alt="baner-left"
          fill
          className="object-cover"
        />
      </div>

      <div className="relative w-full overflow-hidden rounded-lg md:flex-1">
        <Image
          src="/image/product/productbanners/baner-right.svg"
          alt="baner-right"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}
